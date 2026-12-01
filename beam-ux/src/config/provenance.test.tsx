// @vitest-environment jsdom
// config-sections 12 (unit 1): the per-key provenance dot and the deploy direction, for a host page that keeps its own UX.
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it } from 'vitest';
import { createFrameKit } from '@schemastud/frame';
import { createMemoryTransport } from '@schemastud/frame/testing';
import { CascadeLayers, DeployDirection, ProvenanceDot } from './provenance';
import { isDeployOnly, keyFor, sectionForRealm, type ConfigRealm, type ConfigSectionData } from './model';
import { APP_CHAT, BEAM_UX, SECRET_CANARY } from './ConfigArea.fixtures';

afterEach(cleanup);

function kit(rows: ConfigSectionData[]) {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    return createFrameKit({ queryClient, transport: createMemoryTransport({ rows: { 'beam-config': rows } }), urlState: 'memory' });
}

/** A DataTable-shaped host: the dot sits in a cell that clips its overflow, as the app's DataTable cell does. */
function TableHost({ root, pointers, realm }: { root: string; pointers: string[]; realm?: ConfigRealm }) {
    return (
        <table>
            <tbody>
                {pointers.map((pointer) => (
                    <tr key={pointer}>
                        <td data-testid={`cell:${pointer}`} style={{ overflow: 'hidden', maxWidth: 40, whiteSpace: 'nowrap' }}>
                            <ProvenanceDot resource="beam-config" root={root} pointer={pointer} realm={realm} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

const dot = (pointer: string) => document.querySelector<HTMLButtonElement>(`[data-config-provenance-dot="${pointer}"]`);
const panel = (pointer: string) => document.querySelector<HTMLElement>(`[data-config-provenance="${pointer}"]`);

async function openDot(pointer: string) {
    await waitFor(() => expect(dot(pointer)).not.toBeNull());
    fireEvent.click(dot(pointer)!);
    await waitFor(() => expect(panel(pointer)).not.toBeNull());
    return panel(pointer)!;
}

describe('ProvenanceDot', () => {
    it('portals the ladder out of an overflow-hidden table cell, to the document body', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(<Provider><TableHost root="app.chat" pointers={['/default_model']} /></Provider>);
        const ladder = await openDot('/default_model');
        const cell = screen.getByTestId('cell:/default_model');
        expect(ladder.parentElement).toBe(document.body);
        expect(cell.contains(ladder)).toBe(false);
        expect(ladder.style.position).toBe('fixed');
        expect(dot('/default_model')!.getAttribute('aria-expanded')).toBe('true');
        expect(dot('/default_model')!.getAttribute('aria-controls')).toBe(ladder.id);
    });

    it('opens the key ladder: the tier that set the value, and each layer with its value', async () => {
        const { Provider } = kit([BEAM_UX]);
        render(<Provider><TableHost root="beam.ux" pointers={['/mode']} /></Provider>);
        const ladder = await openDot('/mode');
        const key = keyFor(BEAM_UX, '/mode')!;
        expect(dot('/mode')!.getAttribute('data-config-tier')).toBe(key.tier);
        expect(ladder.querySelector('[data-config-set-by]')?.getAttribute('data-config-set-by')).toBe(key.tier);
        const layers = [...ladder.querySelectorAll('li[data-config-layer]')];
        expect(layers.length).toBe(key.layers.length + key.closed.length);
        expect(ladder.querySelectorAll('[data-config-standing="wins"]').length).toBe(1);
    });

    it('never renders a secret value: the ladder shows set or not set only', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(<Provider><TableHost root="app.chat" pointers={['/openai/api_key']} /></Provider>);
        const ladder = await openDot('/openai/api_key');
        expect(ladder.querySelector('[data-config-secret]')?.getAttribute('data-config-secret')).toBe('set');
        expect(ladder.querySelector('[data-config-value]')).toBeNull();
        expect(document.body.innerHTML).not.toContain(SECRET_CANARY);
    });

    it('renders no dot for a key the realm cannot read, and no env name or path in the tenant ladder', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(
            <Provider>
                <TableHost root="app.chat" pointers={['/default_model', '/openai/api_key', '/google.cse.query/limit']} realm="tenant" />
            </Provider>,
        );
        const ladder = await openDot('/default_model');
        expect(dot('/openai/api_key')).toBeNull();
        expect(dot('/google.cse.query/limit')).toBeNull();
        expect(screen.getByTestId('cell:/openai/api_key').querySelector('button')).toBeNull();
        expect(ladder.textContent).not.toContain('CHAT_DEFAULT_MODEL');
        expect(ladder.textContent).not.toContain('config/app/chat.php');
        expect(document.body.innerHTML).not.toContain(SECRET_CANARY);
    });

    it('renders no dot for a pointer the section does not declare', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(<Provider><TableHost root="app.chat" pointers={['/default_model', '/nope']} /></Provider>);
        await waitFor(() => expect(dot('/default_model')).not.toBeNull());
        expect(screen.getByTestId('cell:/nope').querySelector('button')).toBeNull();
    });

    it('closes on Escape, returning focus to the dot, and on a pointer outside it', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(<Provider><TableHost root="app.chat" pointers={['/default_model']} /></Provider>);
        await openDot('/default_model');
        fireEvent.keyDown(document, { key: 'Escape' });
        await waitFor(() => expect(panel('/default_model')).toBeNull());
        expect(document.activeElement).toBe(dot('/default_model'));

        fireEvent.click(dot('/default_model')!);
        await waitFor(() => expect(panel('/default_model')).not.toBeNull());
        fireEvent.pointerDown(panel('/default_model')!);
        expect(panel('/default_model')).not.toBeNull();
        fireEvent.pointerDown(document.body);
        await waitFor(() => expect(panel('/default_model')).toBeNull());
    });

    it('shows the deploy direction in the ladder of a host-ceiling key, and none for a tenant-tunable one', async () => {
        const { Provider } = kit([APP_CHAT]);
        render(<Provider><TableHost root="app.chat" pointers={['/google.cse.query/limit', '/default_model']} /></Provider>);
        const host = await openDot('/google.cse.query/limit');
        expect(host.querySelector('[data-config-change="deploy"]')?.textContent).toContain('config/app/chat.php');
        fireEvent.keyDown(document, { key: 'Escape' });
        const tunable = await openDot('/default_model');
        expect(tunable.querySelector('[data-config-change="deploy"]')).toBeNull();
    });
});

/** Every host-only string APP_CHAT carries: env names, the host path, layer sources, and the secret's canary value. */
const HOST_ONLY = ['OPENAI_API_KEY', 'CHAT_DEFAULT_MODEL', 'config/app/chat.php', '.env', SECRET_CANARY];

function expectNoHostData(html: string) {
    for (const text of HOST_ONLY) expect(html).not.toContain(text);
}

/**
 * The unmodified operator key, passed the way a caller of the earlier `{section, keyData}` API would. The public
 * helpers take no key, so a stray `keyData` prop is ignored; this proves it cannot reach the render.
 */
const strayKey = (pointer: string) => ({ keyData: keyFor(APP_CHAT, pointer)! }) as object;

describe('DeployDirection', () => {
    it('names the env var that changes an env-fed host-ceiling key, in the operator realm', () => {
        const { container } = render(<DeployDirection section={APP_CHAT} pointer="/openai/api_key" realm="operator" />);
        const note = container.querySelector('[data-config-change="deploy"]');
        expect(note?.getAttribute('data-config-deploy-source')).toBe('env');
        expect(note?.querySelector('code')?.textContent).toBe('OPENAI_API_KEY');
        expect(container.innerHTML).not.toContain(SECRET_CANARY);
    });

    it('names the host file that changes a file-fed host-ceiling key, in the operator realm', () => {
        const { container } = render(<DeployDirection section={APP_CHAT} pointer="/google.cse.query/limit" realm="operator" />);
        const note = container.querySelector('[data-config-change="deploy"]');
        expect(note?.getAttribute('data-config-deploy-source')).toBe('file');
        expect(note?.querySelector('code')?.textContent).toBe('config/app/chat.php');
    });

    it('renders nothing for a key the operator or the workspace can change', () => {
        expect(render(<DeployDirection section={APP_CHAT} pointer="/default_model" realm="operator" />).container.innerHTML).toBe('');
        expect(render(<DeployDirection section={BEAM_UX} pointer="/cache_ttl" realm="operator" />).container.innerHTML).toBe('');
    });

    it('regression: a tenant-projected section with the unmodified operator key names no env var or host path', () => {
        const tenant = sectionForRealm(APP_CHAT, 'tenant');
        for (const pointer of ['/openai/api_key', '/google.cse.query/limit', '/default_model']) {
            const { container } = render(<DeployDirection section={tenant} pointer={pointer} realm="tenant" {...strayKey(pointer)} />);
            expect(container.innerHTML).toBe('');
        }
    });

    it('regression: the raw operator pair in the tenant realm names no env var or host path', () => {
        for (const pointer of ['/openai/api_key', '/google.cse.query/limit', '/default_model']) {
            const { container } = render(<DeployDirection section={APP_CHAT} pointer={pointer} realm="tenant" {...strayKey(pointer)} />);
            expect(container.innerHTML).toBe('');
        }
    });

    it('regression: a tenant-projected section read in the operator realm still carries no host data', () => {
        const tenant = sectionForRealm(APP_CHAT, 'tenant');
        const { container } = render(<DeployDirection section={tenant} pointer="/openai/api_key" realm="operator" {...strayKey('/openai/api_key')} />);
        expect(container.innerHTML).toBe('');
    });
});

describe('CascadeLayers', () => {
    it('renders the key layers, its sources and its env var in the operator realm', () => {
        const { container } = render(<CascadeLayers section={APP_CHAT} pointer="/default_model" realm="operator" />);
        expect(container.querySelectorAll('li[data-config-layer]').length).toBe(1);
        expect(container.textContent).toContain('config/app/chat.php:12');
        expect(container.querySelector('[data-config-env-note]')?.textContent).toContain('CHAT_DEFAULT_MODEL');
    });

    it('regression: a tenant-projected section with the unmodified operator key shows no env name, host path or source', () => {
        const tenant = sectionForRealm(APP_CHAT, 'tenant');
        const { container } = render(<CascadeLayers section={tenant} pointer="/default_model" realm="tenant" {...strayKey('/default_model')} />);
        // The tenant-tunable key keeps its layer and value, with no source and no env note.
        expect(container.querySelectorAll('li[data-config-layer]').length).toBe(1);
        expect(container.textContent).toContain('gpt-x');
        expect(container.querySelector('[data-config-env-note]')).toBeNull();
        expectNoHostData(container.innerHTML);
    });

    it('regression: an out-of-tier key renders no layer value or source, from either the tenant section or the raw pair', () => {
        const tenant = sectionForRealm(APP_CHAT, 'tenant');
        for (const section of [tenant, APP_CHAT]) {
            for (const pointer of ['/openai/api_key', '/google.cse.query/limit']) {
                const { container } = render(<CascadeLayers section={section} pointer={pointer} realm="tenant" {...strayKey(pointer)} />);
                expect(container.innerHTML).toBe('');
            }
        }
    });

    it('regression: the raw operator pair in the tenant realm shows no env name, host path or source', () => {
        const { container } = render(<CascadeLayers section={APP_CHAT} pointer="/default_model" realm="tenant" {...strayKey('/default_model')} />);
        expect(container.querySelectorAll('li[data-config-layer]').length).toBe(1);
        expect(container.querySelector('[data-config-env-note]')).toBeNull();
        expectNoHostData(container.innerHTML);
    });

    it('never renders a secret value, in the operator realm', () => {
        const { container } = render(<CascadeLayers section={APP_CHAT} pointer="/openai/api_key" realm="operator" />);
        expect(container.querySelector('[data-config-secret]')?.getAttribute('data-config-secret')).toBe('set');
        expect(container.innerHTML).not.toContain(SECRET_CANARY);
    });
});

describe('isDeployOnly', () => {
    it('holds for a key no runtime tier can write, by overridability, effect or a ceiling below the operator', () => {
        expect(isDeployOnly(keyFor(APP_CHAT, '/openai/api_key')!)).toBe(true);
        expect(isDeployOnly(keyFor(APP_CHAT, '/google.cse.query/limit')!)).toBe(true);
        expect(isDeployOnly(keyFor(APP_CHAT, '/default_model')!)).toBe(false);
        expect(isDeployOnly(keyFor(BEAM_UX, '/cache_ttl')!)).toBe(false);
        const liveHost = { ...keyFor(APP_CHAT, '/default_model')!, ceiling: 'host' as const };
        expect(isDeployOnly(liveHost)).toBe(true);
    });
});
