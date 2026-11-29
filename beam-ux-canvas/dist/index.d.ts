import * as react from 'react';

interface ParticleObjectProps {
    /** Source image sampled into points. */
    src: string;
    /** Point tint (hex). */
    tint: string;
    /** Target max points. */
    count?: number;
    /** `true` runs the loop continuously. `false` parks it at rest (see perf hygiene above). */
    animateIdle?: boolean;
    className?: string;
}
declare function ParticleObject({ src, tint, count, animateIdle, className }: ParticleObjectProps): react.JSX.Element;

declare function canWebGl(): boolean;
/**
 * The renderer-swap upgrade point (webgl-overlay → html-in-canvas), stubbed. The HTML-in-Canvas
 * origin trial is Chrome-only + experimental and not shipped, so this is a capability-gated no-op
 * that returns `false` today. When it ships, this flips to a real feature-detect and a host's
 * renderer selection can pick `html-in-canvas` instead — no component-tree change required.
 */
declare function canHtmlInCanvas(): boolean;
/** One-time `prefers-reduced-motion: reduce` read, for effects that only probe on mount. */
declare function prefersReducedMotion(): boolean;
/** Live `prefers-reduced-motion: reduce`, tracked across OS changes. */
declare function usePrefersReducedMotion(): boolean;

export { ParticleObject, type ParticleObjectProps, canHtmlInCanvas, canWebGl, prefersReducedMotion, usePrefersReducedMotion };
