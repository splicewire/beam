import * as react from 'react';
import { ReactNode } from 'react';
import { CardBoardLane, CardBoardProps } from '@schemastud/ui/card-board';
import { WorkflowProjectionData } from '@splicewire/beam-resources/types/workflows';

/**
 * A workflow board (owner-review-20261112 ticket 47), built on the card board of `@schemastud/ui/card-board`.
 *
 * Without an adapter it is that board with the caller's lanes, cards and `onMove`. With the workflow adapter (the
 * caller passes `getProjection` and `onTransition` instead) the lanes are the workflow's places, through ticket 30's
 * `workflowProjectionToSteps`, and each card sits in its subject's current place. Moving a card applies the one
 * available transition into that place (`transitionIntoPlace`); otherwise the move is refused with the backend's
 * reason and the card goes back. Every card also offers its available transitions as buttons, so nothing needs
 * dragging. The caller owns `cards`: after `onTransition` resolves, the caller's new projection moves the card.
 *
 * Its own subpath (`@splicewire/beam-workflows/workflow-board`), because the card board's drag needs `@dnd-kit/core`,
 * an optional peer, and `@schemastud/ui` at c6b98762 or later.
 */
interface WorkflowBoardCommonProps<S> {
    cards: readonly S[];
    getCardKey: (card: S) => string;
    /** The card's name as plain text, for its controls and announcements. */
    getCardLabel: (card: S) => string;
    renderCard: (card: S) => ReactNode;
    /** The accessible name of the board. */
    label?: string;
    className?: string;
}
/** Without an adapter: the caller's lanes and `onMove`, as on the card board. */
interface WorkflowBoardPlainProps<S> extends WorkflowBoardCommonProps<S> {
    lanes: readonly CardBoardLane[];
    getCardLane: (card: S) => string;
    onMove: CardBoardProps<S>['onMove'];
    getProjection?: never;
    onTransition?: never;
}
/** With the workflow adapter: lanes and moves come from each subject's workflow projection. */
interface WorkflowBoardWorkflowProps<S> extends WorkflowBoardCommonProps<S> {
    getProjection: (card: S) => Pick<WorkflowProjectionData, 'places' | 'transitions' | 'current' | 'available'>;
    /** Applies a transition to the subject. A rejection refuses the move, with the error's message as the reason. */
    onTransition: (card: S, transition: string) => void | Promise<void>;
    /** The lanes' places, in order; the first card's projection places by default. */
    places?: readonly string[];
    /** A place's label; the humanized place key by default. */
    placeLabel?: (place: string) => string;
    /** A transition's label; the humanized transition name by default. */
    transitionLabel?: (transition: string) => string;
    lanes?: never;
    getCardLane?: never;
    onMove?: never;
}
type WorkflowBoardProps<S> = WorkflowBoardPlainProps<S> | WorkflowBoardWorkflowProps<S>;
declare function WorkflowBoard<S>(props: WorkflowBoardProps<S>): react.JSX.Element;

/**
 * The move rule of the workflow board (owner-review-20261112 ticket 47): what dropping a subject's card on a place's
 * lane means, read from the subject's own projection. Pure, so the board and a test read the same rule.
 *
 * - Exactly one available transition out of the current place leads into the target place: apply it.
 * - More than one does: nothing is guessed. The move is refused, and the card's own transition buttons pick one.
 * - None does: the move is refused. A transition that leads there but is not available carries the backend's reason
 *   (the server sets `reason` only for a refused move), and that reason is the refusal; otherwise there is no reason.
 */
type PlaceMove = {
    kind: 'apply';
    transition: string;
} | {
    kind: 'ambiguous';
    transitions: string[];
} | {
    kind: 'blocked';
    transition: string;
    reason: string;
} | {
    kind: 'none';
};
declare function transitionIntoPlace(projection: Pick<WorkflowProjectionData, 'transitions' | 'current' | 'available'>, toPlace: string): PlaceMove;

export { type PlaceMove, WorkflowBoard, type WorkflowBoardPlainProps, type WorkflowBoardProps, type WorkflowBoardWorkflowProps, transitionIntoPlace };
