import { WorkflowBlueprintData, WorkflowTransitionData, GuardCatalogEntryData, WorkflowLineageData, WorkflowCatalogData, WorkflowCoverageData, WorkflowVersionData, WorkflowBindingData, WorkflowProjectionData } from '@splicewire/beam-resources/types/workflows';
export { GuardCatalogEntryData, PrincipalKindData, WorkflowBindingData, WorkflowBlueprintData, WorkflowCatalogData, WorkflowCoverageData, WorkflowCoverageVersionData, WorkflowLineageData, WorkflowProjectionData, WorkflowTransitionData, WorkflowTypeOptionData, WorkflowVersionData } from '@splicewire/beam-resources/types/workflows';
import * as react from 'react';
import { ReactNode } from 'react';
import * as _schemastud_messages from '@schemastud/messages';
export { WorkflowActionForm, WorkflowActionSelection } from './action-form.js';
import { CalendarActionRecordData } from '@splicewire/beam-resources/types/calendar-actions';
import { WorkflowReactionData, WorkflowReactionSubjectData, WorkflowReactionRecordData, WorkflowReactionRevisionData, WorkflowReactionRetryData, WorkflowReactionDeliveryData } from '@splicewire/beam-resources/types/workflow-reactions';

type GuardCatalogEntry = GuardCatalogEntryData;
type BlueprintTransition = WorkflowTransitionData;
type BlueprintDraft = WorkflowBlueprintData;
/**
 * Normalize a (possibly partial) blueprint into a fully-populated, deeply-cloned editable draft:
 * defaults the initial marking to the first place, clones every array so local edits never mutate
 * the source DTO. Extracted from `WorkflowEditor` (the app twin defined + exported it there) into
 * this shared module — `WorkflowDiff`, `WorkflowMigrate` and `WorkflowsAdminPage` all consume it, so
 * it must not live inside a component that lands in a later slice (another `import type` /value
 * coupling the "zero-coupling" inventory missed).
 */
declare function toDraft(blueprint: Partial<BlueprintDraft> & {
    name: string;
}): BlueprintDraft;

/** English defaults for module-level copy that is read outside a render (static helpers, manifests). */
declare const englishBeamWorkflowsMessages: _schemastud_messages.Messages<"splicewire-beam-workflows::messages.action_ambiguous_time" | "splicewire-beam-workflows::messages.action_checks_note" | "splicewire-beam-workflows::messages.action_date_time" | "splicewire-beam-workflows::messages.action_form_label" | "splicewire-beam-workflows::messages.action_invalid_timezone" | "splicewire-beam-workflows::messages.action_missing_local_time" | "splicewire-beam-workflows::messages.action_no_subject" | "splicewire-beam-workflows::messages.action_no_transitions" | "splicewire-beam-workflows::messages.action_schedule_failed" | "splicewire-beam-workflows::messages.action_scheduled_instant" | "splicewire-beam-workflows::messages.action_submit" | "splicewire-beam-workflows::messages.action_transition" | "splicewire-beam-workflows::messages.action_unavailable_now" | "splicewire-beam-workflows::messages.admin_activate" | "splicewire-beam-workflows::messages.admin_activate_label" | "splicewire-beam-workflows::messages.admin_activate_off" | "splicewire-beam-workflows::messages.admin_activate_on" | "splicewire-beam-workflows::messages.admin_bind_type" | "splicewire-beam-workflows::messages.admin_binding_failed" | "splicewire-beam-workflows::messages.admin_binding_updated" | "splicewire-beam-workflows::messages.admin_coverage_checking" | "splicewire-beam-workflows::messages.admin_coverage_governing" | "splicewire-beam-workflows::messages.admin_coverage_none" | "splicewire-beam-workflows::messages.admin_filter_label" | "splicewire-beam-workflows::messages.admin_filter_placeholder" | "splicewire-beam-workflows::messages.admin_forbidden" | "splicewire-beam-workflows::messages.admin_governed_types" | "splicewire-beam-workflows::messages.admin_hide" | "splicewire-beam-workflows::messages.admin_lead" | "splicewire-beam-workflows::messages.admin_load_failed" | "splicewire-beam-workflows::messages.admin_loading" | "splicewire-beam-workflows::messages.admin_no_governed_type" | "splicewire-beam-workflows::messages.admin_no_match" | "splicewire-beam-workflows::messages.admin_retry" | "splicewire-beam-workflows::messages.admin_retrying" | "splicewire-beam-workflows::messages.admin_save_error" | "splicewire-beam-workflows::messages.admin_save_failed" | "splicewire-beam-workflows::messages.admin_saved" | "splicewire-beam-workflows::messages.admin_scope_all" | "splicewire-beam-workflows::messages.admin_scope_custom" | "splicewire-beam-workflows::messages.admin_scope_system" | "splicewire-beam-workflows::messages.admin_select_prompt" | "splicewire-beam-workflows::messages.admin_select_type" | "splicewire-beam-workflows::messages.admin_show_migrate" | "splicewire-beam-workflows::messages.admin_system_badge" | "splicewire-beam-workflows::messages.admin_title" | "splicewire-beam-workflows::messages.admin_type" | "splicewire-beam-workflows::messages.admin_type_to_govern" | "splicewire-beam-workflows::messages.admin_unbind" | "splicewire-beam-workflows::messages.admin_unbind_failed" | "splicewire-beam-workflows::messages.admin_unbound" | "splicewire-beam-workflows::messages.admin_version_active" | "splicewire-beam-workflows::messages.admin_version_records" | "splicewire-beam-workflows::messages.board_choose_one" | "splicewire-beam-workflows::messages.board_no_transition" | "splicewire-beam-workflows::messages.board_transition_failed" | "splicewire-beam-workflows::messages.board_transition_failed_no_reason" | "splicewire-beam-workflows::messages.board_transitions" | "splicewire-beam-workflows::messages.cancel" | "splicewire-beam-workflows::messages.choose_transition" | "splicewire-beam-workflows::messages.detail_applied" | "splicewire-beam-workflows::messages.detail_attempt" | "splicewire-beam-workflows::messages.detail_attempt_history" | "splicewire-beam-workflows::messages.detail_blocked" | "splicewire-beam-workflows::messages.detail_cancel_schedule" | "splicewire-beam-workflows::messages.detail_cancelled" | "splicewire-beam-workflows::messages.detail_failed" | "splicewire-beam-workflows::messages.detail_finished" | "splicewire-beam-workflows::messages.detail_intended" | "splicewire-beam-workflows::messages.detail_no_attempts" | "splicewire-beam-workflows::messages.detail_pending" | "splicewire-beam-workflows::messages.detail_reschedule" | "splicewire-beam-workflows::messages.detail_retry_now" | "splicewire-beam-workflows::messages.detail_schedule_label" | "splicewire-beam-workflows::messages.detail_scheduled_for" | "splicewire-beam-workflows::messages.detail_started" | "splicewire-beam-workflows::messages.detail_update_failed" | "splicewire-beam-workflows::messages.detail_workflow_transition" | "splicewire-beam-workflows::messages.diff_added" | "splicewire-beam-workflows::messages.diff_changed" | "splicewire-beam-workflows::messages.diff_compare" | "splicewire-beam-workflows::messages.diff_effect_added" | "splicewire-beam-workflows::messages.diff_effect_removed" | "splicewire-beam-workflows::messages.diff_from" | "splicewire-beam-workflows::messages.diff_guard" | "splicewire-beam-workflows::messages.diff_none" | "splicewire-beam-workflows::messages.diff_removed" | "splicewire-beam-workflows::messages.diff_to" | "splicewire-beam-workflows::messages.editor_add_place" | "splicewire-beam-workflows::messages.editor_add_transition" | "splicewire-beam-workflows::messages.editor_attach" | "splicewire-beam-workflows::messages.editor_guard" | "splicewire-beam-workflows::messages.editor_guard_for" | "splicewire-beam-workflows::messages.editor_guard_none" | "splicewire-beam-workflows::messages.editor_initial" | "splicewire-beam-workflows::messages.editor_needs_setup" | "splicewire-beam-workflows::messages.editor_param_empty" | "splicewire-beam-workflows::messages.editor_params" | "splicewire-beam-workflows::messages.editor_params_of" | "splicewire-beam-workflows::messages.editor_place_name" | "splicewire-beam-workflows::messages.editor_read_only" | "splicewire-beam-workflows::messages.editor_remove_place" | "splicewire-beam-workflows::messages.editor_remove_transition" | "splicewire-beam-workflows::messages.editor_save_version" | "splicewire-beam-workflows::messages.editor_saving" | "splicewire-beam-workflows::messages.editor_tab_edit" | "splicewire-beam-workflows::messages.editor_tab_graph" | "splicewire-beam-workflows::messages.editor_transition_name" | "splicewire-beam-workflows::messages.editor_when_it_fires" | "splicewire-beam-workflows::messages.from" | "splicewire-beam-workflows::messages.graph_empty" | "splicewire-beam-workflows::messages.graph_empty_hint" | "splicewire-beam-workflows::messages.graph_scroll_hint" | "splicewire-beam-workflows::messages.history_after" | "splicewire-beam-workflows::messages.history_anchored_to" | "splicewire-beam-workflows::messages.history_configured_action" | "splicewire-beam-workflows::messages.history_days_later" | "splicewire-beam-workflows::messages.history_delivery" | "splicewire-beam-workflows::messages.history_disable" | "splicewire-beam-workflows::messages.history_disable_note" | "splicewire-beam-workflows::messages.history_disabled" | "splicewire-beam-workflows::messages.history_enabled" | "splicewire-beam-workflows::messages.history_heading" | "splicewire-beam-workflows::messages.history_label" | "splicewire-beam-workflows::messages.history_no_deliveries" | "splicewire-beam-workflows::messages.history_none" | "splicewire-beam-workflows::messages.history_on_commit" | "splicewire-beam-workflows::messages.history_retry_delivery" | "splicewire-beam-workflows::messages.history_scheduled" | "splicewire-beam-workflows::messages.history_superseded" | "splicewire-beam-workflows::messages.history_update_failed" | "splicewire-beam-workflows::messages.history_waiting" | "splicewire-beam-workflows::messages.migrate_and_more" | "splicewire-beam-workflows::messages.migrate_applied_summary" | "splicewire-beam-workflows::messages.migrate_applied_toast" | "splicewire-beam-workflows::messages.migrate_blocked" | "splicewire-beam-workflows::messages.migrate_checking" | "splicewire-beam-workflows::messages.migrate_choose" | "splicewire-beam-workflows::messages.migrate_dry_run_summary" | "splicewire-beam-workflows::messages.migrate_dry_run_toast" | "splicewire-beam-workflows::messages.migrate_explainer" | "splicewire-beam-workflows::messages.migrate_failed" | "splicewire-beam-workflows::messages.migrate_from_version" | "splicewire-beam-workflows::messages.migrate_map_place" | "splicewire-beam-workflows::messages.migrate_place_mapping" | "splicewire-beam-workflows::messages.migrate_preview" | "splicewire-beam-workflows::messages.migrate_records" | "splicewire-beam-workflows::messages.migrate_to_version" | "splicewire-beam-workflows::messages.migrate_unmapped" | "splicewire-beam-workflows::messages.migrate_word_from" | "splicewire-beam-workflows::messages.migrate_word_to" | "splicewire-beam-workflows::messages.places" | "splicewire-beam-workflows::messages.reaction_after_transition" | "splicewire-beam-workflows::messages.reaction_calendar_note" | "splicewire-beam-workflows::messages.reaction_choose_circuit" | "splicewire-beam-workflows::messages.reaction_circuit" | "splicewire-beam-workflows::messages.reaction_circuit_note" | "splicewire-beam-workflows::messages.reaction_days_invalid" | "splicewire-beam-workflows::messages.reaction_days_label" | "splicewire-beam-workflows::messages.reaction_destination_circuit" | "splicewire-beam-workflows::messages.reaction_destination_transition" | "splicewire-beam-workflows::messages.reaction_follow_up_action" | "splicewire-beam-workflows::messages.reaction_form_label" | "splicewire-beam-workflows::messages.reaction_no_circuits" | "splicewire-beam-workflows::messages.reaction_no_subject" | "splicewire-beam-workflows::messages.reaction_save_failed" | "splicewire-beam-workflows::messages.reaction_submit" | "splicewire-beam-workflows::messages.reaction_then_transition" | "splicewire-beam-workflows::messages.reaction_timezone" | "splicewire-beam-workflows::messages.reaction_timezone_invalid" | "splicewire-beam-workflows::messages.reaction_timing_note" | "splicewire-beam-workflows::messages.recipients_advanced" | "splicewire-beam-workflows::messages.recipients_by_role" | "splicewire-beam-workflows::messages.recipients_choose" | "splicewire-beam-workflows::messages.recipients_raw_label" | "splicewire-beam-workflows::messages.recipients_raw_placeholder" | "splicewire-beam-workflows::messages.recipients_remove" | "splicewire-beam-workflows::messages.recipients_undeclared" | "splicewire-beam-workflows::messages.saving" | "splicewire-beam-workflows::messages.stepper_lifecycle" | "splicewire-beam-workflows::messages.storyboard_rail" | "splicewire-beam-workflows::messages.storyboard_status_current" | "splicewire-beam-workflows::messages.storyboard_status_done" | "splicewire-beam-workflows::messages.storyboard_status_upcoming" | "splicewire-beam-workflows::messages.storyboard_step_closed" | "splicewire-beam-workflows::messages.storyboard_step_opened" | "splicewire-beam-workflows::messages.storyboard_wire" | "splicewire-beam-workflows::messages.timezone" | "splicewire-beam-workflows::messages.to" | "splicewire-beam-workflows::messages.transitions" | "splicewire-beam-workflows::messages.version_label">;
/**
 * The messages object a non-hook helper takes; callers in a render pass the reader's. Spelled from the English object so
 * the published declarations carry the key union and never name the JSON catalog binding.
 */
type BeamWorkflowsMessages = typeof englishBeamWorkflowsMessages;

/**
 * Pure planning helpers for the marking-migration wizard (beam-workflows-ux ticket 20, Surface 3). The
 * place-mapping is an explicit, reviewable author choice (a hard UI constraint), so the default map +
 * completeness check live here, unit-tested without a DOM. The wizard wraps the artisan-only
 * `MarkingMigrator` over HTTP — the actual re-pin is all-or-nothing on the server.
 */

/** The server's `MigrationReport` shape (mirrors `MigrationReport::toArray()`). */
type MigrationReport = {
    lineageKey: string;
    fromVersionId: string;
    toVersionId: string;
    total: number;
    migrated: number;
    unmappable: Array<{
        id: string;
        place: string;
    }>;
    applied: boolean;
    dryRun: boolean;
};
type PlaceMap = Record<string, string>;
/**
 * The default old→new place map: each `from`-version place maps to the same-named `to`-version place
 * when one exists, else to '' (an unmapped place the author MUST resolve — a removed/renamed place).
 */
declare function initialPlaceMap(fromPlaces: string[], toPlaces: string[]): PlaceMap;
/** Every `from` place must map to a declared `to` place before a run can be attempted. */
declare function mapComplete(map: PlaceMap): boolean;
/** Drop empty entries so the request only carries resolved mappings. */
declare function resolvedMap(map: PlaceMap): PlaceMap;
/**
 * The all-or-nothing headline (a hard UI constraint — "3 blocked all 142" must read unmistakably). Null
 * when nothing is blocked. In the reader's locale when a render passes its messages; English otherwise
 * (localization 30: the plural reads the catalog through `choice`).
 */
declare function blockedHeadline(report: MigrationReport, messages?: BeamWorkflowsMessages): string | null;

/** Bind a subject-type key to a lineage (PUT /workflow-bindings). */
interface BindInput {
    typeKey: string;
    lineageRef: string;
    params?: Record<string, unknown>;
}
/** Marking-migration request (POST /workflows/{key}/migrate) — dry-run first, then actuate. */
interface MigrateInput {
    from: string;
    to: string;
    map: PlaceMap;
    dryRun: boolean;
}
/**
 * The injected transport adapter — the ONE data seam a host must implement (contract §1). It wraps
 * whatever transport the host already has (axios, fetch, a server action) and points it at the
 * correct tenant; the components are tenant-blind (contract §7). Generic over the read-model DTOs
 * with defaults bound to the generated projection: DTO-first with zero host effort by default, while
 * a non-Laravel host with divergent shapes can bind its own.
 */
interface WorkflowsClient<TLineage = WorkflowLineageData, TCatalog = WorkflowCatalogData, TCoverage = WorkflowCoverageData, TVersion = WorkflowVersionData, TBinding = WorkflowBindingData, TProjection = WorkflowProjectionData> {
    /** All lineages with their versions + bound types (GET /workflows). */
    listLineages(): Promise<TLineage[]>;
    /** The blueprint schema + guard/effect/type/principal vocabularies (GET /workflows/catalog). */
    catalog(): Promise<TCatalog>;
    /** Per-version subject counts for a lineage (GET /workflows/{key}/coverage). */
    coverage(key: string): Promise<TCoverage>;
    /**
     * Save a blueprint — forks a new immutable version (POST /workflows/{key}/versions). `activate`
     * (default true) decides whether the new version becomes the lineage's active pointer or is forked
     * inert (fork-only), so an author can stage a draft version without re-pinning new subjects onto it.
     */
    saveVersion(key: string, blueprint: BlueprintDraft, activate?: boolean): Promise<TVersion>;
    /** Bind a subject-type to a lineage (PUT /workflow-bindings). */
    bind(input: BindInput): Promise<TBinding>;
    /** Unbind a subject-type (DELETE /workflow-bindings). */
    unbind(typeKey: string): Promise<void>;
    /** Re-pin markings from one version to another (POST /workflows/{key}/migrate). */
    migrate(key: string, input: MigrateInput): Promise<MigrationReport>;
    /** Runtime projection for a subject (GET /workflow-subjects/{kind}/{id}/transitions). */
    projection(kind: string, id: string): Promise<TProjection | null>;
    /** Apply a transition, returning the fresh projection (POST /workflow-subjects/{kind}/{id}/transition). */
    transition(kind: string, id: string, name: string): Promise<TProjection>;
}
interface NotifyEvent {
    type: 'success' | 'error';
    message: string;
}
/**
 * The real-time subscription seam — the 4th injection kind (06's headline delta for 07, alongside
 * transport / feedback / render-slot). Transport-agnostic: a Laravel host wires Laravel Echo, a
 * non-Laravel host wires SSE / WebSocket / a no-op. Subscribe to `event` on `channel`; the returned
 * function unsubscribes (called on unmount / channel change).
 */
type Subscribe = (channel: string, event: string, cb: () => void) => () => void;
/**
 * Everything host-specific, injected through one Provider (contract §1, §3). Only `client` is
 * required; feedback, the real-time `subscribe` seam (the 4th injection kind), and host chrome are
 * all optional with dependency-free defaults.
 */
interface WorkflowsServices {
    client: WorkflowsClient;
    /** Feedback sink; a dependency-free console default applies when omitted (no bundled toaster). */
    notify?: (event: NotifyEvent) => void;
    /** Mutation-error hook; the host may toast/log/observe. The rejection still propagates. */
    onError?: (err: unknown) => void;
    /**
     * Real-time subscription (the 4th injection kind). Omitted → a no-op default, so a host with no
     * live transport still mounts (the Stepper just won't auto-refresh on a push).
     */
    subscribe?: Subscribe;
    /**
     * Optional host chrome slotted beside a lineage's header — e.g. a bindings/coverage popover the
     * host owns. The component makes the slot; the host injects the affordance.
     */
    renderLineageChrome?: (lineage: WorkflowLineageData) => ReactNode;
    /**
     * The selection channel (admin-redesign ticket 08): the surface emits the currently-selected
     * lineage (or `null` when the selection is cleared) so the host can echo it in its own chrome — a
     * shell status glance ("governing N records"), a breadcrumb third level, a deep-link. The surface
     * remains self-contained (it still renders its own coverage inline); this is a one-way notification,
     * never a control input. Omitted → the surface simply doesn't announce selection.
     */
    onSelectLineage?: (lineage: WorkflowLineageData | null) => void;
}

declare function WorkflowsProvider({ services, children, }: {
    services: WorkflowsServices;
    children: ReactNode;
}): react.JSX.Element;
declare function useWorkflowsServices(): WorkflowsServices;
/** The injected `notify`, or the console default when the host supplied none. */
declare function useNotify(): (event: NotifyEvent) => void;
/** The injected real-time `subscribe`, or the no-op default when the host wired none. */
declare function useSubscribe(): Subscribe;

/**
 * A READ-ONLY `@xyflow` view of a workflow definition (beam-workflows-ux ticket 18, Surface 1 of the
 * confidence surfaces). Places → nodes, transitions → edges (🔒 guarded, ⚡ has effect), auto-laid-out
 * left-to-right. The schema-form stays the authoring seam — this is a legibility nicety, never an
 * editable canvas (no drag/connect/select affordances).
 *
 * REF-BLIND (ticket 06): it renders only the definition graph — places/transitions/guards/effects —
 * never subject content or the `$ref` graph. Parameterised by a `blueprint`, so the marking-migration
 * wizard (ticket 20) reuses it verbatim as its before/after render.
 */
declare function WorkflowGraph({ blueprint }: {
    blueprint: BlueprintDraft;
}): react.JSX.Element;

type Version$1 = WorkflowVersionData;
/**
 * A read-only structural diff of two workflow DEFINITION versions (beam-workflows-ux ticket 19,
 * Surface 2). Pick a `from` and a `to` from the lineage's versions → places ± and per-transition
 * guard/effect ~. Definition shape only — never record content, never the `$ref` graph (ref-blind,
 * ticket 06). Low blast radius (read-only); the place delta it surfaces is the migration wizard's
 * old→new mapping input (ticket 20).
 */
declare function WorkflowDiff({ versions, lineageKey, }: {
    versions: Version$1[];
    lineageKey: string;
}): react.JSX.Element | null;

/**
 * Pure logic for the recipient-picker widget (beam-workflows-ux tickets 08/17): the declarative
 * `catalog.principals` vocabulary → a FLAT checklist of `kind:selector` tokens, and the classification
 * of a selected token as a known chip vs a flagged "raw" chip. Kept out of the component so the
 * flatten + classify rules are unit-testable without a DOM.
 *
 * The value the picker reads/writes is one array of opaque `kind:selector` strings at
 * `effect_params[<ref>].principals` — exactly what the runtime reads. The picker never sees a user.
 */
type PrincipalOption = {
    value: string;
    label: string;
};
type PrincipalKind = {
    kind: string;
    label: string;
    options?: PrincipalOption[] | null;
};
type PrincipalRow = {
    /** The opaque `kind:selector` token this row toggles (e.g. `owner:`, `role:Admin`). */
    token: string;
    label: string;
    /** `flat` = a fixed kind (owner/watcher); `role` = one instance under the "By role" header. */
    group: 'flat' | 'role';
};
/**
 * Flatten the catalog kinds into a single checklist: a fixed kind (`owner`/`watcher`) → one row whose
 * token is `<kind>:`; a `role` kind → one row per option whose token is `role:<value>` — so a
 * parameterized role never reads as a second widget (ticket 08).
 */
declare function principalRows(kinds: PrincipalKind[]): PrincipalRow[];
type Chip = {
    token: string;
    label: string;
    /** The `kind` prefix, for the chip's small uppercase tag. */
    kind: string;
    /** A known token renders as a normal chip; an undeclared one as a flagged dashed "raw ⚠" chip. */
    known: boolean;
};
/** The `kind` prefix of a `kind:selector` token (`owner:` → `owner`, `role:Admin` → `role`). */
declare function tokenKind(token: string): string;
/** Classify one selected token against the vocabulary — known (in a row) or raw (undeclared). */
declare function classifyToken(token: string, rows: PrincipalRow[]): Chip;
/** Classify a whole selection for chip rendering. */
declare function toChips(tokens: string[], rows: PrincipalRow[]): Chip[];
/** Toggle a token in the selection (add if absent, remove if present) — the checklist semantics. */
declare function toggleToken(tokens: string[], token: string): string[];

/**
 * The recipient picker (beam-workflows-ux tickets 08/17) — the first non-primitive effect param, the
 * field renderer for `workflow.await`'s `principals`. One FLAT checklist (fixed `owner`/`watcher` rows
 * + each role flattened into a sibling row under "By role"), selection shown as removable chips in a
 * `Popover`-triggered, input-shaped field. Plus an "Advanced" raw `kind:selector` escape hatch; an
 * undeclared token renders as a flagged dashed "raw ⚠" chip so fail-silently is made visible.
 *
 * Value = one array of opaque `kind:selector` strings (`effect_params[<ref>].principals`) — exactly
 * what the runtime reads. The picker never resolves a user (co-location).
 */
declare function RecipientPicker({ label, value, onChange, kinds, }: {
    label: string;
    value: string[];
    onChange: (value: string[]) => void;
    kinds: PrincipalKind[];
}): react.JSX.Element;

declare function WorkflowEditor({ initial, guards, effects, principals, saving, canSave, error, onSave, }: {
    initial: BlueprintDraft;
    guards: GuardCatalogEntry[];
    /** The post-transition effect catalog (notifications, webhooks) — same shape as guards. */
    effects?: GuardCatalogEntry[];
    /** The recipient-picker vocabulary (ticket 17) — `catalog.principals`, for array effect params. */
    principals?: PrincipalKind[];
    saving?: boolean;
    /**
     * Whether the viewer may author (admin-redesign ticket 08). Defaults true; a read-only member
     * (lacks `author-workflows`) gets a disabled Save with a hint — the surface never lets them submit
     * into a server 403. Presentation only: the gate is still enforced server-side on save.
     */
    canSave?: boolean;
    error?: string | null;
    onSave: (blueprint: BlueprintDraft) => void;
}): react.JSX.Element;

type Version = WorkflowVersionData;
/**
 * The marking-migration wizard (beam-workflows-ux ticket 20, Surface 3) — the UI over the artisan-only
 * `MarkingMigrator`, the map's HIGHEST blast radius (a bulk write to live records' workflow state). It
 * foregrounds the two hard constraints: **(a)** all-or-nothing ("N blocked all M" reads unmistakably)
 * and **(b)** each old→new place mapping is an explicit author choice. Flow: pick from/to → map places
 * → dry-run → actuate. Before/after reuse the read-only {@see WorkflowGraph} (ticket 18).
 *
 * FLAT per-type cohort (ticket 06): this migrates only records directly on this workflow — a
 * composition's `$ref`'d children are a separate cohort on a separate lineage, invisible here.
 */
declare function WorkflowMigrate({ versions, lineageKey, }: {
    versions: Version[];
    lineageKey: string;
}): react.JSX.Element | null;

/**
 * The MODEL-BLIND workflow runtime UI (beam-workflows v2 ticket 07). Extracted from
 * `CompositionEditorPage` so EVERY future WorkflowManaged object gets its lifecycle UI for free — it
 * knows nothing about `Composition`. It is driven entirely by the backend definition projection
 * (`GET .../transitions` → `LifecycleService::projection`): places, transitions, the current
 * marking, and the backend-computed `available` transitions. The UI never hardcodes a graph or a
 * button list.
 *
 * Two pieces, so a host can preserve its own layout:
 *   - `<WorkflowStepperTrack>` — the linear places track (the visual progression);
 *   - `<WorkflowActions>` — the available-driven action buttons, a per-transition confirm/preview
 *     dialog, and the `status.emitted` echo subscription (on a channel-name prop).
 */
/**
 * The definition projection the backend computes — the whole contract this UI renders. Aliased to
 * the generated `App.Data.WorkflowProjectionData` DTO (from `WorkflowProjectionData` + the
 * `typescript:transform` pipeline) so the stepper stays in lockstep with the backend shape.
 */
type WorkflowProjection = WorkflowProjectionData;
/**
 * The linear places track. Model-blind: it renders whatever `places` it is handed, highlighting
 * `current`. A host may split some places out as standalone badges (e.g. a reversible "pulled-back"
 * state) via `badgePlaces` — those are rendered as a distinct badge instead of a track step.
 */
declare function WorkflowStepperTrack({ places, current, badgePlaces, badgeClassName, trailing, }: {
    places: string[];
    current: string;
    badgePlaces?: string[];
    badgeClassName?: string;
    trailing?: ReactNode;
}): react.JSX.Element;
/** Per-transition confirm/preview config. A transition NOT listed here fires immediately. */
interface TransitionConfirm {
    title: string;
    description?: string;
    /** Overrides the auto-humanised button label. */
    triggerLabel?: string;
    /** Optional preview body (e.g. "exactly what would be published") rendered in the dialog. */
    preview?: ReactNode;
    confirmLabel?: string;
    /** Emphasise the trigger button (e.g. the primary publish action). */
    emphasize?: boolean;
    /** Called when the confirm dialog opens/closes — a host uses it to enable a preview fetch. */
    onOpenChange?: (open: boolean) => void;
    open?: boolean;
}
/**
 * The available-driven action buttons + confirm dialog + the `status.emitted` echo subscription.
 * One button per `projection.available` transition — so the buttons ARE the backend's legal moves,
 * never a hardcoded per-status list. Subscribes to the given `channel` and calls `onStatusEmitted`
 * on every push (the poll-loop-ending Display seam).
 */
declare function WorkflowActions({ projection, channel, onTransition, onStatusEmitted, pending, confirm, renderBlocked, }: {
    projection: WorkflowProjection | null;
    channel: string | null | undefined;
    onTransition: (name: string) => void;
    onStatusEmitted?: () => void;
    pending?: boolean;
    confirm?: Record<string, TransitionConfirm>;
    /**
     * agreements 11b: extra content beside a REFUSED move (one out of the current marking whose guard blocks it), e.g. a
     * way to satisfy that guard. It receives the projected transition, with its `guard`, its declared
     * `metadata.guardParams` and the guard's `reason`. Return null to show only the reason.
     */
    renderBlocked?: (transition: WorkflowTransitionData) => ReactNode;
}): react.JSX.Element;

/**
 * A storyboard stepper (owner-review-20261112 ticket 30): one ordered list of steps, shown twice and linked. On the left
 * a compact rail; beside it a storyboard where each step reads as one sentence, opens in place to its body, and is
 * followed by a slot for what it passes on to the next step (the "wire"). Selecting a step in either part selects it in
 * both, and the open state is the same state in both.
 *
 * It knows nothing of workflows or circuits: the host hands it plain steps and needs no provider (the copy is English
 * without the host's message provider). `workflowProjectionToSteps` (./workflowSteps) is the separate adapter that
 * turns a workflow projection into these steps. Linear only; a step is identified by its `key`, never by its position,
 * so nested lanes can be added later without changing what a key means.
 */
/** Where a step stands in the progression. */
type StoryboardStepStatus = 'done' | 'current' | 'upcoming';
interface StoryboardStep {
    /** Unique among the steps; selection and open state are keyed by it, not by position. */
    key: string;
    label: string;
    /** The step as one sentence. */
    summary?: ReactNode;
    status: StoryboardStepStatus;
    /** Shown in place when the step is open. */
    body?: ReactNode;
    /** What this step passes on to the next one, shown after it. */
    wire?: ReactNode;
}
interface StoryboardStepperProps {
    steps: readonly StoryboardStep[];
    /** Controlled selection. Without it the stepper keeps its own, starting at `defaultSelectedKey`, else the current step. */
    selectedKey?: string | null;
    defaultSelectedKey?: string | null;
    onSelectedKeyChange?: (key: string) => void;
    /** Controlled open steps. Without it the stepper keeps its own, starting at `defaultOpenKeys`. */
    openKeys?: readonly string[];
    defaultOpenKeys?: readonly string[];
    onOpenKeysChange?: (keys: string[]) => void;
    /** The accessible name of the whole stepper. */
    label?: string;
    className?: string;
}
declare function StoryboardStepper({ steps, selectedKey, defaultSelectedKey, onSelectedKeyChange, openKeys, defaultOpenKeys, onOpenKeysChange, label, className, }: StoryboardStepperProps): react.JSX.Element;

/**
 * The workflow adapter for `StoryboardStepper` (owner-review-20261112 ticket 30): a workflow projection's places become
 * the stepper's steps, so a workflow-managed record gets the same stepper with no host code. The stepper itself never
 * imports this module.
 *
 * The rule: the projection's marking (`current`) is the current step, the places before it are done, and the rest are
 * upcoming. The generated DTO holds one marked place (`current: string`). A marking outside `places` (a host's badge
 * place, say) leaves no step current and none done.
 */
interface WorkflowStepsOptions {
    /** The step's label; the humanized place key by default. */
    label?: (place: string) => string;
    summary?: (place: string) => ReactNode;
    body?: (place: string) => ReactNode;
    wire?: (place: string) => ReactNode;
}
declare function workflowProjectionToSteps(projection: Pick<WorkflowProjectionData, 'places' | 'current'>, options?: WorkflowStepsOptions): StoryboardStep[];

declare function WorkflowsAdminPage(): react.JSX.Element;

/**
 * Turn a machine workflow key (`review_gate`, `status.emitted`, `publish-flow`) into a human
 * label (`Review gate`). Extracted from `WorkflowStepper` into its own pure module (slice 02
 * prefactor) so `WorkflowEditor` (slice 04) imports the helper, not the real-time Stepper — the
 * app twin's `import { humanizeWorkflowKey } from './WorkflowStepper'` would have coupled the
 * schema-form editor to the Echo-subscribing Stepper for one string transform.
 */
declare function humanizeWorkflowKey(key: string): string;

/**
 * Pure state helpers for authoring per-effect params (beam-workflows-ux ticket 16). Effects are
 * PLURAL per transition, so their params are keyed under `metadata.effect_params[<ref>]` — exactly the
 * shape the runtime reads (`TransitionBlueprint::effectParams($ref)`) — unlike the singular guard's
 * `metadata.guardParams`. Kept out of the component so the attach/detach/write/needs-setup logic is
 * unit-testable without a DOM.
 */
type ParamBag = Record<string, unknown>;
type EffectParamsMap = Record<string, ParamBag>;
/** The `effect_params` map on a transition (`{}` when absent). */
declare function effectParamsMap(transition: BlueprintTransition): EffectParamsMap;
/** The param bag for one effect ref (`{}` when the effect has none yet). */
declare function effectParamsOf(transition: BlueprintTransition, ref: string): ParamBag;
/** Attach an effect by name (idempotent). No bag is created — it's written lazily on first param edit. */
declare function attachEffect(transition: BlueprintTransition, ref: string): BlueprintTransition;
/** Detach an effect: drop it from `effects` AND delete its whole `effect_params[<ref>]` bag. */
declare function detachEffect(transition: BlueprintTransition, ref: string): BlueprintTransition;
/** Write one effect's param bag under `effect_params[<ref>]`. */
declare function setEffectParams(transition: BlueprintTransition, ref: string, params: ParamBag): BlueprintTransition;
/** Whether an effect declares any authorable params (else the row is toggle-only — no chevron). */
declare function effectHasParams(effect: GuardCatalogEntry): boolean;
/**
 * The "needs setup" flag: an ON effect whose schema-`required` param is still empty. Booleans (which
 * default to `false`) never read as empty; a string/number is empty when unset/blank.
 */
declare function effectNeedsSetup(effect: GuardCatalogEntry, params: ParamBag): boolean;

/**
 * Pure structural diff of two workflow DEFINITION versions (beam-workflows-ux ticket 19, Surface 2 of
 * the confidence surfaces). Diffs definition shape only — places, transitions, per-transition guards
 * and effects — NEVER record content (that's the separate `record-versioning` effort) and never the
 * `$ref` graph (ref-blind, ticket 06).
 *
 * The `places` delta it computes is the reusable input to the marking-migration wizard's old→new
 * mapping (ticket 20): a removed place is one whose records must be re-mapped; an added place is a
 * candidate target.
 */
type PlaceDelta = {
    added: string[];
    removed: string[];
};
type TransitionDelta = {
    /** Stable identity: name + route, so a guard/effect-only edit matches (a route edit reads as ±). */
    key: string;
    name: string;
    from: string[];
    to: string[];
    status: 'added' | 'removed' | 'changed';
    /** Present on `changed` when the guard ref moved. */
    guard?: {
        from: string | null;
        to: string | null;
    };
    /** Present on `changed` when the attached effect set moved. */
    effects?: {
        added: string[];
        removed: string[];
    };
};
type BlueprintDiff = {
    places: PlaceDelta;
    transitions: TransitionDelta[];
};
declare function diffBlueprints(from: BlueprintDraft, to: BlueprintDraft): BlueprintDiff;
/** Whether a diff has anything to show (else the two versions are structurally identical). */
declare function isEmptyDiff(diff: BlueprintDiff): boolean;

/**
 * Pure layout for the read-only workflow graph preview (beam-workflows-ux ticket 18): turn a blueprint
 * (places + transitions) into positioned `@xyflow` nodes/edges. Kept out of the component so the
 * layering + glyph logic is unit-testable without a DOM, and so the graph stays REF-BLIND (ticket 06):
 * it renders only the definition graph — never subject content or the `$ref` graph.
 *
 * Layout is a simple left-to-right LAYERING: BFS distance from the initial place(s) gives each place a
 * rank (column); places in a rank stack vertically. Back-edges (e.g. `revise` → draft) just render as
 * edges pointing left — no special handling, which is correct for the small cyclic graphs workflows are.
 */
type GraphNode = {
    id: string;
    position: {
        x: number;
        y: number;
    };
    data: {
        label: string;
        initial: boolean;
    };
};
type GraphEdge = {
    id: string;
    source: string;
    target: string;
    label: string;
    guarded: boolean;
    hasEffect: boolean;
};
/**
 * Rank every place by BFS distance from the initial marking. Unreachable places are pushed into a
 * trailing column so they still render (a disconnected/typo place stays visible, not dropped).
 */
declare function rankPlaces(blueprint: BlueprintDraft): Map<string, number>;
/**
 * Position places into layered nodes and map transitions to labelled, glyphed edges (one per
 * `from`×`to` pair, so workflow-net markings render intact).
 */
declare function layoutBlueprint(blueprint: BlueprintDraft): {
    nodes: GraphNode[];
    edges: GraphEdge[];
};

/**
 * Resolve a minute-precision wall time without assuming the browser's timezone. Return zero
 * instants for a gap/invalid date and both instants for a fold; the form never chooses a fold
 * implicitly. Invalid IANA identifiers throw RangeError for the field-level error boundary.
 */
declare function workflowActionInstants(local: string, timezone: string): string[];

/** The committed action and its immutable attempt history; host callbacks carry authorization and transport. */
declare function WorkflowActionDetail({ action, subject, onCancel, onRetry, onEdit, renderResult }: {
    action: CalendarActionRecordData;
    subject?: ReactNode;
    onCancel?: () => Promise<void>;
    onRetry?: () => Promise<void>;
    onEdit?: () => void;
    renderResult?: (result: CalendarActionRecordData['attempts'][number]['result']) => ReactNode;
}): react.JSX.Element;

/** Host-owned destination vocabulary: the workflow package does not construct Circuit requests. */
type WorkflowReactionDestination = Pick<WorkflowReactionData, 'action_kind' | 'action_payload'>;
/** What the follow-up form hands a host-rendered Circuit control. */
interface WorkflowReactionCircuitFieldProps {
    /** The id the form's "Circuit" label points at; put it on the control's focusable element. */
    id: string;
    /** The label element's id, for a control that labels itself with aria-labelledby. */
    labelId: string;
    /** The chosen Circuit id; '' when none is chosen. */
    value: string;
    /** Set the chosen id ('' clears it). A Circuit created in place passes its new id. */
    onChange: (circuitId: string) => void;
    /** True while the follow-up is saving; a portaled sheet does not inherit the fieldset's disabled. */
    disabled: boolean;
}
declare function WorkflowReactionForm({ projection, subject, subjectPicker, subjectLabel, calendarId, initialTimezone, circuitChoices, circuitAction, renderCircuitField, onConfigure, }: {
    projection: WorkflowProjectionData | null;
    subject: WorkflowReactionSubjectData;
    subjectPicker?: ReactNode;
    subjectLabel?: string;
    calendarId?: string | null;
    initialTimezone?: string;
    circuitChoices?: {
        id: string;
        label: string;
    }[];
    circuitAction?: (id: string) => WorkflowReactionDestination;
    /**
     * A host-rendered Circuit control that replaces the `circuitChoices` select. With it, any non-empty id the control
     * sets is valid (a Circuit created in place is not among the choices) and the server stays the authority.
     */
    renderCircuitField?: (field: WorkflowReactionCircuitFieldProps) => ReactNode;
    onConfigure: (input: WorkflowReactionData) => Promise<void>;
}): react.JSX.Element;

interface WorkflowReactionHistoryProps {
    reactions: WorkflowReactionRecordData[];
    onDisable?: (input: WorkflowReactionRevisionData) => Promise<void>;
    onRetry?: (input: WorkflowReactionRetryData) => Promise<void>;
    renderActionLink?: (id: string) => ReactNode;
    renderTransitionLink?: (id: string, subject: WorkflowReactionSubjectData) => ReactNode;
    renderDelivery?: (delivery: WorkflowReactionDeliveryData) => ReactNode;
    describeAction?: (configuration: WorkflowReactionData) => ReactNode;
}
/** Configuration and delivery are separate outcomes; scheduled never claims downstream success. */
declare function WorkflowReactionHistory(props: WorkflowReactionHistoryProps): react.JSX.Element;

export { type BindInput, type BlueprintDiff, type BlueprintDraft, type BlueprintTransition, type Chip, type GraphEdge, type GraphNode, type GuardCatalogEntry, type MigrateInput, type MigrationReport, type NotifyEvent, type ParamBag, type PlaceDelta, type PlaceMap, type PrincipalKind, type PrincipalOption, type PrincipalRow, RecipientPicker, type StoryboardStep, type StoryboardStepStatus, StoryboardStepper, type StoryboardStepperProps, type Subscribe, type TransitionConfirm, type TransitionDelta, WorkflowActionDetail, WorkflowActions, WorkflowDiff, WorkflowEditor, WorkflowGraph, WorkflowMigrate, type WorkflowProjection, type WorkflowReactionCircuitFieldProps, type WorkflowReactionDestination, WorkflowReactionForm, WorkflowReactionHistory, type WorkflowReactionHistoryProps, WorkflowStepperTrack, type WorkflowStepsOptions, WorkflowsAdminPage, type WorkflowsClient, WorkflowsProvider, type WorkflowsServices, attachEffect, blockedHeadline, classifyToken, detachEffect, diffBlueprints, effectHasParams, effectNeedsSetup, effectParamsMap, effectParamsOf, humanizeWorkflowKey, initialPlaceMap, isEmptyDiff, layoutBlueprint, mapComplete, principalRows, rankPlaces, resolvedMap, setEffectParams, toChips, toDraft, toggleToken, tokenKind, useNotify, useSubscribe, useWorkflowsServices, workflowActionInstants, workflowProjectionToSteps };
