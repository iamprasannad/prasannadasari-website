import importlib.util
import json
import os
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('sync_podcasts', Path(__file__).with_name('sync-podcasts.py'))
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)
NOW = datetime(2026, 12, 3, tzinfo=timezone.utc)

def feed(items):
    return ('<rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>'
            '<title>The Way The Truth The Life</title><link>https://www.prasannadasari.com</link>'
            '<itunes:author>Prasanna Dasari</itunes:author>' + items + '</channel></rss>').encode()

def item(guid='first', date='Tue, 24 Feb 2026 04:30:00 GMT', extra='', description='A published reflection.'):
    return f'''<item><guid>{guid}</guid><title>Day 6 – The Thorn of Laziness</title>
    <pubDate>{date}</pubDate><link>https://podcasters.spotify.com/pod/show/prasannadasari/episodes/day6</link>
    <enclosure url="https://anchor.fm/s/52ca5e98/podcast/play/1/audio.m4a" type="audio/mp4"/>
    <itunes:image href="https://d3t3ozftmdmh3i.cloudfront.net/cover.jpg"/>
    <itunes:duration>00:05:46</itunes:duration><description><![CDATA[{description}]]></description>{extra}</item>'''

class SyncTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)

    def run_feed(self, xml):
        return sync.sync_feed(xml, self.root, now=NOW)

    def records(self):
        return list((self.root/'src/content/podcasts').glob('*.md'))

    def test_new_episode_is_idempotent_and_keeps_original_metadata(self):
        first = self.run_feed(feed(item()))
        text = self.records()[0].read_text(encoding='utf-8')
        data = json.loads(text.split('\n---\n')[0][4:])
        self.assertEqual(data['duration'], '00:05:46')
        self.assertNotIn('episodeNumber', data)
        self.assertNotIn('seasonNumber', data)
        second = self.run_feed(feed(item()))
        self.assertEqual(first['digest'], second['digest'])
        self.assertEqual(second['written'], 0)
        self.assertEqual(len(self.records()), 1)

    def test_corrected_date_keeps_existing_url_and_feed_omissions_keep_pages(self):
        self.run_feed(feed(item()))
        filename = self.records()[0].name
        self.run_feed(feed(item(date='Wed, 25 Feb 2026 04:30:00 GMT')))
        self.assertEqual(self.records()[0].name, filename)
        self.run_feed(feed(item(guid='second')))
        self.assertEqual(len(self.records()), 2)

    def test_future_and_blocked_entries_are_not_published(self):
        self.run_feed(feed(item()+item('future', date='Fri, 01 Jan 2027 00:00:00 GMT')+item('blocked', extra='<itunes:block>Yes</itunes:block>')))
        self.assertEqual(len(self.records()), 1)

    def test_duplicate_guids_and_unsafe_urls_fail_before_writing(self):
        for xml in (feed(item()+item()), feed(item().replace('https://anchor.fm/', 'javascript:'))):
            with self.assertRaises(ValueError): self.run_feed(xml)
        self.assertFalse((self.root/'src/content/podcasts').exists())

    def test_bad_feed_leaves_existing_content_untouched(self):
        self.run_feed(feed(item()))
        before = self.records()[0].read_bytes()
        for xml in (b'<broken', feed(item()).replace(b'Prasanna Dasari', b'Another author')):
            with self.assertRaises(ValueError): self.run_feed(xml)
        self.assertEqual(self.records()[0].read_bytes(), before)

    def test_markup_is_inert_and_telugu_is_retained(self):
        xml = feed(item(description='<script>alert(1)</script><p>తెలుగు [link](javascript:evil) &amp; reflection.</p>'))
        xml = xml.replace(b'Day 6', 'తెలుగు'.encode())
        self.run_feed(xml)
        text = self.records()[0].read_text(encoding='utf-8')
        self.assertNotIn('<script>', text)
        self.assertNotIn('alert(1)', text)
        self.assertIn('Telugu', text)
        self.assertIn('\\[link\\]', text)

    def test_scheduled_check_reports_unchanged_for_matching_live_catalogue(self):
        result = self.run_feed(feed(item()))
        previous = Path.cwd()
        output = self.root/'github-output.txt'
        try:
            os.chdir(self.root)
            with patch.object(sys, 'argv', ['sync-podcasts.py', '--compare-live']), \
                 patch.object(sync, 'fetch_bytes', side_effect=[feed(item()), json.dumps(result).encode()]), \
                 patch.dict(os.environ, {'GITHUB_OUTPUT': str(output)}):
                sync.main()
        finally: os.chdir(previous)
        self.assertEqual(output.read_text(), 'changed=false\n')

    def test_existing_draft_cannot_be_published_by_matching_guid(self):
        self.run_feed(feed(item()))
        file = self.records()[0]
        file.write_text(file.read_text(encoding='utf-8').replace('"published"', '"draft"'), encoding='utf-8')
        before = file.read_bytes()
        with self.assertRaises(ValueError): self.run_feed(feed(item()))
        self.assertEqual(file.read_bytes(), before)

if __name__ == '__main__': unittest.main()
