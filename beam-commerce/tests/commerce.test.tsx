import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
// Import through the package barrel — the same entry a host consumes. If any coupling had been
// smuggled in (a `@/…` path, axios, react-router), resolving `../src/index` here would blow up first.
import {
    AutoReloadConfigCard,
    BillingSurface,
    CommerceBillingPanel,
    CommerceProvider,
    CreditsSurface,
    SubscriptionSurface,
} from '../src/index';
import { componentLabel, ledgerReasonLabel } from '../src/format';
import {
    ACTIVE_CONFIG,
    MockAutoReloadProvider,
    NEEDS_CARD_CONFIG,
    OFF_CONFIG,
    OVER_POLICY_CONFIG,
    SCA_CONFIG,
    SUSPENDED_CONFIG,
    TO_TARGET_CONFIG,
} from '../src/story-harness';
import type {
    Bill,
    BillPreview,
    BudgetVerdict,
    CommerceClient,
    CreditReloadResult,
    EntitlementRecord,
    SubscriptionView,
    UsageSummary,
    WalletBalance,
} from '../src/index';

// Radix (Sheet/Dialog) reaches for a few browser APIs jsdom doesn't ship. Polyfill them so the mount
// is a faithful component tree, not a stubbed shell.
beforeAll(() => {
    globalThis.ResizeObserver ??= class {
        observe() {}
        unobserve() {}
        disconnect() {}
    };
    Element.prototype.hasPointerCapture ??= () => false;
    Element.prototype.scrollIntoView ??= () => {};
});

// ── Pure generated-DTO fixtures — the render can't drift from the real projected shape. ──
const WALLET: WalletBalance = {
    creditedUsd: 200,
    debitedUsd: 45.5,
    balanceUsd: 154.5,
    unit: 'usd',
    ledger: [
        {
            id: 'e1',
            at: '2026-08-01T12:00:00Z',
            type: 'credit',
            amountUsd: 100,
            runningUsd: 154.5,
            reason: 'Top-up',
            purchaseRef: 'cs_test_123',
        },
        {
            id: 'e2',
            at: '2026-08-02T12:00:00Z',
            type: 'debit',
            amountUsd: 5.5,
            runningUsd: 149,
            reason: 'Generation',
            purchaseRef: null,
        },
    ],
};

const BUDGET: BudgetVerdict = {
    allowed: true,
    uncapped: false,
    warning: false,
    spentUsd: 40,
    capUsd: 200,
    remainingUsd: 160,
    fractionUsed: 0.2,
    offer: null,
    bindingSourceId: 'plan-1',
    stopKind: null,
    autoReloadPending: false,
};

const USAGE: UsageSummary = {
    month: '2026-08',
    totalCostUsd: 12.34,
    totalTokens: 45678,
    models: [
        { model: 'gpt-4o', promptTokens: 100, completionTokens: 200, totalTokens: 300, costUsd: 1.23 },
    ],
    autoReloadSpendUsd: 0,
    autoReloadReloadCount: 0,
};

const BILLS: Bill[] = [
    {
        id: 'b1',
        tenantId: 't1',
        billingPeriod: '2026-07',
        status: 'finalized',
        lineItems: [
            { componentType: 'generation', description: 'Song renders', amountUsd: 30, metadata: {} },
        ],
        totalUsd: 30,
        finalizedAt: '2026-08-01T00:00:00Z',
        stripeInvoiceId: 'in_1',
    },
];

const BILL_PREVIEW: BillPreview = {
    lineItems: [{ componentType: 'generation', description: 'Song renders', amountUsd: 12, metadata: {} }],
    totalUsd: 12,
    hasActivePlan: true,
};

const SUBSCRIPTION: SubscriptionView = {
    subscription: {
        id: 's1',
        tenantId: 't1',
        planId: 'p1',
        planSlug: 'songwriter',
        subscribableType: null,
        subscribableId: null,
        // Was `undefined`, with a comment blaming a missing `#[TypeScript]` on
        // `Rushing\Commerce\Enums\Cadence`. That diagnosis was wrong and the attribute was never the
        // mechanism (particle-resource-contract-regen 02): the flagship's transformer simply did not
        // SCAN `rushing/laravel-commerce`, and the stock `EnumTransformer` claims any backed enum in a
        // scanned directory, attribute or not. One scan directory at the host emits the real union.
        cadence: 'recurring',
        commitmentMonths: null,
        overrides: {},
        entitlements: {},
        budgetLimitUsd: 200,
        startedAt: '2026-01-01T00:00:00Z',
        endedAt: null,
        active: true,
        pausedAt: null,
        pausedUntil: null,
        plan: {
            id: 'p1',
            slug: 'songwriter',
            name: 'Songwriter',
            description: 'The pro plan',
            components: [],
            entitlements: {},
        },
        earliestBillablePeriod: '2026-01',
        latestBillablePeriod: '2026-08',
    },
    portalAvailable: true,
    stripePriceId: 'price_1',
    capabilityLabels: { 'generate.song': 'Generate songs' },
    lifecycle: 'active',
};

const ENTITLEMENTS: EntitlementRecord[] = [
    { capability: 'generate.song', enabled: true, source: 'plan' },
    { capability: 'export.stems', enabled: false, source: 'default' },
];

function fakeClient(overrides: Partial<CommerceClient> = {}): CommerceClient {
    return {
        getWallet: vi.fn(async () => WALLET),
        startTopupCheckout: vi.fn(async () => ({ clientSecret: 'cs_test' })),
        getBudget: vi.fn(async () => BUDGET),
        getUsageSummary: vi.fn(async () => USAGE),
        getBills: vi.fn(async () => BILLS),
        getBillPreview: vi.fn(async () => BILL_PREVIEW),
        getSubscription: vi.fn(async () => SUBSCRIPTION),
        getEntitlements: vi.fn(async () => ENTITLEMENTS),
        startSubscriptionCheckout: vi.fn(async () => ({ url: 'https://stripe.test/checkout' })),
        getSubscriptionPortal: vi.fn(async () => ({ url: 'https://stripe.test/portal' })),
        ...overrides,
    };
}

function mount(node: ReactNode, client: CommerceClient, services = {}) {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
    });
    return render(
        <QueryClientProvider client={queryClient}>
            <CommerceProvider services={{ client, ...services }}>{node}</CommerceProvider>
        </QueryClientProvider>,
    );
}

describe('CreditsSurface — isolation mount (no Laravel)', () => {
    it('uses a section heading when embedded in a composed billing page', async () => {
        mount(<CreditsSurface embedded />, fakeClient());

        expect(await screen.findByRole('heading', { level: 2, name: 'Credits' })).toBeTruthy();
        expect(screen.queryByRole('heading', { level: 1, name: 'Credits' })).toBeNull();
    });

    it('renders the wallet balance + ledger off the injected client (contract kind 1)', async () => {
        const client = fakeClient();
        mount(<CreditsSurface />, client);

        expect(await screen.findByText('Prepaid balance')).toBeTruthy();
        // $154.50 appears twice — the headline + the "= Balance" derivation row.
        expect((await screen.findAllByText('$154.50')).length).toBeGreaterThan(0);
        expect(await screen.findByText('Credit ledger')).toBeTruthy();
        expect(client.getWallet).toHaveBeenCalled();
    });

    it('lets a long ledger Reason wrap instead of widening the table past the page', async () => {
        // `truncate` is nowrap, and the DataTable is auto-layout, so a long Reason grew its column to the full
        // text and pushed Amount/Balance off-screen at narrow width (G3-COMMERCE-BILLING, overnight-polish 03).
        mount(<CreditsSurface />, fakeClient());

        const reason = await screen.findByText('Generation');
        expect(reason.className).not.toContain('truncate');
        // overflow-wrap:anywhere (not break-words) also lowers the table's min-content, so a long unbroken token
        // (an id, a URL, the mono purchaseRef) cannot widen the column either (review-r1 on 5aaa2f2).
        expect(reason.className).toContain('[overflow-wrap:anywhere]');
        const auditRef = screen.getByText(/cs_test_123/);
        expect(auditRef.getAttribute('data-ledger-audit-ref')).not.toBeNull();
        expect(auditRef.className).toContain('[overflow-wrap:anywhere]');
        expect(screen.getByText('$149.00').className).toContain('whitespace-nowrap');
    });

    it('routes the top-up through the injected startTopupCheckout', async () => {
        const client = fakeClient();
        mount(<CreditsSurface />, client);

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        await waitFor(() => expect(client.startTopupCheckout).toHaveBeenCalledWith(100));
    });

    it('shows why a principal without billing.manage cannot top up, while still showing the wallet', async () => {
        mount(<CreditsSurface />, fakeClient(), { can: (permission: string) => permission !== 'billing.manage' });

        expect(await screen.findByText('Credits')).toBeTruthy();
        const button = screen.getByRole('button', { name: /add credits/i });
        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('aria-describedby')).toBe('credits-manage-refusal');
        expect(screen.getByText(/your role can.t manage billing/i)).toBeTruthy();
    });

    it('follows a redirect action to the hosted leg instead of waiting on a client secret (BUY-02)', async () => {
        // The fake rail (and a redirect-mode provider checkout) answers with a URL, not a client secret: the browser must
        // walk there for the leg to settle. An embedded answer keeps today's pending window.
        const assign = vi.fn();
        const original = window.location;
        Object.defineProperty(window, 'location', { configurable: true, value: { ...original, assign } });
        const client = fakeClient({
            startTopupCheckout: vi.fn(async () => ({
                clientSecret: null,
                action: { kind: 'redirect' as const, url: 'http://app.test/commerce/fake/confirm/pay_1', clientSecret: null },
            })),
        });
        try {
            mount(<CreditsSurface />, client);

            fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
            fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

            await waitFor(() => expect(assign).toHaveBeenCalledWith('http://app.test/commerce/fake/confirm/pay_1'));
        } finally {
            Object.defineProperty(window, 'location', { configurable: true, value: original });
        }
    });
});

// ── The DIRECT-RAIL reload (ux-demo-convergence G3) ─────────────────────────
//
// A host that collects on a configured money-in rail declares `reloadCredits`, and the surface takes
// the synchronous path: captured / declined + retry, settled by the time the response returns. A
// host that omits it keeps the hosted Stripe Checkout path above, unchanged — which is what the two
// `startTopupCheckout` tests already assert.

const EMPTY_WALLET: WalletBalance = {
    creditedUsd: 0,
    debitedUsd: 0,
    balanceUsd: 0,
    unit: 'usd',
    ledger: [],
};

const FUNDED_WALLET: WalletBalance = {
    creditedUsd: 100,
    debitedUsd: 0,
    balanceUsd: 100,
    unit: 'usd',
    ledger: [
        {
            id: 'c1',
            at: '2026-09-12T12:00:00Z',
            type: 'credit',
            amountUsd: 100,
            runningUsd: 100,
            reason: 'topup:fake_abc',
            purchaseRef: null,
        },
    ],
};

const CAPTURED: CreditReloadResult = {
    paymentStatus: 'succeeded',
    captured: true,
    amountUsd: 100,
    driver: 'fake',
    declineCode: null,
    providerRef: 'fake_abc',
    wallet: FUNDED_WALLET,
};

/** The fake rail's magic decline amount ($666.02) — `commerce.fake.decline_minor_units`. */
const DECLINED: CreditReloadResult = {
    paymentStatus: 'failed',
    captured: false,
    amountUsd: 666.02,
    driver: 'fake',
    declineCode: 'card_declined',
    providerRef: 'fake_def',
    wallet: EMPTY_WALLET,
};

describe('CreditsSurface — the direct-rail reload', () => {
    it('renders the empty wallet with a next step rather than a blank table', async () => {
        mount(<CreditsSurface />, fakeClient({ getWallet: vi.fn(async () => EMPTY_WALLET) }));

        expect(await screen.findByText('Prepaid balance')).toBeTruthy();
        expect(await screen.findByText(/No credit activity yet/i)).toBeTruthy();
    });

    it('shows a loading state while the wallet is in flight', async () => {
        mount(
            <CreditsSurface />,
            fakeClient({ getWallet: vi.fn(() => new Promise<WalletBalance>(() => {})) }),
        );

        expect(await screen.findByText('Loading wallet…')).toBeTruthy();
    });

    it('reports a wallet read failure instead of rendering a zero balance', async () => {
        mount(
            <CreditsSurface />,
            fakeClient({
                getWallet: vi.fn(async () => {
                    throw new Error('Wallet is unavailable.');
                }),
            }),
        );

        expect(await screen.findByText('Could not load your wallet.')).toBeTruthy();
        expect(screen.queryByText('Wallet is unavailable.')).toBeNull();
    });

    it('captures a reload through the injected rail and shows the funded balance', async () => {
        const client = fakeClient({
            getWallet: vi.fn(async () => EMPTY_WALLET),
            reloadCredits: vi.fn(async () => CAPTURED),
        });
        mount(<CreditsSurface />, client);

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        await waitFor(() => expect(client.reloadCredits).toHaveBeenCalledWith(100));

        expect(await screen.findByText('Credits added.')).toBeTruthy();
        expect(await screen.findByText(/captured on the/i)).toBeTruthy();
        // The wallet query was SEEDED from the result — the headline reads the new balance with no
        // second round trip, and getWallet was called exactly once (the initial read).
        expect(client.getWallet).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(screen.getAllByText('$100.00').length).toBeGreaterThan(0));
    });

    it('shows a decline with its code, the unchanged balance, and a retry path', async () => {
        const client = fakeClient({
            getWallet: vi.fn(async () => EMPTY_WALLET),
            reloadCredits: vi.fn(async () => DECLINED),
        });
        mount(<CreditsSurface />, client);

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        const alert = await screen.findByRole('alert');
        expect(alert.textContent).toContain('Declined');
        expect(alert.textContent).toContain('card_declined');
        expect(alert.textContent).toContain('Your balance is unchanged');
        expect(await screen.findByRole('button', { name: /try again/i })).toBeTruthy();
        // A decline is NOT an error — the mutation resolved, so nothing renders the transport-failure
        // copy, and the balance is still the pre-attempt one.
        expect(screen.queryByText(/Could not reach the payment rail/i)).toBeNull();
    });

    it('retries after a decline and captures on the second attempt', async () => {
        const reloadCredits = vi
            .fn<(amountUsd: number) => Promise<CreditReloadResult>>()
            .mockResolvedValueOnce(DECLINED)
            .mockResolvedValueOnce(CAPTURED);

        mount(<CreditsSurface />, fakeClient({ getWallet: vi.fn(async () => EMPTY_WALLET), reloadCredits }));

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        fireEvent.click(await screen.findByRole('button', { name: /try again/i }));

        // Retry returns to the amount step, not to a dead end.
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        expect(await screen.findByText('Credits added.')).toBeTruthy();
        expect(reloadCredits).toHaveBeenCalledTimes(2);
    });

    it('reports a transport failure separately from a decline', async () => {
        mount(
            <CreditsSurface />,
            fakeClient({
                getWallet: vi.fn(async () => EMPTY_WALLET),
                reloadCredits: vi.fn(async () => {
                    throw new Error('Network unreachable.');
                }),
            }),
        );

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        expect(await screen.findByText('Could not reach the payment rail.')).toBeTruthy();
        expect(screen.queryByText('Network unreachable.')).toBeNull();
        expect(screen.queryByRole('alert')).toBeNull();
    });

    it('keeps the hosted-checkout path for a host that declares no direct rail', async () => {
        const client = fakeClient();
        expect(client.reloadCredits).toBeUndefined();

        mount(<CreditsSurface />, client);

        fireEvent.click(await screen.findByRole('button', { name: /add credits/i }));
        fireEvent.click(await screen.findByRole('button', { name: /pay & add credits/i }));

        await waitFor(() => expect(client.startTopupCheckout).toHaveBeenCalledWith(100));
        expect(await screen.findByText(/crediting your wallet/i)).toBeTruthy();
    });
});

describe('BillingSurface — isolation mount', () => {
    it("keeps a server failure behind the billing surface's safe public copy", async () => {
        mount(
            <BillingSurface />,
            fakeClient({
                getBills: vi.fn(async () => {
                    throw { response: { status: 500, data: { message: 'SQLSTATE credentials leaked' } } };
                }),
            }),
            { can: (permission: string) => permission === 'billing.view' },
        );

        expect(await screen.findByText('Could not load bills.')).toBeTruthy();
        expect(screen.queryByText('SQLSTATE credentials leaked')).toBeNull();
    });

    it('presents declared and unknown bill statuses with human labels plus exact keys', async () => {
        const bills = [BILLS[0], { ...BILLS[0], id: 'b2', status: 'awaiting_review' }] as Bill[];

        mount(<BillingSurface />, fakeClient({ getBills: vi.fn(async () => bills) }), {
            can: (permission: string) => permission === 'billing.view',
        });

        expect(await screen.findByText('Unknown bill status')).toBeTruthy();
        expect(screen.getAllByText('Finalized').length).toBeGreaterThan(0);
        expect(screen.getByText('finalized')).toBeTruthy();
        expect(screen.getByText('awaiting_review')).toBeTruthy();
    });

    it('names its embedded section without introducing another page heading', async () => {
        mount(<BillingSurface embedded />, fakeClient());

        expect(
            await screen.findByRole('heading', { level: 2, name: 'Budget, usage and bills' }),
        ).toBeTruthy();
        expect(screen.queryByRole('heading', { level: 1, name: 'Billing' })).toBeNull();
    });

    it('renders the budget meter off a pure fixture', async () => {
        const client = fakeClient();
        mount(<BillingSurface />, client);

        expect(await screen.findByText('Spending cap')).toBeTruthy();
        expect(await screen.findByText('$40.00 of $200.00 used')).toBeTruthy();
    });

    it('progressively discloses sections through the injected can() gate (contract kind 3)', async () => {
        const client = fakeClient();
        // can() denies both — only the always-on budget meter renders; no usage/bills.
        mount(<BillingSurface />, client, { can: () => false });

        await screen.findByText('Spending cap');
        expect(screen.queryByText('Usage summary')).toBeNull();
        expect(screen.queryByText('Bills')).toBeNull();
        expect(client.getUsageSummary).not.toHaveBeenCalled();
    });

    it('renders usage + bills when can() grants the permissions', async () => {
        const client = fakeClient();
        // The SERVER's permission names, verbatim (PermissionsSeeder grants Admin `usage.view` +
        // `billing.view`). This test previously granted `view-usage`/`view-billing` — the same wrong
        // pair the component asked for — so it stayed green while the sections never rendered in
        // production. Granting the real names is what couples this assertion to the server.
        mount(<BillingSurface />, client, { can: (p: string) => p === 'usage.view' || p === 'billing.view' });

        expect(await screen.findByText('Usage summary')).toBeTruthy();
        expect(await screen.findByText('Next bill (estimate)')).toBeTruthy();
        expect(await screen.findByText('Bills')).toBeTruthy();
        expect(screen.getByText('Estimate covers OpenAI usage only')).toBeTruthy();
        expect(screen.getByText('Current usage estimate')).toBeTruthy();
        expect(screen.getByText(/not yet finalized/i)).toBeTruthy();
        expect(screen.getByText(/nothing is charged yet/i)).toBeTruthy();
        expect(screen.queryByText('OpenAI-only pricing — estimates')).toBeNull();
        expect(screen.queryByText('live recompute')).toBeNull();
    });

    it('renders a no-active-plan empty preview with a choose-plan CTA instead of an error', async () => {
        const client = fakeClient({
            getBillPreview: vi.fn(async () => ({
                lineItems: [],
                totalUsd: 0,
                hasActivePlan: false,
            })),
        });

        mount(<BillingSurface subscribeHref="#subscription" />, client, { can: () => true });

        expect(await screen.findByText('No active plan')).toBeTruthy();
        const choosePlan = screen.getByRole('link', { name: 'Choose a plan' });
        expect(choosePlan.getAttribute('href')).toBe('#subscription');
        expect(screen.queryByText(/could not load the bill preview/i)).toBeNull();
    });

    it('without a subscribe target (standalone, or no custody): the no-active-plan empty preview has no dead choose-plan link', async () => {
        const client = fakeClient({
            getBillPreview: vi.fn(async () => ({
                lineItems: [],
                totalUsd: 0,
                hasActivePlan: false,
            })),
        });

        mount(<BillingSurface />, client, { can: () => true });

        expect(await screen.findByText('No active plan')).toBeTruthy();
        // review-r1 (MODERATE): a host with no subscription section to reach gets no dead 'Choose a plan' link.
        expect(screen.queryByRole('link', { name: 'Choose a plan' })).toBeNull();
        expect(document.querySelector('a[href="#subscription"]')).toBeNull();
        expect(screen.queryByText(/could not load the bill preview/i)).toBeNull();
    });

    // review-r1 (HIGH): the CTA must reach a REAL destination, not just carry an href. Through the real panel, the
    // 'Choose a plan' link resolves to the rendered subscription section; with no custody there is no section and no link.
    const noActivePlan = () =>
        fakeClient({ getBillPreview: vi.fn(async () => ({ lineItems: [], totalUsd: 0, hasActivePlan: false })) });

    it('in the composed panel, Choose a plan resolves to the rendered subscription section', async () => {
        const { container } = mount(<CommerceBillingPanel custody="hosted" />, noActivePlan(), { can: () => true });

        const link = await screen.findByRole('link', { name: 'Choose a plan' });
        const target = container.querySelector(link.getAttribute('href') ?? '');
        expect(target).not.toBeNull();
        expect(target?.getAttribute('data-commerce-panel')).toBe('subscription');
    });

    it('in the composed panel with no custody, the no-active-plan preview offers no link', async () => {
        const { container } = mount(<CommerceBillingPanel custody="none" />, noActivePlan(), { can: () => true });

        expect(await screen.findByText('No active plan')).toBeTruthy();
        expect(screen.queryByRole('link', { name: 'Choose a plan' })).toBeNull();
        expect(container.querySelector('#subscription')).toBeNull();
    });

    // orch-lead L1: a real ACTIVE subscriber (hasActivePlan: true, the current server shape) still gets the estimate.
    it('renders an active subscriber\'s next-bill estimate, never the empty state', async () => {
        const client = fakeClient({ getBillPreview: vi.fn(async () => ({ ...BILL_PREVIEW, hasActivePlan: true })) });
        mount(<BillingSurface subscribeHref="#subscription" />, client, { can: () => true });

        expect(await screen.findByText('Song renders')).toBeTruthy();
        expect(screen.queryByText('No active plan')).toBeNull();
        expect(screen.queryByRole('link', { name: 'Choose a plan' })).toBeNull();
    });

    it('treats a preview without hasActivePlan (an older adapter) as a plan in force, not the empty state', async () => {
        const { lineItems, totalUsd } = BILL_PREVIEW;
        mount(<BillingSurface subscribeHref="#subscription" />, fakeClient({ getBillPreview: vi.fn(async () => ({ lineItems, totalUsd })) }), {
            can: () => true,
        });

        expect(await screen.findByText('Song renders')).toBeTruthy();
        expect(screen.queryByText('No active plan')).toBeNull();
    });

    it('wraps the usage heading and month control at narrow widths', async () => {
        mount(<BillingSurface />, fakeClient());

        const month = await screen.findByLabelText('Usage month');
        expect(month.className).toContain('w-full');
        expect(month.className).toContain('sm:w-auto');
        expect(month.closest('[data-usage-header]')?.className).toContain('flex-col');
        expect(month.closest('[data-usage-header]')?.className).toContain('sm:flex-row');
    });

    it('renders a funded prepaid wallet as lifetime credit, not a per-period cap', async () => {
        const walletBudget: BudgetVerdict = {
            ...BUDGET,
            capUsd: 10,
            remainingUsd: 10,
            spentUsd: 0,
            fractionUsed: 0,
            bindingSourceId: 'prepaid_wallet',
        };
        mount(<BillingSurface />, fakeClient({ getBudget: vi.fn(async () => walletBudget) }));

        expect(await screen.findByText('Prepaid wallet')).toBeTruthy();
        expect(screen.getByText(/lifetime prepaid/i)).toBeTruthy();
        expect(screen.queryByText(/\$0\.00 of \$10\.00 used/i)).toBeNull();
    });
});

describe('SubscriptionSurface — isolation mount', () => {
    it('keeps every entitlement value labelled in a narrow single-column roster and restores desktop columns', async () => {
        const view = mount(<SubscriptionSurface />, fakeClient());

        await screen.findByText('Resolved entitlements');
        const capability = screen.getAllByText('Capability').find((node) => node.className.includes('sm:hidden'));
        const state = screen.getAllByText('State').find((node) => node.className.includes('sm:hidden'));
        const source = screen.getAllByText('Source').find((node) => node.className.includes('sm:hidden'));
        expect(capability).toBeDefined();
        expect(state).toBeDefined();
        expect(source).toBeDefined();
        const roster = capability?.closest('[data-entitlement-row]')?.parentElement;
        expect(roster?.className).not.toContain('min-w-[520px]');
        expect(view.container.querySelector('[data-entitlement-header]')?.className).toContain('hidden');
        expect(view.container.querySelector('[data-entitlement-header]')?.className).toContain('sm:grid');
    });

    it('preserves declared public validation copy from the subscription endpoint', async () => {
        mount(
            <SubscriptionSurface />,
            fakeClient({
                getSubscription: vi.fn(async () => {
                    throw { response: { status: 422, data: { message: 'Choose a workspace first.' } } };
                }),
            }),
        );

        expect(await screen.findByText('Choose a workspace first.')).toBeTruthy();
    });

    it('presents declared and unknown entitlement sources with human labels plus exact keys', async () => {
        const entitlements = [
            ...ENTITLEMENTS,
            { capability: 'review.queue', enabled: true, source: 'delegated' },
        ] as EntitlementRecord[];
        mount(<SubscriptionSurface />, fakeClient({ getEntitlements: vi.fn(async () => entitlements) }));

        expect((await screen.findAllByText('Plan')).length).toBeGreaterThan(0);
        expect(screen.getAllByText('plan').length).toBeGreaterThan(0);
        expect(screen.getByText('Unknown entitlement source')).toBeTruthy();
         expect(screen.getByText('delegated')).toBeTruthy();
     });

    it('uses a section heading when embedded in a composed billing page', async () => {
        mount(<SubscriptionSurface embedded />, fakeClient());

        expect(await screen.findByRole('heading', { level: 2, name: 'Subscription' })).toBeTruthy();
        expect(screen.queryByRole('heading', { level: 1, name: 'Subscription' })).toBeNull();
    });

    it('renders the resolved plan header + entitlement grid off injected reads', async () => {
        const client = fakeClient();
        mount(<SubscriptionSurface />, client);

        expect(await screen.findByText('Songwriter')).toBeTruthy();
        expect(await screen.findByText('Resolved entitlements')).toBeTruthy();
        expect(await screen.findByText('Generate songs')).toBeTruthy();
    });

    it('routes Manage subscription through the injected portal + navigate slot (kind 3)', async () => {
        const client = fakeClient();
        const navigate = vi.fn();
        mount(<SubscriptionSurface />, client, { navigate });

        fireEvent.click(await screen.findByRole('button', { name: /manage subscription/i }));

        await waitFor(() => expect(client.getSubscriptionPortal).toHaveBeenCalled());
        await waitFor(() => expect(navigate).toHaveBeenCalledWith('https://stripe.test/portal'));
    });

    it('shows why a principal without billing.manage cannot open the portal', async () => {
        mount(<SubscriptionSurface />, fakeClient(), { can: (permission: string) => permission !== 'billing.manage' });

        expect(await screen.findByText('Songwriter')).toBeTruthy();
        const button = screen.getByRole('button', { name: /manage subscription/i });
        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('aria-describedby')).toBe('subscription-manage-refusal');
        expect(screen.getByText(/your role can.t manage billing/i)).toBeTruthy();
    });

    it('shows why a principal without plans.checkout cannot choose a plan', async () => {
        const client = fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ funding: 'none', awaitingPayment: true })) });
        mount(<SubscriptionSurface />, client, { can: (permission: string) => permission !== 'plans.checkout' });

        expect((await screen.findAllByText('Awaiting payment')).length).toBeGreaterThan(0);
        const button = screen.getByRole('button', { name: /subscribe/i });
        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('aria-describedby')).toBe('subscription-checkout-refusal');
        expect(screen.getByText(/your role can.t choose a plan/i)).toBeTruthy();
    });

    it('surfaces the cancelled checkout signal the host passes down (router-blind)', async () => {
        const client = fakeClient();
        mount(<SubscriptionSurface checkoutSignal="cancelled" />, client);

        expect(await screen.findByText(/Checkout was cancelled/i)).toBeTruthy();
    });
});

// ── SubscriptionSurface — funding (purchase-walkthrough BUY-03, M14) ────────────
//
// The surface states how the subscription is funded and never infers "Free tier" from a missing price id. A paid plan
// that is unfunded (I1) reads "Awaiting payment" with a pay action when checkout is offerable.
function subscriptionWith(funding: Record<string, unknown>, stripePriceId: string | null = 'price_1', portalAvailable = false) {
    return { ...SUBSCRIPTION, portalAvailable, stripePriceId, subscription: { ...SUBSCRIPTION.subscription!, ...funding } } as typeof SUBSCRIPTION;
}

describe('SubscriptionSurface — funding', () => {
    it('reads an unfunded paid plan as Awaiting payment, with the pay action, and never as Free tier', async () => {
        // BUY-04 (BQ-2): the pay action is a card setup for the plan, offered whenever the plan awaits payment. It needs no
        // Stripe price id (none is seeded) and comes first even when the org already has a Stripe customer.
        const client = fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ funding: 'none', awaitingPayment: true }, null, true)) });
        mount(<SubscriptionSurface />, client);

        expect((await screen.findAllByText('Awaiting payment')).length).toBeGreaterThan(0);
        expect(screen.queryByText(/Free tier/i)).toBeNull();
        expect(screen.queryByText(/^Active$/)).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: /subscribe/i }));
        await waitFor(() => expect(client.startSubscriptionCheckout).toHaveBeenCalled());
    });

    it('offers no pay action for a funded plan, price id or not', async () => {
        mount(<SubscriptionSurface />, fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ funding: 'card', awaitingPayment: false })) }));

        expect(await screen.findByText(/Card/)).toBeTruthy();
        expect(screen.queryByRole('button', { name: /subscribe/i })).toBeNull();
    });

    it('states card, invoice and comp funding', async () => {
        const cases: Array<[Record<string, unknown>, RegExp]> = [
            [{ funding: 'card' }, /Card/],
            [{ funding: 'invoice' }, /Invoiced/],
            [{ funding: 'comp', comp: { actor: 'operator-1', reason: 'Design partner', expiresAt: null } }, /Comped: Design partner/],
        ];
        for (const [funding, text] of cases) {
            const view = mount(<SubscriptionSurface />, fakeClient({ getSubscription: vi.fn(async () => subscriptionWith(funding)) }));
            expect(await screen.findByText(text)).toBeTruthy();
            view.unmount();
        }
    });

    it('never says Free tier for a plan with no price, nor the free/internal banner', async () => {
        mount(<SubscriptionSurface />, fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ funding: null }, null)) }));

        expect(await screen.findByText('Songwriter')).toBeTruthy();
        expect(screen.queryByText(/Free tier/i)).toBeNull();
        expect(screen.queryByText(/free\/internal plan/i)).toBeNull();
    });
});

// ── AutoReloadConfigCard — plain end-user copy (launch ticket 05 ruling 4) ────
//
// The visual-baseline review flagged developer jargon on this end-user surface: the
// `effective = clamp(config, policy)` formula chip, the "double-fire guard" cooldown term, and the
// mono/uppercase "SAVED CARD" token. The card must read in plain words for the tenant.
describe('AutoReloadConfigCard — plain end-user copy', () => {
    function mountCard(config = ACTIVE_CONFIG) {
        return render(
            <MockAutoReloadProvider config={{ config }}>
                <AutoReloadConfigCard config={config} />
            </MockAutoReloadProvider>,
        );
    }

    it('keeps the clamp formula and the double-fire term off the surface', async () => {
        mountCard();
        await screen.findByText('Automatic reload');
        expect(screen.queryByText(/clamp\(config, policy\)/i)).toBeNull();
        expect(screen.queryByText(/double-fire guard/i)).toBeNull();
    });

    it('explains the saved-card charge in plain words', async () => {
        mountCard();
        expect(
            await screen.findByText(
                /we charge your saved card automatically when your balance drops below the amount you set below/i,
            ),
        ).toBeTruthy();
    });

    it('states the cooldown minimum in plain words', async () => {
        mountCard();
        expect(await screen.findByText(/at least .* between top-ups/i)).toBeTruthy();
    });

    // Ruling 4 (launch ticket 05, finished on the primary): no payments jargon anywhere on the card, in any state.
    it.each([
        ['active', ACTIVE_CONFIG],
        ['suspended', SUSPENDED_CONFIG],
        ['needs authentication', SCA_CONFIG],
        ['needs a card', NEEDS_CARD_CONFIG],
        ['off', OFF_CONFIG],
        ['top up to target', TO_TARGET_CONFIG],
        ['over policy', OVER_POLICY_CONFIG],
    ])('says nothing about off-session, the balance floor or SetupIntent when %s', async (_state, config) => {
        const { container } = mountCard(config);
        await screen.findByText('Automatic reload');
        expect(container.textContent).not.toMatch(/off-session|balance floor|setupintent/i);
        expect(screen.queryByText('SAVED CARD')).toBeNull();
    });

    it('asks for a card confirmation in the same words its banner uses (review-r1 on 729ebc9)', async () => {
        const { container } = mountCard(SCA_CONFIG);
        expect(await screen.findByRole('button', { name: 'Confirm card' })).toBeTruthy();
        expect(container.textContent).not.toMatch(/re-?authori[sz]e/i);
    });

    it('describes the automatic reload switch in the ruling\'s words, once', async () => {
        mountCard();
        await screen.findByText('Automatic reload');
        expect(
            screen.getAllByText(/we charge your saved card automatically when your balance drops below the amount you set below/i),
        ).toHaveLength(1);
    });

    it('labels the saved-card chip plainly, not as a mono uppercase token', async () => {
        mountCard();
        const chip = await screen.findByText('Saved card');
        expect(chip.className).not.toContain('uppercase');
        expect(chip.className).not.toContain('font-mono');
    });
});

// app-walkthrough APP-06 (APP-10): the badge renders only from the declared `lifecycle` on the wire, and absence is
// one of its values. A tenant with no plan subscription reads "No plan", never a fallback "Active".
describe('SubscriptionSurface — lifecycle is declared', () => {
    it('reads a missing subscription as No plan, with no Active badge', async () => {
        const client = fakeClient({
            getSubscription: vi.fn(async () => ({ ...SUBSCRIPTION, subscription: null, stripePriceId: null, lifecycle: 'none' as const })),
        });
        mount(<SubscriptionSurface />, client);

        expect((await screen.findAllByText('No plan')).length).toBeGreaterThan(0);
        expect(screen.queryByText(/^Active/)).toBeNull();
    });

    it('renders the lifecycle the wire declares, not one derived from the row', async () => {
        const client = fakeClient({ getSubscription: vi.fn(async () => ({ ...SUBSCRIPTION, lifecycle: 'lapsed' as const })) });
        mount(<SubscriptionSurface />, client);

        expect(await screen.findByText('Lapsed')).toBeTruthy();
    });
});

// ── X shot review follow-ups (integrator 8196619a, ticket 00 879dddd8) ─────────
//
// (c) The surfaces showed developer labels: the `SubscriptionData` / `EntitlementData[]` type names, the raw billing
// registry key of a bill line (`SubscriptionFee`), and the engine's raw ledger reason (`topup:fake_cs_…`).
describe('X follow-up (c): human labels, no developer type names', () => {
    it('shows no Data type name on the plan header or the entitlement grid', async () => {
        mount(<SubscriptionSurface />, fakeClient());

        expect(await screen.findByText('Resolved entitlements')).toBeTruthy();
        expect(screen.queryByText('SubscriptionData')).toBeNull();
        expect(screen.queryByText('EntitlementData[]')).toBeNull();
    });

    it('names a bill line by its component, not the registry key', async () => {
        const preview: BillPreview = {
            lineItems: [{ componentType: 'SubscriptionFee', description: 'Professional plan', amountUsd: 299, metadata: {} }],
            totalUsd: 299,
        };
        mount(<BillingSurface />, fakeClient({ getBillPreview: vi.fn(async () => preview) }), {
            can: (p: string) => p === 'usage.view' || p === 'billing.view',
        });

        expect(await screen.findByText('Professional plan')).toBeTruthy();
        expect(screen.getByText('Subscription', { selector: 'div' })).toBeTruthy();
        expect(screen.queryByText('SubscriptionFee')).toBeNull();
    });

    it('reads an engine top-up as a credit added event with the raw reason demoted to audit detail', async () => {
        mount(<CreditsSurface />, fakeClient({ getWallet: vi.fn(async () => FUNDED_WALLET) }));

        expect(await screen.findByText('Credit added')).toBeTruthy();
        expect(screen.getByText('topup:fake_abc').getAttribute('data-ledger-audit-ref')).not.toBeNull();
    });

    it('labels known components and humanizes an unknown one; leaves other ledger reasons as recorded', () => {
        expect(componentLabel('SubscriptionFee')).toBe('Subscription');
        expect(componentLabel('PerSeatFees')).toBe('Seats');
        expect(componentLabel('PerTokenFees')).toBe('Token usage');
        expect(componentLabel('MeteredWidgets')).toBe('Metered widgets');
        expect(ledgerReasonLabel('topup:fake_cs_123')).toBe('Credit top-up');
        expect(ledgerReasonLabel('Generation')).toBe('Generation');
    });
});

// (d) The plan header read "1 months", and with no declared funding it inferred one from the price id ("Managed in
// Stripe" / "No recurring price"), which the M14 rule forbids.
describe('X follow-up (d): commitment count and undeclared funding', () => {
    it('says "1 month" and "12 months"', async () => {
        for (const [months, text] of [[1, '1 month'], [12, '12 months']] as const) {
            const view = mount(<SubscriptionSurface />, fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ commitmentMonths: months })) }));
            expect(await screen.findByText(text)).toBeTruthy();
            view.unmount();
        }
    });

    it('states undeclared funding as not recorded, whatever the price id', async () => {
        for (const priceId of ['price_1', null]) {
            const view = mount(<SubscriptionSurface />, fakeClient({ getSubscription: vi.fn(async () => subscriptionWith({ funding: null }, priceId)) }));
            expect(await screen.findByText('Not recorded')).toBeTruthy();
            expect(screen.queryByText(/Managed in Stripe|No recurring price/)).toBeNull();
            view.unmount();
        }
    });
});
