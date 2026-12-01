/**
 * Provenance on a host page (config-sections ticket 12): the per-key provenance dot and the deploy direction. A page
 * that keeps its own UX (Meters & entitlements, a DataTable row) shows where a value comes from without mounting the
 * Config area: the dot opens that key's ladder, and a key no runtime tier can write says which env var or host file
 * changes it, in place of a bare "set at deployment" badge.
 *
 * The ladder is the Cascade inspector's own layer list ({@link CascadeLayers}), and the read is `useConfigValue`'s, so
 * realm filtering and secrets hold exactly as they do in the Config area: in the tenant realm a key whose ceiling does
 * not admit the tenant tier has no dot, and a secret shows set or not set, never a value.
 *
 * The ladder is PORTALLED to `document.body` and positioned against the dot, because a popover rendered in place is
 * clipped by an `overflow: hidden` table cell (the app's DataTable).
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { ResourceKey } from '@schemastud/frame';
import type { SchemaNode } from '@schemastud/seam';
import { Button, cn } from '@schemastud/ui';
import { X } from 'lucide-react';
import { useBeamUxMessages } from '../messages.js';
import { say } from '../message-descriptor.js';
import { richMessage } from '../rich-message.js';
import { useConfigValue } from './bind';
import {
    deploySource,
    isDeployOnly,
    keyLabel,
    provenance,
    TIER_WORD,
    type ConfigKeyData,
    type ConfigRealm,
    type ConfigSectionData,
} from './model';
import { envState, PlainValue, SecretValue, TIER_DOT, TierPill } from './parts';

const STANDING_NOTE = {
    shadowed: 'splicewire-beam-ux::messages.config_standing_shadowed',
    removed: 'splicewire-beam-ux::messages.config_standing_removed',
} as const;

/**
 * A key's layers top-down, the winner ringed, each closed tier in its place, and the env var feeding it. The Cascade
 * inspector and the provenance dot render this one list. A secret's winning layer shows only set or not set, and every
 * other layer of a secret is withheld: no layer value of a secret is read.
 */
export function CascadeLayers({ keyData, className }: { keyData: ConfigKeyData; className?: string }) {
    const m = useBeamUxMessages();
    const rows = provenance(keyData);
    return (
        <>
            <ol className={cn('space-y-2', className)} aria-label={m.t('splicewire-beam-ux::messages.config_layers')}>
                {rows.map((row, i) =>
                    row.kind === 'closed' ? (
                        <li key={`closed-${row.tier}`} data-config-layer={row.tier} data-config-standing="closed" className="rounded-lg border border-dashed">
                            <header className="flex items-center justify-between gap-2 border-b border-dashed px-3 py-1.5">
                                <TierPill tier={row.tier} />
                                <span className="font-mono text-[10.5px] text-muted-foreground">{m.t('splicewire-beam-ux::messages.config_standing_closed')}</span>
                            </header>
                            <p className="px-3 py-2 text-xs text-muted-foreground">{m.t('splicewire-beam-ux::messages.config_closed_note', { tier: m.t(TIER_WORD[row.tier]) })}</p>
                        </li>
                    ) : (
                        <li
                            key={`${row.layer.tier}-${i}`}
                            data-config-layer={row.layer.tier}
                            data-config-standing={row.standing}
                            className={cn('rounded-lg border', row.standing === 'wins' ? 'ring-1 ring-primary/25' : 'opacity-80')}
                        >
                            <header className="flex items-center justify-between gap-2 border-b px-3 py-1.5">
                                <TierPill tier={row.layer.tier} />
                                <span className="truncate font-mono text-[10.5px] text-muted-foreground" title={row.layer.source ?? ''}>
                                    {row.layer.source ?? '—'}
                                </span>
                            </header>
                            <div className="space-y-0.5 px-3 py-2">
                                {keyData.secret ? (
                                    row.standing === 'wins' ? <SecretValue set={keyData.set} /> : <span className="font-mono text-xs text-muted-foreground">{m.t('splicewire-beam-ux::messages.config_withheld')}</span>
                                ) : (
                                    <PlainValue value={row.layer.value} struck={row.standing !== 'wins'} />
                                )}
                                {(row.standing === 'shadowed' || row.standing === 'removed') && (
                                    <p className="font-mono text-[10.5px] text-muted-foreground">{m.t(STANDING_NOTE[row.standing])}</p>
                                )}
                            </div>
                        </li>
                    ),
                )}
            </ol>
            {keyData.env && (
                <p data-config-env-note className="font-mono text-[10.5px] text-muted-foreground">
                    {keyData.env.name}: {m.t(envState(keyData.env.set))}
                    {keyData.env.file && ` (${keyData.env.file}${keyData.env.line === null ? '' : `:${keyData.env.line}`})`}
                </p>
            )}
        </>
    );
}

/**
 * What changes a key no runtime tier can write ({@link isDeployOnly}): the env var to set, the host file to edit, or the
 * service provider that writes it, each then deployed. A key the operator or the workspace can change renders nothing,
 * since its change is made on the page or in the Config area. In the tenant realm the section carries no env name or
 * path ({@link sectionForRealm}), so none can appear here.
 */
export function DeployDirection({ section, keyData, className }: { section: ConfigSectionData; keyData: ConfigKeyData; className?: string }) {
    const m = useBeamUxMessages();
    if (!isDeployOnly(keyData)) return null;
    const source = deploySource(section, keyData);
    return (
        <p data-config-change="deploy" data-config-deploy-source={source.kind} className={cn('text-xs text-muted-foreground', className)}>
            {source.kind === 'env'
                ? richMessage(m, 'splicewire-beam-ux::messages.config_deploy_env', { name: <code className="font-mono text-foreground">{say(m, source.name)}</code> })
                : source.kind === 'provider'
                  ? m.t('splicewire-beam-ux::messages.config_deploy_provider')
                  : richMessage(m, 'splicewire-beam-ux::messages.config_deploy_file', { name: <code className="font-mono text-foreground">{say(m, source.name)}</code> })}
        </p>
    );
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
                        <DeployDirection section={section} keyData={key} />
                        <CascadeLayers keyData={key} />
                    </div>,
                    document.body,
                )}
        </>
    );
}
