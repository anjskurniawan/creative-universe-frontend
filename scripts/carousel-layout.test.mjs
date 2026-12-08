import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module from 'node:module';
import ts from 'typescript';
import path from 'node:path';
const filename = path.resolve('src/components/Home/AppShowcase/AnimatedCardCarousel/carousel.utils.ts');
const source = fs.readFileSync(filename, 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const target = new Module(filename);
target.filename = filename;
target.paths = Module._nodeModulePaths(path.dirname(filename));
target._compile(compiled, filename);
const { getPosterLayout, getNavigationTarget, getEnabledBoundary } = target.exports;
const base = { count: 7, layout: 'straight', selected: 0, previousSelected: 0, hovered: null, dragging: false, dragOffset: 0 };
test('carousel centers the selected card and wraps neighbors', () => {
  assert.equal(getPosterLayout({ ...base, index: 0 }).slot, 0);
  assert.equal(getPosterLayout({ ...base, index: 1 }).slot, 1);
  assert.equal(getPosterLayout({ ...base, index: 6 }).slot, -1);
});
test('stack retains linear order and drag moves slots', () => {
  assert.equal(getPosterLayout({ ...base, layout: 'stack', index: 6 }).slot, 6);
  assert.equal(getPosterLayout({ ...base, index: 0, dragging: true, dragOffset: 0.5 }).slot, -0.5);
});
test('straight cards stay unrotated while fan cards rotate', () => {
  assert.equal(getPosterLayout({ ...base, index: 1 }).style['--rotation'], '0deg');
  assert.equal(getPosterLayout({ ...base, layout: 'fan', index: 1 }).style['--rotation'], '7deg');
});

const mixed = [{}, { isDisabled: true }, {}, { isDisabled: true }, {}];
test('navigation skips disabled cards and wraps only cyclic layouts', () => {
  assert.equal(getNavigationTarget(mixed, 0, 1, 'straight'), 2);
  assert.equal(getNavigationTarget(mixed, 4, -1, 'fan'), 2);
  assert.equal(getNavigationTarget(mixed, 4, 1, 'straight'), 0);
  assert.equal(getNavigationTarget(mixed, 0, -1, 'fan'), 4);
  assert.equal(getNavigationTarget(mixed, 4, 1, 'stack'), undefined);
  assert.equal(getNavigationTarget(mixed, 0, -1, 'stack'), undefined);
});
test('multi-card gestures settle on an enabled card in the direction of travel', () => {
  assert.equal(getNavigationTarget(mixed, 0, 3, 'straight'), 4);
  assert.equal(getNavigationTarget(mixed.slice(0, 4), 0, 3, 'stack'), 2);
  assert.equal(getNavigationTarget(mixed.slice(1), 3, -3, 'stack'), 1);
  assert.equal(getNavigationTarget(mixed, 2, 0, 'straight'), undefined);
});
test('Home and End skip disabled boundaries; empty and unavailable collections do not move', () => {
  const one = [{ isDisabled: true }, {}, { isDisabled: true }];
  const all = [{ isDisabled: true }, { isDisabled: true }];
  assert.equal(getEnabledBoundary(one), 1);
  assert.equal(getEnabledBoundary(one, true), 1);
  assert.equal(getEnabledBoundary(all), undefined);
  assert.equal(getEnabledBoundary([]), undefined);
  assert.equal(getNavigationTarget(one, 1, 1, 'fan'), undefined);
  assert.equal(getNavigationTarget(all, 0, 1, 'straight'), undefined);
  assert.equal(getNavigationTarget([], 0, 1, 'straight'), undefined);
});
