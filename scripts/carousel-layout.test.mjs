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
const { getPosterLayout } = target.exports;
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
