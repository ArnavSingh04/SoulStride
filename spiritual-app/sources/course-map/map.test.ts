import assert from 'node:assert/strict';
import test from 'node:test';
import { corpus } from '../index';
import { getAng, getPassage, lineById } from '../reader';
import { digest, inventory } from './build';
import map from './map.json';

test('index reproduces the source projection and its full ordered Unicode digest', () => {
  assert.deepEqual(map, inventory());
  assert.equal(map.orderedTextSha256, '3c5c40d5d1dc44c348ab5fe498ad8a674701d6ab6917e2d7575f2382f7452c18');
  assert.equal(map.rows.length, 251);
  const counts = Object.keys(map.sections).map(k => map.rows.filter(r => r.section[0] === k).length);
  assert.deepEqual(counts, [5, 4, 5, 215, 22]);
});

test('all occurrences exactly once in reader order, preserving both boundary groups', () => {
  const ids = map.rows.flatMap(row => {
    const group = getPassage(row.last)!;
    assert.equal(group.id, row.id);
    assert.equal(group.lineIds.length, row.count);
    assert.equal(group.lineIds[0], row.first);
    assert.equal(group.lineIds[row.count - 1], row.last);
    for (const i of [...row.headings, ...row.invocation ?? [], ...row.rahau ?? [], ...row.numbered ?? []])
      assert(i >= 1 && i <= row.count);
    return group.lineIds;
  });
  const source = Array.from({length: 94}, (_, i) => getAng(i + 8)).flat();
  const previous = source.findIndex(l => l.id === 'jp.385');
  const next = source.findIndex(l => l.id === 'sg.101.V15C');
  assert(previous >= 0 && next > previous);
  assert.deepEqual(ids, source.slice(previous + 1, next).map(l => l.id));
  assert.equal(ids.length, 3655);
  assert.equal(new Set(ids).size, 3655);
  const last = map.rows[map.rows.length - 1];
  assert.deepEqual([last.id, last.first, last.last, last.order, last.ang],
    ['group.8Q6', 'sg.100.9UR4', 'sg.101.HQW4', [4028, 4040], [100, 101]]);
});

test('first So Dar group matches the exact 24 SGGS and Rehras occurrences', () => {
  const ids = [
    ...'9ANB GFAU LH7J 3HXF GBW3 J190 012K NWQV BV0B 0458'.split(' ').map(k => 'sg.8.' + k),
    ...'7AGV 8JZZ M1J8 J64E WSFG AEML S13U 3407 3MUK DG4Z 52A7 F8PK RMED K69L'.split(' ').map(k => 'sg.9.' + k),
  ];
  const group = getPassage(ids[0])!;
  assert.equal(group.id, 'group.4CW');
  assert.deepEqual(group.lineIds, ids);
  assert.deepEqual(corpus.prayers.find(p => p.id === 'rehraas-sahib')!.lineIds.slice(12, 36), ids);
  const expected = '9ae942ed53c8483206c5de620bb1e52ba98fde21bb2a929ed0a997aad2763e60';
  assert.equal(digest(ids.map(id => lineById(id)!)), expected);
  assert.equal(digest(corpus.lines.filter(l => ids.includes(l.id))), expected);
  assert.equal(digest([...getAng(8), ...getAng(9)].filter(l => l.groupId === '4CW')), expected);
  assert.equal(map.rows[1].first, 'sg.9.G9XC');
});

test('compound contexts stay together, including a three-salok sequence, without blending attribution', () => {
  const spans = map.context.map(span => {
    const first = map.rows.findIndex(r => r.id === span.first);
    const last = map.rows.findIndex(r => r.id === span.last);
    assert(first >= 0 && last > first);
    return map.rows.slice(first, last + 1);
  });
  assert.deepEqual(spans.slice(0, 5).map(g => g.length), [2, 2, 2, 2, 2]);
  assert.equal(spans.slice(5).length, 21);
  assert.deepEqual(spans[5].map(r => r.id), ['group.F07', 'group.WRL', 'group.UP0']);
  assert.notEqual(spans[5][0].author[0], spans[5][2].author[0]);
  assert.deepEqual(spans[18].map(r => r.id), ['group.8ZJ', 'group.JH5', 'group.8N8', 'group.L10']);
  assert.equal(spans[25][2].id, 'group.F22');
  assert.equal(map.rows.filter(r => r.reviewSplit).length, 34);
  assert.equal(map.rows.filter(r => r.reviewRefrain).length, 5);
  assert.deepEqual(map.rows.find(r => r.id === 'group.1E8')?.rahau, [6]);
});
