import test from 'node:test';
import assert from 'node:assert/strict';
import { buildShareLinks, shareWithDevice } from '../src/lib/share-links.mjs';

const url = 'https://prasannadasari.com/gallery/#design-one';
const title = 'Science & society: India’s ideas + evidence';
test('sharing preserves the exact resource and encodes titles and image parameters', () => {
  const image = 'https://prasannadasari.com/covers/cover.png?v=2';
  const links = buildShareLinks({url, title, image});
  assert.equal(new URL(links.linkedin).searchParams.get('url'), url);
  assert.equal(new URL(links.facebook).searchParams.get('u'), url);
  assert.equal(new URL(links.pinterest).searchParams.get('media'), image);
  assert.equal(new URL(links.pinterest).searchParams.get('description'), title);
  assert.equal(new URL(links.x).searchParams.get('text'), title);
  assert.equal(new URL(links.telegram).searchParams.get('url'), url);
  assert.equal(new URL(links.whatsapp).searchParams.get('text'), `${title}\n${url}`);
  assert.equal(new URL(links.email).searchParams.get('body'), `${title}\n${url}`);
  assert(!links.email.includes('+'), 'Email clients need percent-encoded spaces and literal plus signs.');
});
test('sharing rejects executable and non-web resource URLs', () => {
  assert.throws(() => buildShareLinks({url:'javascript:alert(1)',title}));
  assert.throws(() => buildShareLinks({url:'file:///private.pdf',title}));
});
test('Pinterest has no image parameter when no supported public image exists', () => {
  for(const image of [undefined, 'https://example.com/cover.svg', 'data:image/png;base64,test']) {
    assert.equal(new URL(buildShareLinks({url,title,image}).pinterest).searchParams.has('media'),false);
  }
});
test('cancelling native sharing does not copy or report a successful share', async () => {
  const result=await shareWithDevice({title,url}, {share:async()=>{throw Object.assign(new Error(),{name:'AbortError'});}});
  assert.equal(result,'cancelled');
  assert.equal(await shareWithDevice({title,url}, {}),'unavailable');
  assert.equal(await shareWithDevice({title,url}, {share:async()=>{}}),'shared');
  assert.equal(await shareWithDevice({title,url}, {share:async()=>{throw new Error('denied');}}),'unavailable');
});
