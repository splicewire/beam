import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

test('the published calendar manifest requires public resources without a private specifier', () => {
    const manifest = JSON.parse(read('package.json'));
    for (const section of ['dependencies', 'peerDependencies', 'optionalDependencies', 'devDependencies']) {
        assert.equal(manifest[section]?.['@splicewire/_resources'], undefined, `${section} still names private resources`);
    }
    assert.ok(manifest.peerDependencies?.['@splicewire/beam-resources']);
    assert.ok(manifest.devDependencies?.['@splicewire/beam-resources']);
});

test('both calendar wire imports resolve through public resources', () => {
    const event = read('src/types.ts');
    const cell = read('src/cell-types.ts');
    assert.match(event, /CompositionCalendarEventData\s+as\s+CalendarEventData/);
    assert.match(event, /from ['"]@splicewire\/beam-resources\/types\/calendar['"]/);
    assert.match(cell, /from ['"]@splicewire\/beam-resources\/types\/cell['"]/);
    assert.doesNotMatch(event + cell, /@splicewire\/_resources/);
});

test('the public cell projection carries the base without Tower-only decision fields', () => {
    const path = new URL('../../beam-resources/types/cell.d.ts', import.meta.url);
    assert.ok(existsSync(fileURLToPath(path)), 'public cell projection is missing');
    const cell = readFileSync(path, 'utf8');
    assert.match(cell, /export type CompositionCellData/);
    assert.doesNotMatch(cell, /^\s*(?:compositionRevision|decision)\??\s*:/m);
    assert.doesNotMatch(cell, /Splicewire\.Tower/);
});
