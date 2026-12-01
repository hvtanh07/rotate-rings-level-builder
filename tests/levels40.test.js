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
  it('jar units match the colored rings and bars of each color', () => {
    for (const lv of LV) {
      const need = {}, have = {};
      lv.rings.forEach(r => { if (jarPiece(r)) need[r.colorIndex] = (need[r.colorIndex] || 0) + 1; });
      lv.jars.forEach(j => have[j.color] = (have[j.color] || 0) + j.count);
      expect(have, lv.id).toEqual(need);
    }
  });
  it('themes: 1-10 theme 1, 11-20 theme 2, 21-30 theme 3, 31-40 a mix of all three', () => {
    LV.forEach((lv, k) => { if (k < 30) expect(lv.theme, lv.id).toBe(Math.floor(k / 10) + 1); else expect([1, 2, 3]).toContain(lv.theme); });
    expect(new Set(LV.slice(30).map(lv => lv.theme)).size).toBe(3);
  });
  it('the stored bot line wins every level (with its jars)', () => {
    for (const lv of LV) {
      const g = newGame(JSON.parse(JSON.stringify(lv)));
      for (const [i, d] of LINES[lv.id]) if (g.alive[i]) playMove(g, i, d);
      expect(won(g), lv.id).toBe(true);
    }
  }, 120000);
});
