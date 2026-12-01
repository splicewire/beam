/**
 * The ladder renderers the Cascade inspector and the provenance dot share (config-sections ticket 12). INTERNAL: not
 * exported from `@splicewire/beam-ux/config`. Each renders exactly the section and key it is handed, so every caller
 * must hand it a section already projected for its realm ({@link sectionForRealm}) and a key read from that projected
 * section. The public, realm-safe forms are `CascadeLayers` and `DeployDirection` in `./provenance`, which project and
 * look the key up themselves.
 */
import { cn } from '@schemastud/ui';
import { useBeamUxMessages } from '../messages.js';
import { say } from '../message-descriptor.js';
import { richMessage } from '../rich-message.js';
import { deploySource, isDeployOnly, provenance, TIER_WORD, type ConfigKeyData, type ConfigSectionData } from './model';
import { envState, PlainValue, SecretValue, TierPill } from './parts';

const STANDING_NOTE = {
    shadowed: 'splicewire-beam-ux::messages.config_standing_shadowed',
    removed: 'splicewire-beam-ux::messages.config_standing_removed',
} as const;

/**
 * A key's layers top-down, the winner ringed, each closed tier in its place, and the env var feeding it. A secret's
 * winning layer shows only set or not set, and every other layer of a secret is withheld: no layer value of a secret
 * is read. The key must come from a realm-projected section.
 */
export function LayerList({ keyData, className }: { keyData: ConfigKeyData; className?: string }) {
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
 * What changes a deploy-only key ({@link isDeployOnly}): the env var to set, the file to edit, or the service provider
 * that writes it, each then deployed. Renders nothing for a key the operator or the workspace can change. The section
 * and key must be realm-projected: this names whatever env var or path they carry.
 */
export function DeployNote({ section, keyData, className }: { section: ConfigSectionData; keyData: ConfigKeyData; className?: string }) {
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
