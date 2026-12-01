/**
 * Provenance on a host page (config-sections ticket 12): the per-key provenance dot and the deploy direction. A page
 * that keeps its own UX (Meters & entitlements, a DataTable row) shows where a value comes from without mounting the
 * Config area: the dot opens that key's ladder, and a key no runtime tier can write says which env var or host file
 * changes it, in place of a bare "set at deployment" badge.
 *
 * Every export here enforces its own realm boundary. None takes a key: each takes the section, a pointer and the realm,
 * projects the section for the realm ({@link sectionForRealm}) and looks the key up in that projection, so a caller
 * cannot hand it env names, paths or layer sources the realm may not see. In the tenant realm a key whose ceiling does
 * not admit the tenant tier renders nothing, and a secret shows set or not set, never a value.
 *
 * The dot's ladder is PORTALLED to `document.body` and positioned against the dot, because a popover rendered in place
 * is clipped by an `overflow: hidden` table cell (the app's DataTable).
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { ResourceKey } from '@schemastud/frame';
import type { SchemaNode } from '@schemastud/seam';
import { Button, cn } from '@schemastud/ui';
import { X } from 'lucide-react';
import { useBeamUxMessages } from '../messages.js';
import { useConfigValue } from './bind';
import { DeployNote, LayerList } from './ladder';
import { keyFor, keyLabel, sectionForRealm, type ConfigKeyData, type ConfigRealm, type ConfigSectionData } from './model';
import { TIER_DOT, TierPill } from './parts';

export interface ConfigKeyViewProps {
    /** The `beam-config` section row, as served or already projected. It is projected for `realm` again here. */
    section: ConfigSectionData;
    /** The key's JSON pointer (RFC 6901, relative to the root). A pointer into a key's value resolves to that key. */
    pointer: string;
    /** Required, so that no caller reaches the operator view by omission. */
    realm: ConfigRealm;
    className?: string;
}

/** The section as `realm` sees it, and the key at `pointer` in that view: the only key data the public helpers render. */
function projectedKey(section: ConfigSectionData, pointer: string, realm: ConfigRealm): { view: ConfigSectionData; key: ConfigKeyData } | null {
    const view = sectionForRealm(section, realm);
    const key = keyFor(view, pointer);
    return key ? { view, key } : null;
}

/**
 * A key's layers top-down, as `realm` sees them: the winner ringed, each closed tier in its place, and in the operator
 * realm the env var feeding it. The Cascade inspector renders the same list. Nothing for a key the realm cannot read.
 */
export function CascadeLayers({ section, pointer, realm, className }: ConfigKeyViewProps) {
    const found = projectedKey(section, pointer, realm);
    if (!found) return null;
    return <LayerList keyData={found.key} className={className} />;
}

/**
 * What changes a key no runtime tier can write ({@link isDeployOnly}): the env var to set, the host file to edit, or the
 * service provider that writes it, each then deployed. Nothing for a key the operator or the workspace can change, and
 * nothing for a key the realm cannot read. (A deploy-only key never admits the tenant tier, so the tenant realm sees
 * no direction at all.)
 */
export function DeployDirection({ section, pointer, realm, className }: ConfigKeyViewProps) {
    const found = projectedKey(section, pointer, realm);
    if (!found) return null;
    return <DeployNote section={found.view} keyData={found.key} className={className} />;
}

export interface ProvenanceDotProps<K extends ResourceKey = ResourceKey> {
    /** The `beam-config` resource. */
    resource: K;
    /** The section root, which is also its `beam-config` row id. */
    root: string;
    /** The key's JSON pointer (RFC 6901, relative to the root). */
    pointer: string;
    realm?: ConfigRealm;
    className?: string;
}

/** The ladder's width, and the gap it keeps from the dot and the viewport edge (px). */
const PANEL_WIDTH = 320;
const GAP = 6;
const EDGE = 8;

/**
 * A small dot in the colour of the tier that set the key's effective value. It opens that key's ladder: the tier that
 * set it, each tier's value, and for a deploy-only key what changes it. Renders nothing while the section is read, and
 * nothing for a pointer the realm may not see.
 */
export function ProvenanceDot<K extends ResourceKey = ResourceKey>({ resource, root, pointer, realm = 'operator', className }: ProvenanceDotProps<K>) {
    const m = useBeamUxMessages();
    const read = useConfigValue(resource, root, pointer, realm);
    const [open, setOpen] = useState(false);
    const [style, setStyle] = useState<CSSProperties>({ position: 'fixed', top: 0, left: 0 });
    const trigger = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    const panelId = useId();

    const place = useCallback(() => {
        const rect = trigger.current?.getBoundingClientRect();
        if (!rect) return;
        const width = Math.min(PANEL_WIDTH, window.innerWidth - EDGE * 2);
        const left = Math.max(EDGE, Math.min(rect.left, window.innerWidth - width - EDGE));
        setStyle({ position: 'fixed', top: rect.bottom + GAP, left, width, zIndex: 50 });
    }, []);

    const close = useCallback((refocus: boolean) => {
        setOpen(false);
        if (refocus) trigger.current?.focus();
    }, []);

    useLayoutEffect(() => {
        if (!open) return;
        place();
        panel.current?.focus();
    }, [open, place]);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') close(true);
        };
        const onPointer = (event: PointerEvent) => {
            const target = event.target as Node | null;
            if (target && (panel.current?.contains(target) || trigger.current?.contains(target))) return;
            close(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [open, close, place]);

    const { key, section } = read;
    if (!section || !key) return null;
    const label = keyLabel(section.schema as SchemaNode, key.pointer);
    const name = m.t('splicewire-beam-ux::messages.config_provenance_for', { label });

    return (
        <>
            <button
                ref={trigger}
                type="button"
                data-config-provenance-dot={key.pointer}
                data-config-tier={key.tier}
                aria-label={name}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                onClick={() => (open ? close(false) : setOpen(true))}
                className={cn(
                    'inline-flex size-5 flex-none items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring',
                    className,
                )}
            >
                <span className={cn('size-2 rounded-full', TIER_DOT[key.tier])} aria-hidden />
            </button>
            {open &&
                createPortal(
                    <div
                        ref={panel}
                        id={panelId}
                        role="dialog"
                        aria-label={name}
                        tabIndex={-1}
                        data-config-provenance={key.pointer}
                        style={style}
                        className="max-h-[70vh] space-y-3 overflow-y-auto rounded-lg border bg-popover p-3 text-popover-foreground shadow-lg outline-none"
                    >
                        <header className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-1">
                                <div className="truncate font-mono text-[11px] text-muted-foreground">
                                    {section.root}
                                    {key.pointer}
                                </div>
                                <div className="text-sm font-semibold tracking-tight">{label}</div>
                                <div data-config-set-by={key.tier} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    {m.t('splicewire-beam-ux::messages.config_provenance_set_by')}
                                    <TierPill tier={key.tier} />
                                </div>
                            </div>
                            <Button size="sm" variant="ghost" className="h-7 px-2" onClick={() => close(true)} aria-label={m.t('splicewire-beam-ux::messages.config_provenance_close')}>
                                <X className="size-3.5" />
                            </Button>
                        </header>
                        {/* `section` and `key` are useConfigValue's: already projected for `realm`. */}
                        <DeployNote section={section} keyData={key} />
                        <LayerList keyData={key} />
                    </div>,
                    document.body,
                )}
        </>
    );
}
