import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLoopTrack,
  formatSlideCounter,
  getNextTrackIndex,
  normalizeSlideIndex,
} from './sliderHelpers';

test('buildLoopTrack appends clone of first slide for seamless wrap', () => {
  const items = ['a', 'b', 'c', 'd', 'e'];
  const track = buildLoopTrack(items);
  assert.equal(track.length, 6);
  assert.deepEqual(track, ['a', 'b', 'c', 'd', 'e', 'a']);
});

test('normalizeSlideIndex maps trailing clone index back to slide 0', () => {
  assert.equal(normalizeSlideIndex(0, 5), 0);
  assert.equal(normalizeSlideIndex(4, 5), 4);
  assert.equal(normalizeSlideIndex(5, 5), 0);
  assert.equal(normalizeSlideIndex(6, 5), 1);
});

test('getNextTrackIndex advances step-by-step up to the clone index', () => {
  assert.equal(getNextTrackIndex(0, 5), 1);
  assert.equal(getNextTrackIndex(3, 5), 4);
  assert.equal(getNextTrackIndex(4, 5), 5);
  assert.equal(getNextTrackIndex(5, 5), 5);
});

test('formatSlideCounter returns zero-padded editorial index string', () => {
  assert.equal(formatSlideCounter(0, 5), '01 / 05');
  assert.equal(formatSlideCounter(2, 5), '03 / 05');
  assert.equal(formatSlideCounter(4, 5), '05 / 05');
  assert.equal(formatSlideCounter(5, 5), '01 / 05');
});
