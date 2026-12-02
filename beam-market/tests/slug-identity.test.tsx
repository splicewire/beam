import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeAll, expect, it, vi } from "vitest";
import {
  ExtensionDetailSheet,
  ExtensionsCatalog,
  ExtensionsProvider,
  type ExtensionsClient,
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

// The public PHP projection carries no storage integer ID.
const listing = {
  publicId: "01CATALOGPUBLICIDENTITY",
  slug: "waveform",
  sellerSlug: "acme",
  name: "Slug-only waveform",
  kind: "beam_extension",
  trustTier: "Official",
  requiresSplicewire: false,
  isPlatformTier: false,
  isInstalled: false,
  isFree: true,
  isEntitled: true,
  priceLabel: null,
  categories: [],
  sellerName: "Acme",
  installCount: 0,
  description: "A catalog row with public identity only.",
  changelog: [],
  createdAt: "2026-12-02T00:00:00Z",
  marketName: null,
  syncedAt: null,
  installMediated: false,
};
const identity = { sellerSlug: listing.sellerSlug, slug: listing.slug };
function client() {
  return {
    getCatalog: vi.fn(async () => ({ listings: [listing] })),
    getListing: vi.fn(async () => listing),
    getConnectionStatus: vi.fn(async () => ({
      connected: true,
      markets: [],
      pairingGuidance: {
        connectCommand: "connect",
        manualTokenEnvVar: "TOKEN",
        manualFallbackHint: "Token",
      },
    })),
    getInstalled: vi.fn(async () => []),
    install: vi.fn(async () => ({
      status: "awaiting_ops_review",
      requestId: "request-id",
      action: "install",
    })),
    purchase: vi.fn(async () => {
      throw new Error("not used");
    }),
    update: vi.fn(async () => {
      throw new Error("not used");
    }),
    remove: vi.fn(async () => undefined),
  } satisfies ExtensionsClient;
}
function mount(c: ExtensionsClient, children: ReactNode) {
  return render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      <ExtensionsProvider services={{ client: c }}>
        {children}
      </ExtensionsProvider>
    </QueryClientProvider>
  );
}
it("selects a catalog row by seller and listing slugs without an integer ID", async () => {
  const select = vi.fn();
  mount(client(), <ExtensionsCatalog onSelect={select} />);
  fireEvent.click(await screen.findByTestId("extension-card"));
  expect(select).toHaveBeenCalledWith(identity);
});
it("loads detail by both slugs and installs by the listing slug", async () => {
  const c = client();
  mount(c, <ExtensionDetailSheet listing={identity} onOpenChange={() => {}} />);
  await waitFor(() => expect(c.getListing).toHaveBeenCalledWith(identity));
  fireEvent.click(await screen.findByRole("button", { name: "Install" }));
  await waitFor(() => expect(c.install).toHaveBeenCalledWith("waveform"));
});
