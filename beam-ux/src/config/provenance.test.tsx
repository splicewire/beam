// @vitest-environment jsdom
// config-sections 12 (unit 1): the per-key provenance dot and the deploy direction, for a host page that keeps its own UX.
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it } from 'vitest';
import { createFrameKit } from '@schemastud/frame';
import { createMemoryTransport } from '@schemastud/frame/testing';
import { DeployDirection, ProvenanceDot } from './provenance';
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

describe('DeployDirection', () => {
    const key = (pointer: string) => keyFor(APP_CHAT, pointer)!;

    it('names the env var that changes an env-fed host-ceiling key', () => {
        const { container } = render(<DeployDirection section={APP_CHAT} keyData={key('/openai/api_key')} />);
        const note = container.querySelector('[data-config-change="deploy"]');
        expect(note?.getAttribute('data-config-deploy-source')).toBe('env');
        expect(note?.querySelector('code')?.textContent).toBe('OPENAI_API_KEY');
        expect(container.innerHTML).not.toContain(SECRET_CANARY);
    });

    it('names the host file that changes a file-fed host-ceiling key', () => {
        const { container } = render(<DeployDirection section={APP_CHAT} keyData={key('/google.cse.query/limit')} />);
        const note = container.querySelector('[data-config-change="deploy"]');
        expect(note?.getAttribute('data-config-deploy-source')).toBe('file');
        expect(note?.querySelector('code')?.textContent).toBe('config/app/chat.php');
    });

    it('renders nothing for a key the operator or the workspace can change', () => {
        const { container } = render(<DeployDirection section={APP_CHAT} keyData={key('/default_model')} />);
        expect(container.innerHTML).toBe('');
        const ttl = keyFor(BEAM_UX, '/cache_ttl')!;
        expect(render(<DeployDirection section={BEAM_UX} keyData={ttl} />).container.innerHTML).toBe('');
    });

    it('names no env var or path from a tenant-realm section', () => {
        const tenant = sectionForRealm(APP_CHAT, 'tenant');
        // A deploy-only key never reaches the tenant realm; a forced one still has no env name or path to show.
        const forced = { ...key('/google.cse.query/limit'), env: null };
        const { container } = render(<DeployDirection section={tenant} keyData={forced} />);
        expect(container.textContent).not.toContain('config/app/chat.php');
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
