"""Import only published episodes from the owner's fixed public podcast feed."""
import argparse
import hashlib
import html
import json
import os
import re
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

FEED_URL = 'https://anchor.fm/s/52ca5e98/podcast/rss'
LIVE_STATE = 'https://prasannadasari.com/podcasts/feed-state.json'
APPLE_URL = 'https://podcasts.apple.com/us/podcast/the-way-the-truth-the-life/id1567844971'
NS = {'i': 'http://www.itunes.com/dtds/podcast-1.0.dtd'}

class Notes(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts, self.blocked = [], 0
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'): self.blocked += 1
        if tag in ('p', 'div', 'br', 'li', 'h1', 'h2', 'h3'): self.parts.append('\n\n')
    def handle_endtag(self, tag):
        if tag in ('script', 'style'): self.blocked = max(0, self.blocked - 1)
        if tag in ('p', 'div', 'li', 'h1', 'h2', 'h3'): self.parts.append('\n\n')
    def handle_data(self, data):
        if not self.blocked: self.parts.append(data)

def public_url(value, kind):
    url = urlsplit(value or '')
    host = (url.hostname or '').lower()
    allowed = host in ('anchor.fm', 'podcasters.spotify.com', 'creators.spotify.com', 'open.spotify.com')
    if kind == 'image':
        allowed = allowed or host.endswith('.cloudfront.net') or host.endswith('.scdn.co') or host.endswith('.spotifycdn.com')
    if kind == 'audio': allowed = allowed or host.endswith('.cloudfront.net')
    if url.scheme != 'https' or not allowed or url.username or url.password or url.port not in (None, 443):
        raise ValueError(f'Unexpected {kind} URL in podcast feed')
    return value

def fetch_bytes(url):
    request = urllib.request.Request(url, headers={'User-Agent': 'PrasannaDasari-PodcastSync/1.0'})
    with urllib.request.urlopen(request, timeout=45) as response:
        data = response.read(10_000_001)
    if len(data) > 10_000_000: raise ValueError('Podcast feed exceeds size limit')
    return data

def sync_feed(xml, root, now=None):
    now = now or datetime.now(timezone.utc)
    root = Path(root)
    if b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
        raise ValueError('DTD/entity declarations are not allowed')
    try: channel = ET.fromstring(xml).find('channel')
    except ET.ParseError as error: raise ValueError('Invalid podcast RSS') from error
    if channel is None: raise ValueError('Podcast channel missing')
    if channel.findtext('i:author', namespaces=NS) != 'Prasanna Dasari':
        raise ValueError('Podcast author changed; review feed ownership')
    if urlsplit(channel.findtext('link', '')).hostname not in ('prasannadasari.com', 'www.prasannadasari.com'):
        raise ValueError('Podcast website changed; review feed ownership')
    series = (channel.findtext('title') or '').strip()
    items = channel.findall('item')
    if not series or not items or len(items) > 2000: raise ValueError('Empty or oversized episode catalogue')
    directory = root/'src/content/podcasts'
    pending, seen, destinations = [], set(), set()
    for item in items:
        guid = (item.findtext('guid') or '').strip()
        if not guid or guid in seen: raise ValueError('Missing or duplicate episode GUID')
        seen.add(guid)
        try: date = parsedate_to_datetime(item.findtext('pubDate', '')).astimezone(timezone.utc)
        except (ValueError, TypeError, OverflowError) as error: raise ValueError('Invalid episode date') from error
        if date > now or item.findtext('i:block', '', namespaces=NS).strip().lower() == 'yes': continue
        title = (item.findtext('title') or '').strip()
        if not title: raise ValueError('Missing episode title')
        enclosure = item.find('enclosure')
        image = item.find('i:image', NS)
        if image is None: image = channel.find('i:image', NS)
        if enclosure is None or image is None: raise ValueError('Episode audio or artwork missing')
        audio_url = public_url(enclosure.get('url'), 'audio')
        image_url = public_url(image.get('href'), 'image')
        link = public_url(item.findtext('link'), 'link')
        duration = item.findtext('i:duration', '', namespaces=NS).strip()
        if duration.isdigit():
            seconds = int(duration)
            duration = f'{seconds//3600:02d}:{seconds%3600//60:02d}:{seconds%60:02d}'
        if not re.fullmatch(r'\d{1,3}:\d{2}(:\d{2})?', duration): raise ValueError('Invalid episode duration')
        episode_type = item.findtext('i:episodeType', 'full', namespaces=NS).lower()
        if episode_type not in ('full', 'bonus', 'trailer'): raise ValueError('Unknown episode type')
        parser = Notes()
        parser.feed(item.findtext('description', ''))
        paragraphs = [re.sub(r'\s+', ' ', p).strip() for p in ''.join(parser.parts).split('\n\n')]
        paragraphs = [p for p in paragraphs if p]
        plain = ' '.join(paragraphs)
        excerpt = plain if len(plain) <= 240 else plain[:237].rsplit(' ', 1)[0] + '…'
        language = 'Telugu' if re.search(r'[\u0c00-\u0c7f]', title) or 'telugu' in title.lower() else 'English'
        data = dict(title=title, series=series, coverImage=image_url,
                    publicationDate=date.strftime('%Y-%m-%dT%H:%M:%SZ'), duration=duration,
                    description=excerpt, embedProvider='audio', directAudioUrl=audio_url,
                    episodeType=episode_type, topics=[language], status='published',
                    listeningLinks=[dict(platform='Spotify', url=link), dict(platform='Apple Podcasts', url=APPLE_URL)],
                    sourceGuid=guid, sourceFeed=FEED_URL)
        for element, field in [('episode', 'episodeNumber'), ('season', 'seasonNumber')]:
            value = item.findtext('i:'+element, '', namespaces=NS).strip()
            if value:
                if not value.isdigit() or int(value) < 1: raise ValueError('Invalid episode/season number')
                data[field] = int(value)
        if episode_type != 'full': data['topics'].append(episode_type.capitalize())
        suffix = hashlib.sha256(guid.encode()).hexdigest()[:10]
        existing = list(directory.glob(f'*-{suffix}.md')) if directory.exists() else []
        if len(existing) > 1: raise ValueError('Multiple files match an episode GUID')
        destination = existing[0] if existing else directory/(date.strftime('%Y-%m-%d-')+suffix+'.md')
        if destination in destinations: raise ValueError('Episode filename collision')
        destinations.add(destination)
        if destination.exists():
            try:
                match = re.match(r'^---\r?\n([\s\S]*?)\r?\n---', destination.read_text(encoding='utf-8'))
                old = json.loads(match[1])
                if old.get('sourceGuid', guid) != guid or old.get('status') != 'published': raise ValueError()
                public_url(old.get('directAudioUrl'), 'audio')
            except (TypeError, ValueError) as error: raise ValueError('Existing page requires manual review') from error
        body = '\n\n'.join(re.sub(r'([\\`*_{}\[\]()#+.!|>~-])', r'\\\1', html.escape(p)) for p in paragraphs)
        content = '---\n'+json.dumps(data, ensure_ascii=False, indent=2)+'\n---\n\n'+body+'\n'
        pending.append((destination, content))
    # Validate the entire feed before touching any content. Never delete omitted episodes.
    directory.mkdir(parents=True, exist_ok=True)
    written = 0
    for destination, content in pending:
        if not destination.exists() or destination.read_text(encoding='utf-8') != content:
            destination.write_text(content, encoding='utf-8', newline='\n')
            written += 1
    digest = hashlib.sha256()
    for file in sorted(directory.glob('*.md')):
        if file.name.startswith('_'): continue
        digest.update(file.name.encode())
        digest.update(file.read_text(encoding='utf-8').replace('\r\n', '\n').encode())
    state = dict(feedUrl=FEED_URL, digest=digest.hexdigest(), episodes=len(pending))
    state_path = root/'public/podcasts/feed-state.json'
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps(state, indent=2)+'\n', encoding='utf-8', newline='\n')
    return dict(**state, written=written)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--feed-file', type=Path, help='Use a downloaded feed for local checks')
    parser.add_argument('--compare-live', action='store_true')
    args = parser.parse_args()
    result = sync_feed(args.feed_file.read_bytes() if args.feed_file else fetch_bytes(FEED_URL), Path.cwd())
    changed = True
    if args.compare_live:
        try: changed = json.loads(fetch_bytes(LIVE_STATE)).get('digest') != result['digest']
        except Exception: pass  # Missing live state triggers a full checked deployment.
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as output:
            output.write('changed='+str(changed).lower()+'\n')
    print(json.dumps(dict(episodes=result['episodes'], updated=result['written'], changed=changed, digest=result['digest'])))

if __name__ == '__main__': main()
