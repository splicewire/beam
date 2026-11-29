import { defineConfig } from 'tsup';

export default defineConfig({
    entry: { index: 'src/index.ts', 'action-form': 'src/action-form.ts', 'workflow-board': 'src/workflow-board.ts' },
    format: ['esm'],
    dts: true,
    sourcemap: true,
    clean: true,
    // The host owns the single instance of each of these — never bundled into dist.
    // React (+ its JSX runtime) and react-query for shared context/hooks identity; the
    // @schemastud/ui foundation and lucide icons the host already has; and @xyflow/react —
    // the read-only workflow graph's viz lib, a HEAVY generic dep the host already carries,
    // so it lands as a peer (not a bundled foundation primitive; brief §4 / 07 delta #6).
    //
    // @splicewire/beam-resources (the generated DTO projection, rehome-components 01/08) is a
    // direct dependency, not bundled: the emitted `dist/index.d.ts` keeps its `import type` from
    // `@splicewire/beam-resources/types/workflows`, and the dependency edge (see package.json) makes
    // the projection TRAVEL with the package so a consumer resolves it transitively. (Type-only,
    // so it never appears in the JS bundle.)
    external: [
        'react',
        'react/jsx-runtime',
        'react-dom',
        '@tanstack/react-query',
        '@schemastud/ui',
        // The family's one label rule (displayLabel), a host-provided peer like the foundation (launch 291).
        '@schemastud/seam',
        // The workflow board's card board (owner-review 47) and its drag library, an optional peer: never bundled.
        '@schemastud/ui/card-board',
        '@dnd-kit/core',
        '@xyflow/react',
        'lucide-react',
        // The messages runtime is the host's one instance; the package catalog is imported through its own exported
        // ./messages subpath and kept external, so neither entry inlines it (localization 30 W3).
        '@schemastud/messages',
        '@schemastud/messages/react',
        '@splicewire/beam-workflows/messages.js',
    ],
});
