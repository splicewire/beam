import { Button, cn } from '@schemastud/ui';
import { useRef, useState } from 'react';
import { ExtensionDetailSheet } from './ExtensionDetailSheet';
import { ExtensionsCatalog } from './ExtensionsCatalog';
import { InstalledTab } from './InstalledTab';
import { MarketConnectionPanel } from './MarketConnectionPanel';
import { useExtensionsServices } from './provider';

import type { ExtensionIdentity } from './types';

type Tab = 'browse' | 'installed' | 'market';

/**
 * The beam-core Extensions area (ticket 08) — the whole `/extensions` surface a beam host mounts
 * at whatever route it likes: `Browse` (the unified catalog + its own Platform Tier section) and
 * `Installed` (the package-manager-style list). This is the ONE exported top-level component a
 * host wires up; everything else in this package is composed underneath it.
 */
export function ExtensionsArea({
  className,
  plays,
  title = 'Extensions',
}: {
  className?: string;
  /** Host-supplied page heading (UX03/C39); the area renders exactly one h1 from it. */
  title?: string;
  /** The sides the host plays (APP-11); forwarded to the catalog's host-true banner gate. */
  plays?: readonly string[];
}) {
    const [tab, setTab] = useState<Tab>('browse');
    const [selectedListing, setSelectedListing] = useState<ExtensionIdentity | null>(null);
    const detailTrigger = useRef<HTMLElement | null>(null);
    const { client, can } = useExtensionsServices();
    const hasMarketActions = Boolean(client.connectMarket || client.syncMarket || client.disconnectMarket);
    const canConnectMarket = Boolean(client.connectMarket) && (can?.('market-connection.create') ?? true);
    const canViewInstalled = can?.('installed-extension.view') ?? true;
    const activeTab =
        (tab === 'market' && !hasMarketActions) || (tab === 'installed' && !canViewInstalled) ? 'browse' : tab;

    return (
        <div className={cn('flex flex-col gap-4', className)}>
            <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
            <div className="flex items-center gap-1 border-b">
                <TabButton active={activeTab === 'browse'} onClick={() => setTab('browse')}>
                    Browse
                </TabButton>
                {canViewInstalled && (
                    <TabButton active={tab === 'installed'} onClick={() => setTab('installed')}>
                        Installed
                    </TabButton>
                )}
                {/* ux-demo-convergence G5 (G5-CATALOG-FEDERATION) — a third seat, because "where
                    does this catalog come from" is a question about the SITE, not about any
                    listing in it. Putting it inside Browse would have made the connection state
                    something you can only see while looking at the thing it explains, and would
                    have left a site with no catalog at all (disconnected, or refused) with nowhere
                    to go. */}
                {hasMarketActions && (
                    <TabButton active={tab === 'market'} onClick={() => setTab('market')}>
                        Market
                    </TabButton>
                )}
            </div>

            {activeTab === 'browse' && (
                <ExtensionsCatalog
                    onSelect={(identity) => {
                        detailTrigger.current =
                            document.activeElement instanceof HTMLElement && document.activeElement !== document.body
                                ? document.activeElement
                                : null;
                        setSelectedListing(identity);
                    }}
                    plays={plays}
                    onManageMarkets={canConnectMarket ? () => setTab('market') : undefined}
                />
            )}
            {activeTab === 'installed' && <InstalledTab />}
            {activeTab === 'market' && <MarketConnectionPanel />}

            <ExtensionDetailSheet
                listing={selectedListing}
                onCloseAutoFocus={(event) => {
                    // Catalogue cards open a controlled sheet without a registered SheetTrigger.
                    if (detailTrigger.current?.isConnected) {
                        event.preventDefault();
                        detailTrigger.current.focus({ preventScroll: true });
                    }
                }}
                onOpenChange={(open) => {
                    if (!open) setSelectedListing(null);
                }}
            />
        </div>
    );
}

function TabButton({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <Button
            variant="ghost"
            className={cn(
                'rounded-none border-b-2 border-transparent px-3 pb-2 font-normal text-muted-foreground hover:bg-transparent',
                active && 'border-primary font-medium text-foreground',
            )}
            onClick={onClick}
        >
            {children}
        </Button>
    );
}
