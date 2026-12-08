import {describe, it, expect} from 'vitest';
import fs from 'fs';
import {parseLevels, check} from '../src/format.js';
import {newGame, playMove, won, jarPiece} from '../src/engine.js';

const DATA = parseLevels(fs.readFileSync(new URL('../src/data/levels.json', import.meta.url), 'utf8'));
const LV = DATA.levels || DATA;
// the bot's winning line for each level (with its jars), found by design/lines4.mjs; the full search is too slow on big boards
const LINES = JSON.parse(fs.readFileSync(new URL('./solutions.json', import.meta.url), 'utf8'));

describe('built-in levels (the 40 designed levels)', () => {
  it('has 40 levels with no errors', () => {
    expect(LV.length).toBe(40);
    for (const lv of LV) expect(check(lv).filter(p => p.lvl === 'bad'), lv.id).toEqual([]);
  });
  it('no rings touch and no part stands in the gap of its own ring', () => {
    for (const lv of LV) expect(check(lv).filter(p => /gap of its own|touch:/.test(p.text)).map(p => p.text), lv.id).toEqual([]);
  });
  it('no two solid parts lie on each other and no bar lies on a ring tube (designer, 2026-12-08)', () => {
    for (const lv of LV) expect(check(lv).filter(p => /lie on each other|lies on the tube/.test(p.text)).map(p => p.text), lv.id).toEqual([]);
  });
  it('no arm or pin starts inside a gap, so nothing falls off when the level starts (designer, 2026-12-08)', () => {
    for (const lv of LV) expect(check(lv).filter(p => /starts inside/.test(p.text)).map(p => p.text), lv.id).toEqual([]);
  });
  it('a ring has at most one gap, no two rings hook each other, pins keep clear of rings, every bar runs into a ring (designer, 2026-12-09)', () => {
    for (const lv of LV) expect(check(lv).filter(p => /gaps: a ring|hook each other|too close|blocks nothing/.test(p.text)).map(p => p.text), lv.id).toEqual([]);
  });
  it('jar units match the colored rings and bars of each color', () => {
    for (const lv of LV) {
      const need = {}, have = {};
      lv.rings.forEach(r => { if (jarPiece(r)) need[r.colorIndex] = (need[r.colorIndex] || 0) + 1; });
      lv.jars.forEach(j => have[j.color] = (have[j.color] || 0) + j.count);
      expect(have, lv.id).toEqual(need);
    }
  });
  it('the stored bot line wins every level (with its jars)', () => {
    for (const lv of LV) {
      const g = newGame(JSON.parse(JSON.stringify(lv)));
      for (const [i, d] of LINES[lv.id]) if (g.alive[i]) playMove(g, i, d);
      expect(won(g), lv.id).toBe(true);
    }
  }, 120000);
});
