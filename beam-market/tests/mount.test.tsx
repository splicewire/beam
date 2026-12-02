import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
// Import through the package barrel — the same entry a host consumes.
import {
  ExtensionsArea,
  ExtensionDetailSheet,
  ExtensionsCatalog,
  ExtensionsProvider,
  InstalledTab,
  type ExtensionsCatalogRead,
  type ExtensionsClient,
  type InstalledExtension,
} from "../src/index";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.scrollIntoView ??= () => {};
});

// The §8a bar: pure generated-DTO-shaped fixtures so the render can't drift from the real
// projected shape (ADR-0116 §7a — an isolation mount off a pure fixture, no Laravel).
// ticket 08 REVISION: one unified `MarketExtension` shape now serves both the catalog row and the
// detail sheet (no more `facets`/`connected` on the catalog envelope, no more `.summary` wrapper on
// the detail response — `connected` moves to its own `getConnectionStatus()` fixture below).
const CATALOG: ExtensionsCatalogRead = {
  listings: [
    {
      publicId: "public-waveform", slug: "waveform", sellerSlug: "acme",
      name: "Acme Waveform",
      kind: "beam_extension",
      trustTier: "Official",
      requiresSplicewire: true,
      isPlatformTier: false,
      isInstalled: false,
      isFree: false,
      isEntitled: false,
      priceLabel: "$19.99",
      categories: ["Productivity"],
      sellerName: "Acme",
      installCount: 4,
      description: "A test listing.",
      changelog: [],
      marketName: null,
      syncedAt: null,
      installMediated: false,
      createdAt: "2026-08-01T00:00:00Z",
    },
    {
      publicId: "public-satellite", slug: "satellite", sellerSlug: "splicewire",
      name: "Satellite",
      kind: "beam_extension",
      trustTier: "Official",
      requiresSplicewire: true,
      isPlatformTier: true,
      isInstalled: true,
      isFree: true,
      isEntitled: true,
      priceLabel: null,
      categories: ["Platform Tier"],
      sellerName: "Splicewire",
      installCount: 1,
      description: null,
      changelog: [],
      marketName: null,
      syncedAt: null,
      installMediated: false,
      createdAt: "2026-08-01T00:00:00Z",
    },
  ],
};

const DISCONNECTED_STATUS = {
  connected: false,
  pairingGuidance: {
    connectCommand: "php artisan splicewire:connect",
    manualTokenEnvVar: "SPLICEWIRE_TOKEN",
    manualFallbackHint:
      "Paste a Personal Access Token directly: php artisan splicewire:connect --token=<pat>",
  },
  // ux-demo-convergence G5 — no market connection: this site's catalog is its own.
  markets: [],
};

const INSTALLED: InstalledExtension[] = [
  {
    installId: "opaque-install-uuid",
    productId: 2,
    name: "Satellite",
    kind: "beam_extension",
    trustTier: "Official",
    isPlatformTier: true,
    installedAt: "2026-08-01T00:00:00Z",
    installedVersion: "1.0.0",
    latestVersion: "1.1.0",
    updateAvailable: true,
    entitlement: null,
    deployment: {
      state: "detected",
      package: "splicewire/satellite",
      requestedVersion: "1.0.0",
      detectedVersion: "1.0.0",
      lastVerifiedVersion: "1.0.0",
      lastVerifiedAt: "2026-08-01T00:00:00Z",
      notes: null,
      instructions: [],
      error: null,
    },
  },
];

function fakeClient(
  overrides: Partial<ExtensionsClient> = {},
): ExtensionsClient {
  return {
    getCatalog: vi.fn(async () => CATALOG),
    getListing: vi.fn(async () => CATALOG.listings[0]),
    getConnectionStatus: vi.fn(async () => DISCONNECTED_STATUS),
    connectMarket: vi.fn(async () => {
      throw new Error("not used in this fixture");
    }),
    syncMarket: vi.fn(async () => {
      throw new Error("not used in this fixture");
    }),
    disconnectMarket: vi.fn(async () => undefined),
    getInstalled: vi.fn(async () => INSTALLED),
    install: vi.fn(async () => INSTALLED[0]),
    purchase: vi.fn(async () => ({
      productId: 1,
      alreadyEntitled: false,
      entitlement: {
        entitlementId: "entitlement-uuid",
        productId: 1,
        status: "active",
        grantedAt: "2026-09-12T00:00:00Z",
        amountLabel: "$19.00",
        paymentRef: "fake_ch_1",
        licenseId: "lic_1",
        licenseKey: "LIC-TEST-KEY",
        registryUsername: "composer",
        registryUrl: "https://app.example.test/registry",
      },
    })),
    update: vi.fn(async () => ({
      ...INSTALLED[0],
      updateAvailable: false,
      installedVersion: "1.1.0",
    })),
    remove: vi.fn(async () => undefined),
    ...overrides,
  };
}

function mount(
  node: ReactNode,
  client: ExtensionsClient,
  services: Record<string, unknown> = {},
) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <ExtensionsProvider services={{ client, ...services }}>
        {node}
      </ExtensionsProvider>
    </QueryClientProvider>,
  );
}

describe("ExtensionsCatalog — isolation mount (no Laravel)", () => {
  it("returns keyboard detail-sheet focus to the catalogue card on every Escape close", async () => {
    mount(<ExtensionsArea />, fakeClient());
    const first = await screen.findByRole("button", { name: /Acme Waveform/ });
    const second = screen.getByRole("button", { name: /Satellite/ });
    for (const card of [first, first, second]) {
      card.focus();
      expect(document.activeElement).toBe(card);
      fireEvent.keyDown(card, { key: "Enter" });
      const dialog = await screen.findByRole("dialog");
      fireEvent.keyDown(dialog, { key: "Escape" });
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await waitFor(() => expect(document.activeElement).toBe(card));
    }
  });

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])("keeps detail open after complete %s activation until explicit Escape, then restores card focus", async (_name, key) => {
    const user = userEvent.setup();
    mount(<ExtensionsArea />, fakeClient());
    const card = await screen.findByRole("button", { name: /Acme Waveform/ });
    card.focus();
    await user.keyboard(key);
    await screen.findByRole("dialog");
    // Let the controlled sheet settle after both keydown and keyup, including autofocus.
    await new Promise((resolve) => setTimeout(resolve, 700));
    expect(screen.queryByRole("dialog")).not.toBeNull();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(card.isConnected).toBe(true);
    await waitFor(() => expect(document.activeElement).toBe(card));
  });

  it("keeps the Market seat and connection form for a host with connection support", async () => {
    mount(<ExtensionsArea />, fakeClient());
    fireEvent.click(screen.getByRole("button", { name: "Market" }));
    expect(await screen.findByLabelText("Market URL")).toBeTruthy();
    expect(screen.getByLabelText("Connection credential")).toBeTruthy();
  });

  it("keeps publisher browse and installed seats while omitting unsupported Market management", async () => {
    const client = fakeClient({
      connectMarket: undefined,
      syncMarket: undefined,
      disconnectMarket: undefined,
    });
    mount(<ExtensionsArea />, client);
    expect(await screen.findByText("Acme Waveform")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Market" })).toBeNull();
    expect(screen.queryByLabelText("Market URL")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Installed" }));
    await waitFor(() => expect(client.getInstalled).toHaveBeenCalledTimes(1));
    expect(screen.getByRole("button", { name: "Browse" })).toBeTruthy();
  });

  it("offers an empty catalog's connect task only when the host wires connect and admits it", async () => {
    const emptyCatalog = { ...CATALOG, listings: [] };
    const client = fakeClient({ getCatalog: vi.fn(async () => emptyCatalog) });
    mount(<ExtensionsArea />, client, {
      can: (ability: string) => ability === "market-connection.create",
    });

    fireEvent.click(await screen.findByRole("button", { name: "Connect a market" }));
    expect(await screen.findByLabelText("Market URL")).toBeTruthy();
  });

  it.each([
    ["the actor is refused", fakeClient({ getCatalog: vi.fn(async () => ({ ...CATALOG, listings: [] })) }), () => false],
    [
      "only other market mutations are wired",
      fakeClient({
        getCatalog: vi.fn(async () => ({ ...CATALOG, listings: [] })),
        connectMarket: undefined,
      }),
      () => true,
    ],
  ])("does not invent a connect task when %s", async (_reason, client, can) => {
    mount(<ExtensionsArea />, client, { can });

    expect(await screen.findByText("No extensions are available yet.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Connect a market" })).toBeNull();
  });

  it("renders both listing kinds off a pure generated-DTO fixture, with trust + lock badges", async () => {
    const client = fakeClient();
    mount(<ExtensionsCatalog onSelect={() => {}} />, client);

    expect(await screen.findByText("Acme Waveform")).toBeTruthy();
    expect(screen.getByText("Satellite")).toBeTruthy();
    expect(screen.getAllByText("Official").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Requires Splicewire").length).toBe(2);
  });

  it("separates Satellite/Tower into their own Platform Tier Browse section", async () => {
    const client = fakeClient();
    mount(<ExtensionsCatalog onSelect={() => {}} />, client);

    expect(await screen.findByText("Platform Tier")).toBeTruthy();
  });

  it("shows the area-wide disconnected promo banner off the catalog connected fact", async () => {
    const client = fakeClient();
    mount(<ExtensionsCatalog onSelect={() => {}} />, client);

    expect(
      await screen.findByText(/isn.t connected to Splicewire/),
    ).toBeTruthy();
  });

  it("does not show the disconnected banner when connected", async () => {
    const client = fakeClient({
      getConnectionStatus: vi.fn(async () => ({
        ...DISCONNECTED_STATUS,
        connected: true,
      })),
    });
    mount(<ExtensionsCatalog onSelect={() => {}} />, client);

    await screen.findByText("Acme Waveform");
    expect(screen.queryByText(/isn.t connected to Splicewire/)).toBeNull();
  });

  it("does not tell a site with a connected market that it isn't connected", async () => {
    // overnight-ui 07: after a federated market connects ("Connected, 1 listing synced"), the Browse
    // banner still said "This site isn't connected to Splicewire". `connected` is only the Splicewire
    // ACCOUNT pairing (it gates "Requires Splicewire" listings); `markets` is where the catalog comes
    // from. They stay separate facts, so the banner keeps its purpose but must not read as "offline".
    const client = fakeClient({
      getConnectionStatus: vi.fn(async () => ({
        ...DISCONNECTED_STATUS,
        markets: [
          {
            id: "conn-1",
            marketUrl: "https://market.example.test",
            marketName: "Splicewire Market",
            status: "connected",
            registryUrl: "https://market.example.test/registry",
            registryUsername: "composer",
            lastSyncedAt: "2026-09-12T12:00:00Z",
            lastSyncError: null,
            listingCount: 1,
            credentialHint: "9f2c",
            createdAt: "2026-09-12T11:00:00Z",
          },
        ],
      })),
    });
    mount(<ExtensionsCatalog onSelect={() => {}} />, client);

    expect(await screen.findByText(/No Splicewire account connected/)).toBeTruthy();
    expect(screen.queryByText(/isn.t connected to Splicewire/)).toBeNull();
  });

  it("routes card selection to the injected onSelect callback", async () => {
    const client = fakeClient();
    const onSelect = vi.fn();
    mount(<ExtensionsCatalog onSelect={onSelect} />, client);

    fireEvent.click(await screen.findByText("Acme Waveform"));
    expect(onSelect).toHaveBeenCalledWith({ sellerSlug: "acme", slug: "waveform" });
  });
});

describe("InstalledTab — real inline Update/Remove mutations (contract kind 1)", () => {
  it("renders the installed set off a pure fixture and shows update-available state", async () => {
    const client = fakeClient();
    mount(<InstalledTab />, client);

    expect(await screen.findByText("Satellite")).toBeTruthy();
    expect(screen.getByRole("button", { name: /update/i })).toBeTruthy();
  });

  it("routes Update through the injected client.update", async () => {
    const client = fakeClient();
    mount(<InstalledTab />, client);

    fireEvent.click(await screen.findByRole("button", { name: /update/i }));
    await waitFor(() =>
      expect(client.update).toHaveBeenCalledWith("opaque-install-uuid"),
    );
  });

  it("routes Remove through the injected client.remove — a real mutation, not a hide flag", async () => {
    const client = fakeClient();
    mount(<InstalledTab />, client);

    fireEvent.click(await screen.findByRole("button", { name: /remove/i }));
    await waitFor(() =>
      expect(client.remove).toHaveBeenCalledWith("opaque-install-uuid"),
    );
  });
});

describe("ExtensionsArea — top-level composition", () => {
  it("shows Installed only when the host admits its viewAny ability", async () => {
    const deniedClient = fakeClient();
    const denied = mount(<ExtensionsArea />, deniedClient, {
      can: () => false,
    });

    expect(await screen.findByText("Acme Waveform")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Installed" })).toBeNull();
    expect(deniedClient.getInstalled).not.toHaveBeenCalled();
    denied.unmount();

    const admittedClient = fakeClient();
    mount(<ExtensionsArea />, admittedClient, {
      can: (ability: string) => ability === "installed-extension.view",
    });

    expect(await screen.findByText("Acme Waveform")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Installed" }));
    expect(await screen.findByText("Satellite")).toBeTruthy();
  });

  it("switches between Browse and Installed tabs", async () => {
    const client = fakeClient();
    mount(<ExtensionsArea />, client);

    expect(await screen.findByText("Acme Waveform")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Installed" }));
    expect(await screen.findByText("Satellite")).toBeTruthy();
  });
});

describe("ExtensionDetailSheet — guided pairing step (ticket 10)", () => {
  it("renders the pairing guidance off the connection-status DTO when gated and disconnected", async () => {
    const client = fakeClient();
    mount(
      <ExtensionDetailSheet listing={{ sellerSlug: "acme", slug: "waveform" }} onOpenChange={() => {}} />,
      client,
    );

    expect(
      await screen.findByText(/requires a connected Splicewire account/),
    ).toBeTruthy();
    expect(
      screen.getByText(DISCONNECTED_STATUS.pairingGuidance.connectCommand),
    ).toBeTruthy();
    expect(
      screen.getByText(DISCONNECTED_STATUS.pairingGuidance.manualTokenEnvVar),
    ).toBeTruthy();
    expect(
      screen.getByText(/Paste a Personal Access Token directly/),
    ).toBeTruthy();
  });

  it("renders no pairing guidance once connected", async () => {
    const client = fakeClient({
      getConnectionStatus: vi.fn(async () => ({
        ...DISCONNECTED_STATUS,
        connected: true,
      })),
    });
    mount(
      <ExtensionDetailSheet listing={{ sellerSlug: "acme", slug: "waveform" }} onOpenChange={() => {}} />,
      client,
    );

    expect(await screen.findByText("Acme Waveform")).toBeTruthy();
    expect(
      screen.queryByText(DISCONNECTED_STATUS.pairingGuidance.connectCommand),
    ).toBeNull();
  });
});

describe('C39/UX03 — ExtensionsArea top-level heading', () => {
  it('renders exactly one page h1 (default "Extensions")', () => {
    mount(<ExtensionsArea />, fakeClient());
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toBe('Extensions');
  });
  it('lets a host override the page title', () => {
    mount(<ExtensionsArea title="Marketplace" />, fakeClient());
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toBe('Marketplace');
  });
});
