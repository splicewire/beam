// The generated commerce DTO projection (rehome-ui / ADR-0116): the PHP `#[TypeScript]` billing
// read-models, sliced off the app's single `generated.d.ts` and delivered as the public
// `@splicewire/beam-resources` `commerce` bundle.
// This build-time dependency is LOAD-BEARING — each surface's default typing IS the projection, so
// the PHP source of truth genuinely travels into this package. tsup inlines these into the shipped
// `dist/index.d.ts`, so a consumer resolves them transitively via the package dep.
//
// ADR-0116 CAVEAT (carried, not closed): these three surfaces (credits/wallet, billing/spend-control,
// subscription) land in beam-commerce as the CURRENT tier verdict. ADR-0116 defers the *final* home
// of some of these commerce surfaces — that question stays OPEN; this promotion does not close it.
import type {
    BillData,
    BillLineItemData,
    BudgetOfferData,
    BudgetVerdictData,
    CreditEntryData,
    EntitlementData,
    PlanData,
    SubscriptionData,
    UpsellOfferData,
    UsageModelBreakdownData,
    UsageSummaryData,
    WalletBalanceData,
} from '@splicewire/beam-resources/types/commerce';

export type {
    BillData,
    BillLineItemData,
    BudgetOfferData,
    BudgetVerdictData,
    CreditEntryData,
    EntitlementData,
    PlanData,
    SubscriptionData,
    UpsellOfferData,
    UsageModelBreakdownData,
    UsageSummaryData,
    WalletBalanceData,
};

// ── Display-hint unions ─────────────────────────────────────────────────────
// The DTOs ship these fields as bare `string`; the package narrows them to the one vocabulary each
// surface renders (the trailing `string` keeps an unknown future value assignable). These are
// TS-only — NOT PHP `#[TypeScript]` types — so they live here, not in the projected `beam-resources` slice.

/**
 * The credit-ledger entry kind the ledger badges switch on. CLOSED union: the ledger emits exactly
 * `credit` or `debit` (ticket 00, 2026-10-10 21:42Z), so — unlike the display-hint unions above — it
 * carries NO trailing `string` widening; an unknown third kind is a compile error, not a silent pass.
 */
export type CreditEntryType = 'credit' | 'debit';

/** The budget-offer action the raise-cap / upgrade CTA branches on. */
export type BudgetOfferAction = 'raise_cap' | 'upgrade_plan' | string;

/** The three real subscription lifecycle states the badge renders. */
/** `SubscriptionViewData::$lifecycle` (beam-commerce `SubscriptionLifecycle`): declared on the wire, `none` included (APP-10). */
export type LifecycleState = 'active' | 'cancels_at_period_end' | 'lapsed' | 'none';

/** The resolved-entitlement source facet the grid isolates. */
export type SourceFacet = 'all' | 'default' | 'plan' | 'tenant';

// ── Read-models (DTO + narrowed display-hint unions) ────────────────────────

export type WalletBalance = WalletBalanceData;

export type CreditLedgerEntry = Omit<CreditEntryData, 'type'> & {
    type: CreditEntryType;
};

/**
 * Narrow a raw wire ledger entry onto the closed direction model. The projected DTO ships `type` as
 * bare `string`; the ledger renders exactly two directions, so it is `credit` iff the wire says
 * `'credit'` and `debit` otherwise. Note the asymmetry: ANY value other than `'credit'` — including
 * an unknown/unexpected future wire kind — is mapped to `debit` SILENTLY (no throw, no log, no
 * telemetry). This is deliberate and preserves the surface's prior binary read exactly (the badge
 * already treated everything non-`'credit'` as a debit); it is the boundary that now absorbs the
 * `string` the closed `CreditEntryType` union no longer does.
 */
export function toCreditLedgerEntry(entry: CreditEntryData): CreditLedgerEntry {
    return { ...entry, type: entry.type === 'credit' ? 'credit' : 'debit' };
}

/** How a subscription is funded (purchase-walkthrough M14). Null: no funding recorded (it resolves as it always did). */
export type Funding = 'card' | 'invoice' | 'comp' | 'none';

/**
 * The subscription view, with M14's funding fields. Optional until a host regenerates its `beam-resources` projection
 * from the PHP `SubscriptionData`, which now carries them.
 */
export type Subscription = SubscriptionData & {
    funding?: Funding | null;
    comp?: { actor: string; reason: string; expiresAt: string | null } | null;
    awaitingPayment?: boolean;
};
export type Plan = PlanData;
export type EntitlementRecord = EntitlementData;
export type UpsellOffer = UpsellOfferData;

/** The client-only budget-offer narrowing — `action` as a display-hint union. */
export type BudgetOffer = Omit<BudgetOfferData, 'action'> & {
    action: BudgetOfferAction;
};

export type BudgetVerdict = Omit<BudgetVerdictData, 'offer'> & {
    offer: BudgetOffer | null;
};

export type UsageModelBreakdown = UsageModelBreakdownData;
export type UsageSummary = UsageSummaryData;

export type Bill = BillData;
export type BillLineItem = BillLineItemData;

// ── The direct-rail credit reload (ux-demo-convergence G3) ──────────────────
//
// Mirrors PHP `Splicewire\Beam\Commerce\Data\CreditReloadResultData`, and is declared HERE rather
// than imported from the `beam-resources` projection for one honest reason: that bundle is generated at
// splicewire-app, and splicewire-app is TENANTED — it mounts the Stripe-custody top-up, never this
// standalone surface, so its projection does not carry the DTO. When a projecting host mounts the
// standalone surface this moves up into the import block above, unchanged in shape.

/** The engine's own money-in outcome. Only `succeeded` funded the wallet. */
export type CreditReloadPaymentStatus =
    | 'succeeded'
    | 'failed'
    | 'requires_action'
    | 'pending'
    | string;

/**
 * One reload attempt's outcome on the host's configured money-in rail.
 *
 * `wallet` is the authoritative balance AFTER the attempt — unchanged on a decline. It rides the
 * result deliberately: a client that has to re-read the wallet to discover a decline changed
 * nothing has a window in which it renders a wrong number.
 */
export interface CreditReloadResult {
    paymentStatus: CreditReloadPaymentStatus;
    captured: boolean;
    amountUsd: number;
    /** The rail that answered — `fake` on a sandbox host, `stripe` in production. */
    driver: string;
    /** The rail's normalized decline code; null on a captured payment. */
    declineCode: string | null;
    providerRef: string | null;
    wallet: WalletBalance;
}

// ── Client-only wire shapes (no server DTO — write/preview shapes, not read-models) ──

/**
 * The bill-preview line item, camelCase like every other read-model (laravel-beam-commerce
 * `BillPreviewLineItemData`; review-r1 X follow-ups HIGH dropped its snake_case wire pin, with no alias).
 */
export interface BillPreviewLineItem {
    componentType: string;
    description: string;
    amountUsd: number;
    metadata: Record<string, unknown>;
}

export interface BillPreview {
    lineItems: BillPreviewLineItem[];
    totalUsd: number;
    /**
     * False only for the declared no-subscription empty state. Optional so an adapter or fixture written against the
     * older shape stays valid: absent reads as a plan in force (the empty state renders only on an explicit `false`).
     */
    hasActivePlan?: boolean;
}

/**
 * The plan/subscription read envelope. `subscription` is null when the tenant has never subscribed
 * (honest empty state — NOT a fabricated free row). `portalAvailable` gates the Customer Portal button.
 * `stripePriceId` is the plan's recorded Stripe price, or null; it gates nothing and does not mean "not
 * purchasable": plan checkout saves a card and needs no price (BUY-04), so the Subscribe action is gated on
 * `subscription.awaitingPayment`, and whether a plan can be bought is `PlanData.purchasable` (K-17a).
 * `capabilityLabels` supplies human column names for the entitlement grid, whose resolved rows arrive separately.
 */
export interface SubscriptionView {
    subscription: Subscription | null;
    portalAvailable: boolean;
    stripePriceId: string | null;
    capabilityLabels: Record<string, string>;
    lifecycle: LifecycleState;
}
