import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  ListSkeleton,
  ListState,
  SimpleSelect,
} from "@schemastud/ui";
import { useState } from "react";
import { DisconnectedBanner } from "./DisconnectedBanner";
import { useConnectionStatus, useExtensionsCatalog } from "./hooks";
import { RequiresSplicewireBadge, TrustBadge } from "./TrustBadge";
import type { CatalogFilters, ExtensionIdentity, ExtensionListingSummary } from "./types";

const KIND_LABELS: Record<string, string> = {
  scaffold_pack: "Scaffold Pack",
  beam_extension: "Beam Extension",
};

function kindLabel(kind: string): string {
  return KIND_LABELS[kind] ?? kind;
}

/**
 * How stale the provenance claim is, in words. Deliberately coarse: the useful question on a
 * catalog card is "is this roughly current or clearly old", and a precise timestamp there invites
 * a reader to treat a synced copy as a live one.
 */
function syncedAgo(iso: string): string {
  const when = new Date(iso).getTime();

  if (Number.isNaN(when)) return "at an unknown time";

  const minutes = Math.max(0, Math.round((Date.now() - when) / 60_000));

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.round(minutes / 60);

  return hours < 24 ? `${hours}h ago` : `${Math.round(hours / 24)}d ago`;
}

function ListingCard({
  listing,
  onSelect,
}: {
  listing: ExtensionListingSummary;
  onSelect: (identity: ExtensionIdentity) => void;
}) {
  return (
    <Card
      role="button"
      tabIndex={0}
      // A stable handle for one offering in the catalog. "Is this listing offered / no longer
      // offered" is the assertion the whole withdrawal and takedown policy turns on, and a text
      // probe over the page would also match a toast or an open detail sheet.
      data-testid="extension-card"
      onClick={() => onSelect({ sellerSlug: listing.sellerSlug, slug: listing.slug })}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          // Consume activation before sheet autofocus moves to its Close button.
          e.preventDefault();
          onSelect({ sellerSlug: listing.sellerSlug, slug: listing.slug });
        }
      }}
      className="cursor-pointer transition-colors hover:border-primary/40"
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base">{listing.name}</CardTitle>
          {listing.requiresSplicewire && <RequiresSplicewireBadge />}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <TrustBadge tier={listing.trustTier} />
          <Badge
            variant="outline"
            className="font-normal text-muted-foreground"
          >
            {kindLabel(listing.kind)}
          </Badge>
          {listing.isInstalled && (
            <Badge
              variant="outline"
              className="font-normal text-emerald-600 dark:text-emerald-400"
            >
              Installed
            </Badge>
          )}
          {/* ux-demo-convergence G5 — a paid listing this buyer has already bought. Without it the
              card shows a price for something they own, which reads as "buy it again". */}
          {!listing.isFree && listing.isEntitled && !listing.isInstalled && (
            <Badge
              variant="outline"
              className="font-normal text-emerald-600 dark:text-emerald-400"
            >
              Purchased
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-1 text-sm text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>{listing.sellerName}</span>
          <span className="font-medium text-foreground">
            {listing.isFree ? "Free" : listing.priceLabel}
          </span>
        </div>
        {/* ux-demo-convergence G5 (G5-CATALOG-FEDERATION) — WHERE this offering came from.
            Absent on a listing this host published itself, which is the only visible difference
            between a real federated row and a locally-seeded fixture. */}
        {listing.marketName && (
          <span className="text-xs" data-testid="listing-provenance">
            From {listing.marketName}
            {listing.syncedAt ? ` · synced ${syncedAgo(listing.syncedAt)}` : null}
          </span>
        )}
      </CardContent>
    </Card>
  );
}

/** The install-mechanism facet is a fixed two-value vocabulary — the "All kinds" dropdown options,
 * static (ticket 08 revision: the catalog no longer computes a `facets.kinds` vocabulary
 * server-side; there are only ever these two install mechanisms). */
const KIND_OPTIONS = [
  { value: "", label: "All kinds" },
  { value: "scaffold_pack", label: "Scaffold Pack" },
  { value: "beam_extension", label: "Beam Extension" },
];

/**
 * The unified `/extensions` catalog (ticket 08, REVISED): ONE surface for both listing kinds, an
 * install-mechanism (`kind`) facet, a category facet, and its own "Platform Tier" Browse section for
 * Satellite/Tower — pulled out of the generic grid purely by `isPlatformTier`, never a second
 * endpoint or listing kind. The area-wide disconnected promo banner renders here, once, off the
 * site-wide `useConnectionStatus()` fact (no longer bundled into the catalog response — see that
 * hook's own docblock). The category filter is a free-text Silo-slug box, not a dropdown: the
 * catalog no longer computes a `facets.categories` vocabulary server-side (the declarative
 * `market-extensions` particle resource has no facet-computation step) — a host wanting a dropdown
 * can build one off its own Silo list (e.g. the `/silos` resource) and pass the chosen slug through
 * `filters.category` unchanged.
 */
export function ExtensionsCatalog({
  onSelect,
  plays,
  onManageMarkets,
}: {
  onSelect: (identity: ExtensionIdentity) => void;
  /** A real, admitted host action; omitted for read-only and connect-less catalogs. */
  onManageMarkets?: () => void;
  /**
   * The cross-instance sides the host plays (APP-11/APP-24, IA-6). The "not connected to Splicewire"
   * banner is a CLIENT concern — a hub has no upstream to be disconnected from — so it renders only
   * where `plays` includes `client`. Undefined (a host that does not pass it) keeps prior behavior.
   */
  plays?: readonly string[];
}) {
  const [filters, setFilters] = useState<CatalogFilters>({});
  const { data, isPending, isError, isFetching, refetch } = useExtensionsCatalog(filters);
  const { data: connectionStatus } = useConnectionStatus();

  // The failure state names the recovery on the surface: the reason, and a Retry that re-runs the
  // same query. Plain "Try again." copy with nothing to press left the reader nowhere to go.
  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-start gap-3 rounded-md border border-dashed p-6"
      >
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium">Could not load extensions.</p>
          <p className="text-sm text-muted-foreground">
            The catalog did not answer. Check the connection and retry.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={isFetching}
          onClick={() => void refetch()}
        >
          {isFetching ? "Retrying…" : "Retry"}
        </Button>
      </div>
    );
  }

  const filtered = Boolean(filters.category || filters.kind);

  const listings = data?.listings ?? [];
  const platformTier = listings.filter((l) => l.isPlatformTier);
  const rest = listings.filter((l) => !l.isPlatformTier);

  return (
    <div className="flex flex-col gap-6">
      {connectionStatus &&
        !connectionStatus.connected &&
        // APP-24 (host-true): a hub has no upstream, so the disconnected banner is a client-only
        // surface. Render it only where this host plays `client`; `undefined` keeps prior behavior.
        (plays === undefined || plays.includes("client")) && (
          <DisconnectedBanner
            marketConnected={(connectionStatus.markets ?? []).some((market) => market.status === "connected")}
          />
        )}

      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Filter by category"
          value={filters.category ?? ""}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value || undefined }))
          }
          placeholder="Filter by category…"
          className="w-48"
        />
        <SimpleSelect
          aria-label="Filter by kind"
          value={filters.kind ?? ""}
          onValueChange={(value) =>
            setFilters((f) => ({ ...f, kind: value || undefined }))
          }
          options={KIND_OPTIONS}
          placeholder="All kinds"
          // The same width as the category input beside it: the trigger defaults to w-full (launch ticket 05 item 6).
          className="w-48"
        />
        {filtered && (
          <Button variant="ghost" size="sm" onClick={() => setFilters({})}>
            Clear filters
          </Button>
        )}
      </div>

      <ListState
        isPending={isPending}
        hasItems={listings.length > 0}
        skeleton={<ListSkeleton variant="grid" />}
      >
        <div className="flex flex-col gap-6">
          {listings.length === 0 && (
            // The empty state says WHICH empty it is: a filter that matched nothing is recoverable
            // from right here, a catalog with no listings at all is not.
            <div
              data-testid="catalog-empty"
              className="flex flex-col items-start gap-1 rounded-md border border-dashed p-6 text-sm"
            >
              <p className="font-medium">
                {filtered
                  ? "No extensions match these filters."
                  : "No extensions are available yet."}
              </p>
              <p className="text-muted-foreground">
                {filtered
                  ? "Clear the filters to see the whole catalog."
                  : "Listings appear here once this site publishes or connects to a market."}
              </p>
              {!filtered && onManageMarkets ? (
                <Button variant="outline" size="sm" className="mt-2" onClick={onManageMarkets}>
                  Connect a market
                </Button>
              ) : null}
            </div>
          )}
          {platformTier.length > 0 && (
            <section className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Platform Tier
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {platformTier.map((listing) => (
                  <ListingCard
                    key={listing.publicId}
                    listing={listing}
                    onSelect={onSelect}
                  />
                ))}
              </div>
            </section>
          )}
          {rest.length > 0 && (
            <section className="flex flex-col gap-3">
              {platformTier.length > 0 && (
                <h3 className="text-sm font-semibold text-muted-foreground">
                  Extensions
                </h3>
              )}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((listing) => (
                  <ListingCard
                    key={listing.publicId}
                    listing={listing}
                    onSelect={onSelect}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </ListState>
    </div>
  );
}
