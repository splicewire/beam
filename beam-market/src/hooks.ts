import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  extensionsErrorMessage,
  useExtensionsNotify,
  useExtensionsServices,
} from "./provider";
import type {
  CatalogFilters,
  ExtensionIdentity,
  InstalledExtension,
  MarketConnection,
  MarketConnectionInput,
  MarketExtension,
} from "./types";

/**
 * ux-demo-convergence G5 — a mutation's toast reports the OBSERVED runtime state, never the fact
 * that a row was written. "Installed." after an acquire that deployed nothing is precisely the
 * claim JOURNEYS.md §G5 forbids ("It cannot label code installed or updated because only a
 * database row changed"), so the word only ever appears when the host's probe saw the package.
 */
function deploymentMessage(
  installed: InstalledExtension,
  verb: "Acquired" | "Checked",
): string {
  const { state, detectedVersion, requestedVersion } = installed.deployment;

  if (state === "detected") {
    return `${installed.name} is active${
      detectedVersion ? ` at v${detectedVersion}` : ""
    }.`;
  }

  if (state === "not_applicable") {
    return `${verb === "Acquired" ? "Installed" : "Updated"}.`;
  }

  if (state === "removal_pending") {
    return "Still deployed — run the removal step shown on the row.";
  }

  return `${verb}. ${
    requestedVersion
      ? `v${requestedVersion} is not deployed yet`
      : "Nothing is deployed yet"
  } — follow the deployment step shown on the Installed tab.`;
}

// Query keys are package-namespaced — the host owns the QueryClient; these hooks run on whatever
// provider wraps the host tree.
const catalogKey = (filters?: CatalogFilters) =>
  [
    "beam-market",
    "catalog",
    filters?.category ?? null,
    filters?.kind ?? null,
  ] as const;
const listingKey = (identity: ExtensionIdentity | null) =>
  ["beam-market", "listing", identity?.sellerSlug ?? null, identity?.slug ?? null] as const;
const INSTALLED_KEY = ["beam-market", "installed"] as const;
const CONNECTION_STATUS_KEY = ["beam-market", "connection"] as const;
const MARKETS_KEY = ["beam-market", "markets"] as const;

/** The unified `/extensions` catalog — one query for both listing kinds, filterable by category/kind. */
export function useExtensionsCatalog(filters?: CatalogFilters) {
  const { client } = useExtensionsServices();
  return useQuery({
    queryKey: catalogKey(filters),
    queryFn: () => client.getCatalog(filters),
  });
}

export function useExtensionListing(identity: ExtensionIdentity | null) {
  const { client } = useExtensionsServices();
  return useQuery({
    queryKey: listingKey(identity),
    queryFn: () => client.getListing(identity!),
    enabled: identity !== null,
  });
}

/**
 * The site-wide connection fact (ticket 08 revision) — fetched ONCE, shared by every surface that
 * needs it (the disconnected promo banner, the detail sheet's gated-and-disconnected notice) rather
 * than each catalog/detail response carrying its own copy. Long `staleTime`: this fact changes only
 * when a human actually runs the connect flow, never on a normal catalog browse.
 */
export function useConnectionStatus() {
  const { client } = useExtensionsServices();
  return useQuery({
    queryKey: CONNECTION_STATUS_KEY,
    queryFn: () => client.getConnectionStatus(),
    staleTime: 60_000,
  });
}

/**
 * ux-demo-convergence G5 (G5-CATALOG-FEDERATION) — the markets this site reads its catalog from.
 *
 * Served off the SAME site-wide endpoint as the Splicewire-antenna fact (they arrive together;
 * see `ConnectionStatusData`), so the connection screen costs no extra request — but kept under
 * its own query key, because a re-sync invalidates the market list and has nothing to say about
 * the antenna.
 */
export function useMarketConnections() {
  const { client } = useExtensionsServices();

  return useQuery({
    queryKey: MARKETS_KEY,
    queryFn: async () => (await client.getConnectionStatus()).markets ?? [],
  });
}

/**
 * Connect this site to a market.
 *
 * The server verifies the credential against that market BEFORE writing, so a refusal rejects
 * here with the market's own words — a revoked key, a URL that is not a Splicewire market — and
 * the operator is told which of the two it was rather than being handed a row that claims to be
 * connected.
 */
export function useConnectMarket() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: async (input: MarketConnectionInput) => {
      if (!client.connectMarket)
        throw new Error("This host does not support connecting to a market.");
      return client.connectMarket(input);
    },
    onSuccess: (connection) => {
      // The CATALOG changes too, not just the market list: a connected site's catalog is its
      // market's, so every catalog query is stale the instant this lands.
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });
      notify({
        type: "success",
        message: `Connected to ${
          connection.marketName || connection.marketUrl
        }. ${connection.listingCount} ${
          connection.listingCount === 1 ? "listing" : "listings"
        } synced.`,
      });
    },
    onError: (err) => {
      notify({
        type: "error",
        message: extensionsErrorMessage(
          err,
          "Could not connect to that market.",
        ),
      });
      onError?.(err);
    },
  });
}

/**
 * Re-sync one connection.
 *
 * ⚠️ A FAILED sync resolves here, it does not reject — the server answers 200 carrying the
 * connection's new state, because the operator asked "try again", the host tried, and the answer
 * is the row. Rejecting would render a generic transport error in place of the one field that
 * explains the failure. So this branches on the resolved status instead of on a rejection.
 */
export function useSyncMarket() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: async (connectionId: string) => {
      if (!client.syncMarket)
        throw new Error("This host does not support re-syncing a market.");
      return client.syncMarket(connectionId);
    },
    onSuccess: (connection: MarketConnection) => {
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });

      if (connection.status === "connected") {
        notify({
          type: "success",
          message: `${connection.marketName || connection.marketUrl}: ${
            connection.listingCount
          } ${connection.listingCount === 1 ? "listing" : "listings"}.`,
        });

        return;
      }

      notify({
        type: "error",
        message:
          connection.lastSyncError ??
          "The sync did not complete. The catalog below is the last one this site saw.",
      });
    },
    onError: (err) => {
      notify({ type: "error", message: "Re-sync failed." });
      onError?.(err);
    },
  });
}

/** Disconnect a market: its listings leave this catalog; installs and their rows survive. */
export function useDisconnectMarket() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: async (connectionId: string) => {
      if (!client.disconnectMarket)
        throw new Error("This host does not support disconnecting a market.");
      return client.disconnectMarket(connectionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });
      notify({
        type: "success",
        message:
          "Disconnected. Its listings have left this catalog; anything already deployed here is untouched.",
      });
    },
    onError: (err) => {
      notify({ type: "error", message: "Could not disconnect." });
      onError?.(err);
    },
  });
}

/** The Installed tab's real data source. */
export function useInstalledExtensions() {
  const { client } = useExtensionsServices();
  return useQuery({
    queryKey: INSTALLED_KEY,
    queryFn: () => client.getInstalled(),
  });
}

/**
 * Buys a PAID listing (ux-demo-convergence G5) — the mutation behind the catalog's Buy control, and
 * the only path an entitlement is ever created on.
 *
 * A DECLINED payment rejects (402), so it lands in `onError` next to every other refusal rather
 * than in `onSuccess` with a status field — which is what makes "purchase failed, try again" a real
 * state the surface can render, and makes it impossible for a failed checkout to read as a
 * purchase. The error message is the SERVER's: it names the decline code the rail returned.
 */
export function usePurchaseExtension() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: (slug: string) => client.purchase(slug),
    onSuccess: (purchase, slug) => {
      // The capture response bridges refetch latency; a subsequent authoritative read wins.
      queryClient.setQueriesData<MarketExtension>(
        { queryKey: ["beam-market", "listing"] },
        (previous) => (previous?.slug === slug ? { ...previous, isEntitled: true } : previous),
      );
      // Both the catalog (`isEntitled`) and the Installed tab (the delivered credential) change.
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });
      notify({
        type: "success",
        message: purchase.alreadyEntitled
          ? "You already own this — nothing was charged."
          : `Purchased${
              purchase.entitlement.amountLabel
                ? ` for ${purchase.entitlement.amountLabel}`
                : ""
            }. You can install it now.`,
      });
    },
    onError: (err) => {
      notify({
        type: "error",
        message: extensionsErrorMessage(err, "The payment was not completed."),
      });
      onError?.(err);
    },
  });
}

/** Materializes an install — the ONLY path a Listing (any kind, including Platform Tier) ever becomes "installed". */
export function useInstallExtension() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: (slug: string) => client.install(slug),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });
      notify({
        type: "success",
        message:
          "status" in result && result.status === "awaiting_ops_review"
            ? "Install request sent for review."
            : deploymentMessage(result as InstalledExtension, "Acquired"),
      });
    },
    onError: (err) => {
      // The server's own words. A paid listing acquired without an entitlement answers 403 naming
      // the price; "Install failed." would have hidden the one fact the buyer needs.
      notify({
        type: "error",
        message: extensionsErrorMessage(err, "Install failed."),
      });
      onError?.(err);
    },
  });
}

/** The Installed tab's real (inline) Update action — a mutation, never a read-only mirror. */
export function useUpdateInstalledExtension() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: (installId: string) => client.update(installId),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: INSTALLED_KEY });
      notify({
        type: "success",
        message: deploymentMessage(result, "Checked"),
      });
    },
    onError: (err) => {
      notify({ type: "error", message: "Update failed." });
      onError?.(err);
    },
  });
}

/** The Installed tab's real (inline) Remove action — a mutation, never a read-only mirror. */
export function useRemoveInstalledExtension() {
  const { client, onError } = useExtensionsServices();
  const queryClient = useQueryClient();
  const notify = useExtensionsNotify();

  return useMutation({
    mutationFn: (installId: string) => client.remove(installId),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["beam-market"] });
      notify({
        type: "success",
        message:
          result?.status === "awaiting_ops_review"
            ? "Removal request sent for review."
            : "Removal requested. If the package is still deployed, run the removal step shown on the row.",
      });
    },
    onError: (err) => {
      notify({ type: "error", message: "Remove failed." });
      onError?.(err);
    },
  });
}
