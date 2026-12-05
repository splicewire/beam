import * as react from 'react';
import { CSSProperties, ReactNode } from 'react';
import { P as PublicationData, a as PublishInputData, b as PhpApiIndexData, c as PhpApiSymbolData, R as RegistryIndexData, D as DocsChromeData, d as DocsRelatedData } from './types-D7hlpol3.js';
export { e as PhpApiInheritedData, f as PhpApiMemberData, g as PhpApiPackageData, h as PhpApiSymbolRowData, i as PublicationStatus, j as RegistryIndexAvailability, k as RegistryIndexGroupData, l as RegistryIndexRootData, m as RegistryRegistrantData, n as RegistryRegistrantsData } from './types-D7hlpol3.js';
import { RealmNavKinds, RealmNavNode, LinkComponent as LinkComponent$1, RealmNavKindProps } from '@splicewire/beam-ux/nav';
import { ChromeProps, ChromeSlots, ChromeComponent } from '@splicewire/beam-ux/docs';

/** Return decoded JSON, retaining the server's `{ data: ... }` envelope. */
type DocsTransport = (url: string, init?: RequestInit) => Promise<unknown>;
/** Cookie-authenticated, same-origin Laravel transport; never renders an HTTP error body. */
declare const fetchDocs: DocsTransport;
declare function createDocsPublicationsClient(endpoint?: string, transport?: DocsTransport): {
    list(signal?: AbortSignal): Promise<PublicationData[]>;
    get(id: string, signal?: AbortSignal): Promise<PublicationData>;
    publish(version: PublishInputData["version"], signal?: AbortSignal): Promise<PublicationData>;
    retry(id: string, signal?: AbortSignal): Promise<PublicationData>;
};
/** Only a server-selected, successful Scalar Registry destination can become a clickable link. */
declare function scalarRegistryUrl(value: string | null | undefined): string | null;

/** The Scalar entry point this component drives. Structural — we never import the package. */
type ApiReferenceFactory = (selectorOrElement: string | HTMLElement, configuration: Record<string, unknown>) => unknown;
/** The default CDN source. Exported so a host can pin or re-host from it. */
declare const SCALAR_CDN_URL = "https://cdn.jsdelivr.net/npm/@scalar/api-reference@1.65.1/dist/browser/standalone.js";
/** A lazy loader resolving a factory (the flagship code-splits its patched local Scalar). */
type ApiReferenceLoader = () => Promise<ApiReferenceFactory>;
type ApiReferenceProps = {
    /** The OpenAPI document URL — typically the host's own `beam/openapi.json` (ADR-0211). */
    specUrl: string;
    /**
     * Injected renderer factory. Supply it (from a host-installed `@scalar/api-reference`) and the
     * component never touches the network for its renderer — the air-gapped / CSP-strict path.
     */
    createApiReference?: ApiReferenceFactory;
    /** Where to load the renderer from when no factory is injected. Defaults to {@link SCALAR_CDN_URL}. */
    scriptUrl?: string;
    /** Renderer theme name. Defaults to `default` — a renderer preset, not a beam palette. */
    theme?: string;
    /** Host theme CSS (fonts, accent colors). The package contributes no palette of its own. */
    customCss?: string;
    /** Keep the MCP-layer curation. Default `true`; set `false` to let the renderer show it. */
    hideMcpLayer?: boolean;
    /** Escape hatch: extra renderer configuration, shallow-merged last. */
    configuration?: Record<string, unknown>;
    /** Called when the renderer cannot be loaded, so a host can log or swap in a fallback. */
    onError?: (error: unknown) => void;
    /** A successful, server-selected Registry link. Explicit null suppresses link discovery. */
    registryUrl?: string | null;
    /** Optional server-policy endpoint. configureDocs() supplies the package endpoint. */
    registryLinkEndpoint?: string | null;
    /** Decoded-JSON transport used only for the Registry link, never for the Scalar renderer. */
    transport?: DocsTransport;
    className?: string;
    style?: CSSProperties;
};
declare function ApiReference({ specUrl, createApiReference, scriptUrl, theme, customCss, hideMcpLayer, configuration, onError, registryUrl, registryLinkEndpoint, transport, className, style, }: ApiReferenceProps): react.JSX.Element;

declare function DocsLayout({ nav, linkComponent, currentHref, slots, classNames, page, children }: ChromeProps): react.JSX.Element;
declare function docsNavKinds(): RealmNavKinds;

/**
 * `DocsBreadcrumb` — the trail `DocsLayout` draws above a page by default: each ancestor of the current page in the
 * realm's navigation tree, then the page itself, unlinked (`aria-current="page"`).
 *
 * It walks the WHOLE tree the layout receives (`nav.items`), not the rail's items: the rail keeps only the current
 * section's children, so it no longer holds the section a trail starts from. Reading the same tree as the rail means
 * the two cannot disagree, and no data crosses the wire for it (owner-review-20261112 07; the flagship's own
 * breadcrumb went when its page was deleted on 2026-08-31).
 *
 * An href-less heading (ADR-0213 §8's nav group) is a crumb without a link. The site's home (`/`) is left out: the
 * header already links it. A page with no ancestor in the tree, such as the docs root itself, draws no trail.
 * Sibling switchers on each crumb (the old flagship component's `@schemastud/breadcrumb`) are a follow-up.
 */
declare function DocsBreadcrumb({ items, currentHref, linkComponent, className, }: {
    items: RealmNavNode[];
    currentHref?: string;
    linkComponent?: LinkComponent$1;
    className?: string;
}): react.JSX.Element | null;
/**
 * The path from the tree's top to the page at `currentHref`: the node whose href IS the URL (`endsOnPage`), or failing
 * that the deepest node whose href prefixes it, so a page the nav does not list still shows the section it sits in.
 * The home node is dropped.
 */
declare function docsTrail(items: RealmNavNode[], currentHref: string | undefined): {
    trail: RealmNavNode[];
    endsOnPage: boolean;
};

type PhpApiReferenceProps = {
    /** Base of the PHP API ops (`{base}/php-api-index`, `{base}/php-api-symbol`). Defaults to `configureDocs({ phpApiEndpoint })`; null renders nothing. */
    endpoint?: string | null;
    transport?: DocsTransport;
    className?: string;
};
/** The query parameter that names the open symbol (`/docs/php?symbol=Vendor\Package\Thing`). */
declare const PHP_API_SYMBOL_PARAM = "symbol";
declare const PHP_API_CSS = "\n.beam-php-api { display: grid; grid-template-columns: minmax(14rem, 18rem) minmax(0, 1fr); gap: 2rem; align-items: start; }\n@media (max-width: 48rem) { .beam-php-api { grid-template-columns: minmax(0, 1fr); } }\n.beam-php-api-rail { position: sticky; top: 1rem; max-height: calc(100vh - 2rem); overflow: auto; font-size: 0.875rem; }\n.beam-php-api-filter { width: 100%; box-sizing: border-box; margin-bottom: 0.75rem; padding: 0.375rem 0.5rem; font: inherit; border: 1px solid var(--border, currentColor); border-radius: var(--radius, 0.375rem); background: transparent; color: inherit; }\n.beam-php-api-matches { margin: 0; padding: 0; list-style: none; }\n.beam-php-api-matches li { padding-block: 0.125rem; }\n.beam-php-api-track { margin: 0.75rem 0 0.25rem; font-weight: 650; }\n.beam-php-api-group { margin: 0; }\n.beam-php-api-header { display: flex; width: 100%; gap: 0.25rem; padding: 0.125rem 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }\n.beam-php-api-item { display: block; padding: 0.125rem 0 0.125rem 1rem; }\n.beam-php-api-item[aria-current=\"page\"], .beam-php-api-matches a[aria-current=\"page\"] { font-weight: 650; }\n.beam-php-api-namespace { color: var(--muted-foreground, GrayText); overflow-wrap: anywhere; }\n.beam-php-api-kind { display: inline-block; margin-inline-end: 0.5rem; padding: 0 0.375rem; border: 1px solid var(--border, currentColor); border-radius: 999px; font-size: 0.75rem; font-weight: 500; text-transform: lowercase; vertical-align: middle; }\n.beam-php-api-symbol h2 { margin-top: 0; overflow-wrap: anywhere; }\n.beam-php-api-signature { margin: 0 0 1rem; padding: 0.5rem 0.75rem; overflow-x: auto; border-radius: var(--radius, 0.375rem); background: var(--muted, rgba(127,127,127,0.08)); font-family: var(--font-mono, ui-monospace, monospace); font-size: 0.875rem; white-space: pre-wrap; overflow-wrap: anywhere; }\n.beam-php-api-section h3 { margin: 1.5rem 0 0.5rem; font-size: 1rem; }\n.beam-php-api-member { margin: 0 0 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border, rgba(127,127,127,0.25)); }\n.beam-php-api-member:last-child { border-bottom: 0; }\n.beam-php-api-flag { margin-inline-start: 0.5rem; color: var(--muted-foreground, GrayText); font-size: 0.8125rem; }\n.beam-php-api-more > summary { cursor: pointer; color: var(--muted-foreground, GrayText); font-size: 0.875rem; }\n.beam-php-api-tags { margin: 0.5rem 0 0; padding-inline-start: 1.25rem; font-size: 0.875rem; }\n.beam-php-api-links { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; }\n.beam-php-api-note { color: var(--muted-foreground, GrayText); }\n";
/** The index op's answer, or null when it is not the declared shape. */
declare function readPhpApiIndex(raw: unknown): PhpApiIndexData | null;
/** The symbol op's answer for `fqn`, or null when it is not the declared shape (or another symbol's). */
declare function readPhpApiSymbol(raw: unknown, fqn: string): PhpApiSymbolData | null;
declare function phpApiIndexUrl(base: string): string;
declare function phpApiSymbolUrl(base: string, fqn: string): string;
/** The linkable href of a symbol: the current page with `?symbol=`. One spelling, so the rail can match it. */
declare function symbolHref(fqn: string): string;
/**
 * `PhpApiReference` — the browsable PHP API reference (php-api-reference slice 3, PRD §3), the component the seeded
 * `docs-php-api` page places (`<PhpApiReference />`). It reads the generated artifact through laravel-beam-docs'
 * `php-api-index` and `php-api-symbol` ops, which answer 404 whenever the surface is off for this reader; then it
 * renders nothing, as the server's gate is the only gate.
 *
 * - **Rail:** package → namespace tree (`@schemastud/nav` `ExpandableNav`, as `RegistryIndexNav` draws its tree) with a
 *   client-side filter over the whole symbol index.
 * - **Symbol:** signature, the docblock's first paragraph with the rest behind an expander, members, inherited members
 *   (with an abstract requirement and an alias's original shown), implementers and `@see` links. A link is drawn only
 *   to a symbol this index publishes; any other name is plain code.
 * - **URL state:** `?symbol=` via the History API, so a symbol is linkable and back/forward follow; no beam-ux route.
 * - **Prose:** escaped Markdown ({@link Paragraph}); raw HTML and unsafe link schemes never render.
 */
declare function PhpApiReference({ endpoint, transport, className }: PhpApiReferenceProps): react.JSX.Element | null;

/**
 * `url` when it is safe to put in an `href`, else null:
 * `http:`, `https:`, `mailto:`, or a same-origin path (`/…` but not `//…`), fragment (`#…`) or query (`?…`).
 * Anything carrying a control character, whitespace or a backslash is refused outright, which closes the
 * obfuscated forms (`java\tscript:`, ` javascript:`, `/\evil`), and every other scheme (`javascript:`,
 * `data:`, `vbscript:`, `file:`, …) is refused whatever its case.
 */
declare function safeHref(url: string): string | null;

/** The `kind` laravel-beam-docs' `RegistryIndexNavNode` ships under (`beam.docs.registries.nav.widget` = `index`). */
declare const REGISTRY_INDEX_KIND = "beam-docs/registry-index";
/**
 * The node as it arrives: a nav node whose `index` is laravel-beam-docs' `RegistryIndexData` (generated, never
 * re-typed here). `index` is optional because a node is read off the wire, and a node without one draws nothing.
 */
type RegistryIndexNavNode = RealmNavNode & {
    index?: RegistryIndexData | null;
};
/**
 * `RegistryIndexNav` — the registry reference as one widget (docs-feedback ticket 07), the component beam-docs maps
 * `beam-docs/registry-index` to in `<RealmNav kinds>`.
 *
 * Two parts, both over the server's {@link RegistryIndexData}:
 *
 *  - a search (`@schemastud/combobox`) that jumps to any root by name: a root this host serves navigates; one it does
 *    not (not available, unpublished, exempt) opens its place in the tree instead, because its only link is the deep-link
 *    route, which answers JSON rather than a page;
 *  - a tree (`@schemastud/nav` `ExpandableNav`): configured headings are tracks, clusters are disclosures that start
 *    collapsed except the one holding the current page, and a cluster inside a cluster nests one level under its page.
 *
 * Availability is the server's value, drawn, never re-derived: an unserved root is a plain row carrying the server's
 * note ("not available on this host") and is skipped by Tab, since it goes nowhere.
 *
 * Like the rest of the docs chrome, its rules are an injected sheet ({@link REGISTRY_INDEX_CSS}) and its classes are
 * the package's own, because a host's Tailwind does not scan this bundle.
 */
declare function RegistryIndexNav({ node, linkComponent, currentHref }: RealmNavKindProps): react.JSX.Element | null;

/**
 * The registry index widget's rules (docs-feedback ticket 07), injected at render like {@link DOCS_LAYOUT_CSS} and for
 * the same reason: a host's Tailwind does not scan this bundle, so a utility class here would be a name with no rule.
 *
 * `@schemastud/combobox` writes a few utility classes of its own inside its popover (`bg-accent` on the active option,
 * `border-b` on the input row). They are matched here by structure and by those class NAMES, which are in the DOM
 * whether or not the host emitted a rule for them, so the keyboard highlight shows on every host.
 *
 * Ink is the docs token family: names at --beam-ink-70 (the rail's 4.5:1 choice), and an unserved root's note is the
 * same ink in a smaller, italic face rather than a fainter one, so "not available on this host" stays legible.
 */
declare const REGISTRY_INDEX_CSS = "\n.beam-registry-index { display: flex; flex-direction: column; gap: 0.5rem; margin: 0.25rem 0 0.5rem; }\n.beam-registry-index-search { position: relative; }\n.beam-registry-index-trigger { display: flex; width: 100%; align-items: center; gap: 0.5rem; padding: 0.375rem 0.625rem;\n  border: 1px solid var(--beam-border, var(--beam-line)); border-radius: var(--beam-radius, 0.5rem);\n  background: var(--beam-paper-raised, var(--beam-paper)); color: var(--beam-ink-70); font: inherit; font-size: 12.5px; cursor: pointer; text-align: left; }\n.beam-registry-index-trigger:hover { color: var(--beam-fg, var(--beam-ink)); }\n.beam-registry-index-trigger:focus-visible, .beam-registry-index-header:focus-visible, .beam-registry-index-link:focus-visible,\n.beam-registry-index-input:focus-visible, .beam-registry-index-root:focus { outline: 2px solid var(--beam-fg, var(--beam-ink)); outline-offset: 1px; }\n.beam-registry-index-trigger > span:nth-child(2) { flex: 1; }\n.beam-registry-index-count { font-size: 11px; font-variant-numeric: tabular-nums; opacity: 0.8; }\n.beam-registry-index-popover { position: absolute; z-index: 40; top: calc(100% + 0.25rem); left: 0; right: 0; box-sizing: border-box;\n  border: 1px solid var(--beam-border, var(--beam-line)); border-radius: var(--beam-radius, 0.5rem);\n  background: var(--beam-paper-raised, var(--beam-paper)); box-shadow: 0 8px 24px rgb(0 0 0 / 0.14); }\n.beam-registry-index-popover > div:first-child { padding: 0.375rem; border-bottom: 1px solid var(--beam-border, var(--beam-line)); }\n.beam-registry-index-input { width: 100%; box-sizing: border-box; padding: 0.375rem 0.5rem; font: inherit; font-size: 13px;\n  border: 1px solid var(--beam-border, var(--beam-line)); border-radius: calc(var(--beam-radius, 0.5rem) - 2px);\n  background: var(--beam-paper); color: var(--beam-fg, var(--beam-ink)); }\n.beam-registry-index-results { max-height: 20rem; overflow-y: auto; padding: 0.25rem; }\n.beam-registry-index-results > div { padding: 0.5rem; font-size: 12.5px; color: var(--beam-ink-70); }\n.beam-registry-index-results [role='option'] { display: flex; width: 100%; gap: 0.375rem; align-items: flex-start; padding: 0.375rem 0.5rem;\n  border: 0; border-radius: calc(var(--beam-radius, 0.5rem) - 2px); background: none; color: var(--beam-fg, var(--beam-ink));\n  font: inherit; font-size: 12.5px; text-align: left; cursor: pointer; }\n.beam-registry-index-results [role='option'].bg-accent { background: var(--beam-line, rgb(127 127 127 / 0.16)); }\n.beam-registry-index-results [role='option'] > span:first-child { width: 0.75rem; flex: none; }\n.beam-registry-index-results [role='option'] > span:last-child { min-width: 0; flex: 1; }\n.beam-registry-index-results [role='option'] > span:last-child > span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.beam-registry-index-results [role='option'] > span:last-child > span + span { font-size: 11px; color: var(--beam-ink-70); }\n.beam-registry-index-tree { display: flex; flex-direction: column; gap: 0.5rem; }\n.beam-registry-index-track-label { margin: 0.25rem 0 0.125rem; padding: 0 0.625rem; font-size: 10px; font-weight: 500;\n  letter-spacing: 0.1em; text-transform: uppercase; color: var(--beam-ink-70); }\n.beam-registry-index-track-label:empty { display: none; }\n.beam-registry-index-header { display: flex; width: 100%; align-items: center; gap: 0.375rem; padding: 0.3rem 0.625rem; border: 0;\n  border-radius: calc(var(--beam-radius, 0.5rem) - 2px); background: none; color: var(--beam-fg, var(--beam-ink));\n  font: inherit; font-size: 13px; text-align: left; cursor: pointer; }\n.beam-registry-index-header:hover { background: var(--beam-line, rgb(127 127 127 / 0.12)); }\n.beam-registry-index-chevron { opacity: 0.7; }\n.beam-registry-index-panel { padding-left: 1.4rem; }\n.beam-registry-index-item { padding: 0.0625rem 0; }\n.beam-registry-index-children { padding-left: 0.75rem; border-left: 1px solid var(--beam-border, var(--beam-line)); margin-left: 0.25rem; }\n.beam-registry-index-link, .beam-registry-index-root { display: block; padding: 0.2rem 0.5rem; border-radius: calc(var(--beam-radius, 0.5rem) - 2px);\n  font-size: 12.5px; text-decoration: none; overflow-wrap: break-word; }\n.beam-registry-index-link { color: var(--beam-ink-70); }\n.beam-registry-index-link:hover { color: var(--beam-fg, var(--beam-ink)); }\n.beam-registry-index-link[data-active='true'] { color: var(--beam-fg, var(--beam-ink)); font-weight: 600; }\n.beam-registry-index-root { color: var(--beam-ink-70); cursor: default; }\n.beam-registry-index-root[data-revealed] { background: var(--beam-line, rgb(127 127 127 / 0.16)); }\n.beam-registry-index-name { font-family: var(--beam-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11.5px; }\n.beam-registry-index-note { display: block; font-size: 11px; font-style: italic; }\n.beam-registry-index-root[data-availability] .beam-registry-index-name { text-decoration: line-through dotted; text-decoration-thickness: 1px; }\n.beam-registry-index-root[data-availability='exempt'] .beam-registry-index-name { text-decoration: none; }\n";

type LinkComponent = NonNullable<ChromeProps['linkComponent']>;
/**
 * The packaged docs header (docs-walkthrough DM4, DOC-7), drawn from the server's `DocsChromeData` so no host spells one:
 * the product's mark and name (linking the docs home), the root's surfaces, Back to the product's site page, and the
 * product switcher. Search and the appearance toggle are slots that DOCS-14 and DOCS-13 fill; `headerActions` is the one
 * hole a host keeps, for author-only controls. Under 60rem a menu button opens the rail as a drawer.
 */
declare function DocsHeader({ chrome, currentHref, slots, linkComponent, drawerOpen, onToggleDrawer, }: {
    chrome: DocsChromeData;
    currentHref?: string;
    slots?: ChromeSlots;
    linkComponent?: LinkComponent;
    drawerOpen: boolean;
    onToggleDrawer: () => void;
}): react.JSX.Element;

/**
 * The docs product switcher (docs-walkthrough DOC-16, C-6): one packaged control, fed by `DocsChromeData.related`, that
 * replaces each host's hand "Beam" pill.
 *
 * One disclosure contract. A click toggles; a hover only PREVIEWS, and the preview never flips the state a click will
 * flip, so the click that follows a hover leaves it open (the hand pill closed there, shots 40/41). Escape and a pointer
 * landing outside dismiss it. Each product shows its brand tagline, its site and its docs.
 */
declare function ProductSwitcher({ related, className }: {
    related: DocsRelatedData[];
    className?: string;
}): react.JSX.Element | null;

declare const DOCS_LAYOUT_CSS = "\n.beam-docs { display: flex; min-height: 100vh; flex-direction: column; }\n.beam-docs-body {\n  margin-inline: auto;\n  display: flex;\n  width: 100%;\n  max-width: var(--beam-docs-width, 80rem);\n  flex: 1 1 auto;\n  gap: var(--beam-docs-gap, 2.5rem);\n  padding-inline: var(--beam-gutter, 1.5rem);\n  padding-block: var(--beam-docs-pad, 2.5rem);\n}\n.beam-docs-rail { width: var(--beam-docs-rail, 14rem); flex: none; }\n.beam-docs-main { min-width: 0; flex: 1 1 auto; overflow-wrap: break-word; }\n\n/* The page never scrolls sideways (integrator 08:33Z, DOCS-13): a long URL or identifier in inline code breaks, and a\n   code block or table that cannot fit scrolls inside itself, at desktop and at 390px. */\n.beam-docs-main :not(pre) > code { overflow-wrap: anywhere; }\n.beam-docs-main pre { max-width: 100%; overflow-x: auto; }\n.beam-docs-main table { display: block; max-width: 100%; overflow-x: auto; }\n.beam-docs-aside { width: var(--beam-docs-aside, 14rem); flex: none; }\n\n/* The packaged trail (owner-review-20261112 07): one wrapping row, a separator drawn between crumbs, no colour named. */\n.beam-docs-breadcrumb { margin-block-end: var(--beam-docs-breadcrumb-gap, 1.5rem); font-size: 0.875rem; }\n.beam-docs-breadcrumb ol { display: flex; flex-wrap: wrap; align-items: center; gap: 0.375rem; margin: 0; padding: 0; list-style: none; }\n.beam-docs-breadcrumb li { display: inline-flex; align-items: center; gap: 0.375rem; min-width: 0; }\n.beam-docs-breadcrumb li + li::before { content: '/'; opacity: 0.5; }\n.beam-docs-breadcrumb [aria-current='page'] { font-weight: 500; }\n\n/* The two side columns are the first thing to go on a narrow viewport: a rail and an on-this-page\n   column beside a reading measure is three columns in the width of one. The rail's content is still\n   reachable \u2014 it is the same projection the site nav renders from (ADR-0210 \u00A75, one payload). */\n@media (max-width: 80rem) { .beam-docs-aside { display: none; } }\n@media (max-width: 60rem) { .beam-docs-rail { display: none; } }\n\n/* A SpreadTemplate entry is a whole application rather than an article (the API reference, the MCP\n   catalogue) and brings its own sidebar and search, so the layout gives it the viewport instead of a\n   main column between the rail and the on-this-page column. `data-beam-full-bleed` only escapes the\n   reading measure; without this, Scalar rendered into ~41rem on every host but the flagship, which\n   carried the rule itself (beam-docs-satellite ticket 54 \u00A73). */\n.beam-docs:has(.beam-tpl-spread) .beam-docs-body {\n  max-width: none;\n  padding-inline: 0;\n  padding-block: 0;\n  gap: 0;\n}\n.beam-docs:has(.beam-tpl-spread) .beam-docs-rail,\n.beam-docs:has(.beam-tpl-spread) .beam-docs-aside { display: none; }\n\n/* The packaged header (DOCS-12, DM4). Structure only; colours come from the defined --beam-* tokens or the host hooks,\n   so DOCS-13's theme values reach it without a second rule. It wraps rather than scrolls at 390px (DOC-8). */\n.beam-docs-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: var(--beam-docs-header-gap, 0.75rem 1.5rem);\n  padding: var(--beam-docs-header-pad, 0.75rem var(--beam-gutter, 1.5rem));\n  border-bottom: 1px solid var(--beam-border, var(--beam-line));\n}\n.beam-docs-brand { display: inline-flex; align-items: center; gap: 0.5rem; font-weight: 600; text-decoration: none; color: inherit; }\n.beam-docs-brand img { height: 1.375rem; width: auto; }\n.beam-docs-surfaces { display: flex; flex-wrap: wrap; gap: 1rem; }\n.beam-docs-surfaces a { text-decoration: none; color: inherit; opacity: 0.75; }\n.beam-docs-surfaces a[aria-current='page'] { opacity: 1; font-weight: 600; }\n.beam-docs-header-end { margin-left: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }\n.beam-docs-back { text-decoration: none; color: inherit; opacity: 0.75; white-space: nowrap; }\n.beam-docs-drawer-toggle { display: none; background: none; border: 0; color: inherit; font: inherit; cursor: pointer; }\n\n/* The product switcher (DOC-16): a panel under its trigger, above the page. */\n.beam-docs-switcher { position: relative; }\n.beam-docs-switcher > button { background: none; border: 1px solid var(--beam-border, var(--beam-line)); border-radius: var(--beam-radius, 0.5rem); color: inherit; font: inherit; padding: 0.25rem 0.75rem; cursor: pointer; }\n.beam-docs-switcher-panel {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 0.5rem);\n  z-index: 30;\n  width: min(18rem, calc(100vw - 2rem));\n  padding: 0.75rem;\n  border: 1px solid var(--beam-border, var(--beam-line));\n  border-radius: var(--beam-radius, 0.5rem);\n  background: var(--beam-paper-raised, Canvas);\n}\n.beam-docs-switcher-item { display: flex; flex-direction: column; gap: 0.25rem; }\n.beam-docs-switcher-item p { margin: 0; opacity: 0.75; }\n\n/* Under 60rem the rail is a drawer the header's menu button opens (DOC-8), not a vanished column. */\n@media (max-width: 60rem) {\n  .beam-docs-drawer-toggle { display: inline-flex; }\n  .beam-docs[data-drawer-open] .beam-docs-rail {\n    display: block;\n    position: fixed;\n    inset: 0 auto 0 0;\n    z-index: 40;\n    width: min(20rem, 85vw);\n    overflow-y: auto;\n    padding: 1rem;\n    background: var(--beam-paper, Canvas);\n    border-right: 1px solid var(--beam-border, var(--beam-line));\n  }\n}\n\n/* The packaged search box (DOCS-14): a field in the header and a results panel under it. Colours are tokens. */\n.beam-docs-search { position: relative; }\n.beam-docs-search input {\n  width: min(16rem, 60vw);\n  padding: 0.25rem 0.625rem;\n  border: 1px solid var(--beam-border, var(--beam-line));\n  border-radius: var(--beam-radius, 0.5rem);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n}\n.beam-docs-search-results {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 0.5rem);\n  z-index: 30;\n  width: min(26rem, calc(100vw - 2rem));\n  max-height: 70vh;\n  overflow-y: auto;\n  padding: 0.5rem;\n  border: 1px solid var(--beam-border, var(--beam-line));\n  border-radius: var(--beam-radius, 0.5rem);\n  background: var(--beam-paper-raised, Canvas);\n}\n.beam-docs-search-results a { display: block; padding: 0.5rem; text-decoration: none; color: inherit; border-radius: var(--beam-radius, 0.5rem); }\n.beam-docs-search-results a small { display: block; opacity: 0.65; }\n.beam-docs-search-results a p { margin: 0.25rem 0 0; opacity: 0.75; }\n\n/* DOCS-13 (DM5): the docs read ONE token family. The rail, header and body take their ink from --beam-* (which flips\n   under .dark), never a host's dark-rail --sidebar-* ink, which drew the invisible rail of shots 23/35. */\n.beam-docs { color: var(--beam-fg, var(--beam-ink)); background: var(--beam-paper); }\n/* --beam-ink-70, not --beam-ink-muted: 5.87:1 on --beam-paper in light and 7.69:1 in dark (ink-muted is 3.19 in light),\n   so rail links clear DOC-8's 4.5:1 in both schemes; no host hook sits in front of it. */\n.beam-docs-rail a { color: var(--beam-ink-70); }\n.beam-docs-rail a:hover { color: var(--beam-fg, var(--beam-ink)); }\n.beam-docs-rail a[aria-current='page'], .beam-docs-rail a[data-active='true'] { color: var(--beam-fg, var(--beam-ink)); font-weight: 600; }\n/* tutorial-dx 09 (browser check): RealmNav paints an active row with the host sidebar's bg-sidebar-accent, a dark-sidebar\n   token that put the ink above at 1.06:1 on the docs page. The rail's current row takes a wash of its own ink instead. */\n.beam-docs-rail a[aria-current='page'], .beam-docs-rail a[data-active='true'] { background-color: color-mix(in srgb, var(--beam-fg, var(--beam-ink)) 8%, transparent); }\n/* tutorial-dx 09b: the group and zone labels are not links, so the rule above left them in the host's --sidebar-* ink\n   at 55% and 80%: nearly invisible on a docs page. They take the same --beam-ink-70 as the rail's links. */\n.beam-docs-rail .beam-nav-label, .beam-docs-rail .beam-nav-zone-label { color: var(--beam-ink-70); }\n.beam-docs-appearance { background: none; border: 1px solid var(--beam-border, var(--beam-line)); border-radius: var(--beam-radius, 0.5rem); color: inherit; font: inherit; padding: 0.25rem 0.5rem; cursor: pointer; }\n\n/* A reference on a spread page fills the viewport under the header (it was each host's wrapper's job, DOCS-13). */\n.beam-tpl-spread [data-beam-ux-api-reference] { height: calc(100vh - var(--beam-docs-header-height, 3.25rem)); }\n";

type DocsConfig = {
    /** Set null to disable Registry-link requests. Server policy still decides whether to return a link. */
    registryLinkEndpoint?: string | null;
    transport?: DocsTransport;
    layout?: ChromeComponent;
    /** `docs.search` (DOCS-14, DM6). Null turns the packaged header's search box off; a host `search` slot replaces it. */
    searchEndpoint?: string | null;
    /** The host's ONE Scalar lever (DM5): a factory, or a lazy loader (e.g. the flagship's code-split patched build). */
    createApiReference?: ApiReferenceFactory;
    loadApiReference?: ApiReferenceLoader;
    /** Base of the registry routes the registrant panel reads (`{base}/{root}/registrants`). Null turns the panel off. */
    registriesEndpoint?: string | null;
    /**
     * Base of the PHP API reference's reads (`{base}/php-api-index`, `{base}/php-api-symbol`, php-api-reference slice 3).
     * Default `/beam/docs`, where laravel-beam-docs mounts them. Null renders `<PhpApiReference />` as nothing.
     */
    phpApiEndpoint?: string | null;
    /**
     * The docs rail's `kind → component` map (docs-feedback ticket 07), merged over the packaged one
     * (`beam-docs/registry-index` → `RegistryIndexNav`). A host entry wins, so a host can redraw a packaged kind.
     */
    navKinds?: RealmNavKinds;
    /** How a rail widget navigates (the registry index's search): e.g. Inertia's `router.visit`. Default: a full load. */
    navigate?: (href: string) => void;
};
/** Call after host entry-page configuration. Explicit invocation survives tree shaking. */
declare function configureDocs(options?: DocsConfig): void;

type DocsPublishingPanelProps = {
    endpoint?: string;
    transport?: DocsTransport;
    pollIntervalMs?: number;
    className?: string;
};
/** Mount only for an authorized operator; the server independently authorizes every request. */
declare function DocsPublishingPanel({ endpoint, transport, pollIntervalMs, className, }: DocsPublishingPanelProps): react.JSX.Element;

type DataExampleProps = {
    /** The example's package-relative path (`docs/registries/examples/<page>/<name>.php`), shown as the PHP pane's label. */
    source?: string;
    /** The two fenced code blocks, PHP then JSON, as the package's `docs:examples` script writes them. */
    children?: ReactNode;
    className?: string;
};
declare const DATA_EXAMPLE_CSS = "\n.beam-docs-data-example { margin-block: 1.5rem; border: 1px solid var(--border, currentColor); border-radius: var(--radius, 0.5rem); overflow: hidden; container-type: inline-size; }\n.beam-docs-data-example-panes { display: grid; grid-template-columns: minmax(0, 1fr); }\n@container (min-width: 60rem) { .beam-docs-data-example-panes { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .beam-docs-data-example-pane + .beam-docs-data-example-pane { border-left: 1px solid var(--border, currentColor); border-top: 0; } }\n.beam-docs-data-example-pane { min-width: 0; display: flex; flex-direction: column; }\n.beam-docs-data-example-pane + .beam-docs-data-example-pane { border-top: 1px solid var(--border, currentColor); }\n.beam-docs-data-example-label { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.25rem 0.75rem; padding: 0.5rem 0.875rem; border-bottom: 1px solid var(--border, currentColor); background: var(--muted, transparent); font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.01em; }\n.beam-docs-data-example-label code { font-weight: 400; color: var(--muted-foreground, GrayText); overflow-wrap: anywhere; background: none; padding: 0; }\n.beam-docs-data-example-body { min-width: 0; max-height: 32rem; overflow: auto; }\n.beam-docs-data-example-body pre { margin: 0 !important; border: 0 !important; border-radius: 0 !important; min-height: 100%; }\n.beam-docs-data-example-note { margin: 0; padding: 0.5rem 0.875rem; border-top: 1px solid var(--border, currentColor); color: var(--muted-foreground, GrayText); font-size: 0.8125rem; }\n";
/**
 * A registry page's data example: the PHP that ran, beside the JSON it returned. Both are generated. The package's
 * `docs:examples` script captures the output and writes them between the page's `data-example` markers, and the
 * package's test suite re-runs the example, so the page can't drift from the code.
 *
 * The two panes sit side by side where the frame itself is wide (a container query, so a docs column stacks them even
 * on a wide screen) and stack otherwise, PHP first. Anything other than exactly two children renders as given, inside
 * the frame, so a hand-placed tag still shows its content.
 */
declare function DataExample({ source, children, className }: DataExampleProps): react.JSX.Element;

type RegistryRegistrantsProps = {
    /** The registry root, dotted, verbatim (`beam.particle.resources`). */
    root: string;
    /** Base of the registry routes. Defaults to `configureDocs({ registriesEndpoint })`; null renders nothing. */
    endpoint?: string | null;
    transport?: DocsTransport;
    className?: string;
};
/**
 * The registrant panel of a registry page. Who registers into a registry depends on what the serving site installs,
 * so the page carries only the root and this asks the site (`GET beam/docs/registries/{root}/registrants`).
 *
 * It always shows the registry's owner and who described it to this site. The per-entry list appears only where the
 * server says the registry records registrants; otherwise the server's one-line note stands in for it. The server
 * filters every read, so an entry the reader may not see is never in the answer and never shown here. A failed or
 * unreadable request renders nothing: the page is what the reader came for.
 */
declare function RegistryRegistrants({ root, endpoint, transport, className }: RegistryRegistrantsProps): react.JSX.Element | null;

export { ApiReference, type ApiReferenceFactory, type ApiReferenceProps, DATA_EXAMPLE_CSS, DOCS_LAYOUT_CSS, DataExample, type DataExampleProps, DocsBreadcrumb, type DocsConfig, DocsHeader, DocsLayout, DocsPublishingPanel, type DocsPublishingPanelProps, type DocsTransport, PHP_API_CSS, PHP_API_SYMBOL_PARAM, PhpApiIndexData, PhpApiReference, type PhpApiReferenceProps, PhpApiSymbolData, ProductSwitcher, PublicationData, REGISTRY_INDEX_CSS, REGISTRY_INDEX_KIND, RegistryIndexData, RegistryIndexNav, type RegistryIndexNavNode, RegistryRegistrants, type RegistryRegistrantsProps, SCALAR_CDN_URL, configureDocs, createDocsPublicationsClient, docsNavKinds, docsTrail, fetchDocs, phpApiIndexUrl, phpApiSymbolUrl, readPhpApiIndex, readPhpApiSymbol, safeHref, scalarRegistryUrl, symbolHref };
