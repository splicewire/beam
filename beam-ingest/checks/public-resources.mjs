import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// fail-closed-guards 04: beam-ingest types against the public Beam projection, never the private _resources bundle.
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

test('the published ingest manifest requires public resources without a private specifier', () => {
    const manifest = JSON.parse(read('package.json'));
    for (const section of ['dependencies', 'peerDependencies', 'optionalDependencies', 'devDependencies']) {
        assert.equal(manifest[section]?.['@splicewire/_resources'], undefined, `${section} still names private resources`);
    }
    assert.ok(manifest.peerDependencies?.['@splicewire/beam-resources']);
    assert.ok(manifest.devDependencies?.['@splicewire/beam-resources']);
});

test('the ingest wire import resolves through public resources', () => {
    const types = read('src/types.ts');
    assert.match(types, /from ['"]@splicewire\/beam-resources\/types\/ingest['"]/);
    assert.doesNotMatch(types + read('tsup.config.ts'), /@splicewire\/_resources/);
});

test('the public ingest projection carries the eleven keys with a string status and no Tower name', () => {
    const path = new URL('../../beam-resources/types/ingest.d.ts', import.meta.url);
    assert.ok(existsSync(fileURLToPath(path)), 'public ingest projection is missing');
    const ingest = readFileSync(path, 'utf8');
    assert.match(ingest, /export type IngestRunData/);
    for (const key of ['id', 'kind', 'status', 'fileName', 'startedAt', 'finishedAt', 'currentRow', 'totalRows', 'error', 'started', 'finished']) {
        assert.match(ingest, new RegExp(`^${key}\\s*:`, 'm'), `${key} is missing`);
    }
    assert.match(ingest, /^status:\s*string,/m);
    assert.doesNotMatch(ingest, /Splicewire\.Tower/);
});
