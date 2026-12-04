"""Reject malformed SVG assets that browsers cannot display."""
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

class ImageAssetTests(unittest.TestCase):
    def test_every_public_svg_is_valid_xml(self):
        public = Path(__file__).resolve().parent.parent/'public'
        files = sorted(public.rglob('*.svg'))
        self.assertTrue(files, 'Expected SVG image assets')
        for file in files:
            with self.subTest(image=file.relative_to(public).as_posix()):
                root = ET.parse(file).getroot()
                self.assertEqual(root.tag, '{http://www.w3.org/2000/svg}svg')

if __name__ == '__main__': unittest.main()
