// What the page about the range says rests on its data. If a cost or an attack path changes, these fail before the page can say something untrue.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBundle, read } from './helpers.mjs';
import { planScenario, runToEnd, summarize } from '../docs/assets/core.js';

const b = loadBundle();
const defenses = b.controls.controls;
const attacks = b.scenarios.scenarios;
const cost = (ids) => defenses.filter((c) => ids.includes(c.id)).reduce((a, c) => a + c.cost, 0);
const holds = (ids) => summarize(b, ids).stopped === 4;
const two = ['segmentation', 'allowlist_ews'];
const pages = { ar: 'docs/about/index.html', en: 'docs/about/en/index.html' };

test('two defenses for 20 points stop all four attacks, and either of them alone stops two', () => {
  assert.equal(cost(two), 20);
  assert.ok(holds(two));
  for (const id of two) assert.equal(summarize(b, [id]).stopped, 2);
});

test('nothing cheaper than 20 points stops all four, and one set of 43 still does when any one of it fails', () => {
  const firm = [];
  for (let m = 1; m < 1 << defenses.length; m += 1) {
    const ids = defenses.filter((c, i) => (m >> i) & 1).map((c) => c.id);
    const spent = cost(ids);
    if (spent > 43 || !holds(ids)) continue;
    assert.ok(spent >= 20, `${ids.join(', ')} stop all four for ${spent}`);
    if (ids.every((x) => holds(ids.filter((y) => y !== x)))) firm.push([spent, ids.join(' ')]);
  }
  assert.equal(firm.length, 1);
  assert.equal(firm[0][0], 43);
});

test('with no defenses the four attacks end the way the strip shows them', () => {
  const ends = attacks.map((s) => runToEnd(b, s.id, []));
  assert.deepEqual(ends.map((e) => e.outcome), ['safe-trip', 'release', 'safe-trip', 'disruption']);
  const [pumps, safety, chlorine, screens] = ends;
  assert.ok(pumps.peak >= 78 && pumps.peak < 79.5 && pumps.state.sis.tripped);
  assert.ok(safety.peak >= 78 && safety.state.released && safety.state.vars.hp_pressure === 85);
  assert.ok(chlorine.peak >= 2.5 && chlorine.peak < 3 && chlorine.state.sis.tripped);
  assert.ok(screens.state.blind);
});

test('the page carries the two defenses, and names the step at which each attack stops', () => {
  for (const [lang, page] of Object.entries(pages)) {
    const html = read(page);
    assert.deepEqual([...html.matchAll(/type="checkbox" value="([^"]+)"/g)].map((m) => m[1]), two, page);
    const parts = [...html.matchAll(/<li class="safe" data-by="([^"]+)"><h3>([^<]+)<\/h3>.*?<p><span class="held">([^<]+)</gs)];
    assert.equal(parts.length, 4, page);
    parts.forEach(([, by, name, words], i) => {
      const step = planScenario(b, attacks[i].id, two).steps.find((x) => x.state === 'blocked');
      assert.equal(name, attacks[i][lang]);
      assert.deepEqual(step.blockedBy, [by]);
      assert.ok(words.includes(step[lang]), `${words} does not name ${step[lang]}`);
    });
  }
});
