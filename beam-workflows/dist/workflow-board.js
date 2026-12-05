import {
  workflowProjectionToSteps
} from "./chunk-ZMGPOZBP.js";
import {
  humanizeWorkflowKey,
  useBeamWorkflowsMessages
} from "./chunk-4F7AYU6Y.js";

// src/WorkflowBoard.tsx
import { useState } from "react";
import { Button } from "@schemastud/ui";
import { CardBoard } from "@schemastud/ui/card-board";

// src/transitionIntoPlace.ts
function transitionIntoPlace(projection, toPlace) {
  const into = projection.transitions.filter((t) => t.to.includes(toPlace) && t.from.includes(projection.current));
  const names = [...new Set(into.filter((t) => projection.available.includes(t.name)).map((t) => t.name))];
  if (names.length === 1) return { kind: "apply", transition: names[0] };
  if (names.length > 1) return { kind: "ambiguous", transitions: names };
  const blocked = into.find((t) => t.reason !== null && t.reason !== "");
  return blocked ? { kind: "blocked", transition: blocked.name, reason: blocked.reason } : { kind: "none" };
}

// src/WorkflowBoard.tsx
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function WorkflowBoard(props) {
  if (props.getProjection) return /* @__PURE__ */ jsx(WorkflowAdapterBoard, { ...props });
  const { lanes, cards, getCardKey, getCardLane, getCardLabel, renderCard, onMove, label, className } = props;
  return /* @__PURE__ */ jsx(
    CardBoard,
    {
      lanes,
      cards,
      getCardKey,
      getCardLane,
      getCardLabel,
      renderCard,
      onMove,
      label,
      className
    }
  );
}
function WorkflowAdapterBoard({
  cards,
  getCardKey,
  getCardLabel,
  renderCard,
  label,
  className,
  getProjection,
  onTransition,
  places,
  placeLabel = humanizeWorkflowKey,
  transitionLabel = humanizeWorkflowKey
}) {
  const m = useBeamWorkflowsMessages();
  const [busy, setBusy] = useState(/* @__PURE__ */ new Set());
  const [failures, setFailures] = useState(/* @__PURE__ */ new Map());
  const first = cards[0];
  const lanePlaces = places ?? (first === void 0 ? [] : getProjection(first).places);
  const lanes = workflowProjectionToSteps({ places: [...lanePlaces], current: "" }, { label: placeLabel }).map(
    (step) => ({ key: step.key, title: step.label, label: step.label })
  );
  const onMove = async (card, toPlace) => {
    const move = transitionIntoPlace(getProjection(card), toPlace);
    switch (move.kind) {
      case "apply":
        await onTransition(card, move.transition);
        return true;
      case "blocked":
        return { refused: move.reason };
      case "ambiguous":
        return {
          refused: m.t("splicewire-beam-workflows::messages.board_choose_one", {
            transitions: move.transitions.map(transitionLabel).join(", ")
          })
        };
      case "none":
        return { refused: m.t("splicewire-beam-workflows::messages.board_no_transition") };
    }
  };
  const run = async (card, transition) => {
    const key = getCardKey(card);
    if (busy.has(key)) return;
    setBusy((s) => new Set(s).add(key));
    setFailures((f) => without(f, key));
    try {
      await onTransition(card, transition);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "";
      const name = transitionLabel(transition);
      const said = reason ? m.t("splicewire-beam-workflows::messages.board_transition_failed", { transition: name, reason }) : m.t("splicewire-beam-workflows::messages.board_transition_failed_no_reason", { transition: name });
      setFailures((f) => new Map(f).set(key, said));
    } finally {
      setBusy((s) => {
        const next = new Set(s);
        next.delete(key);
        return next;
      });
    }
  };
  const renderWorkflowCard = (card) => {
    const key = getCardKey(card);
    const available = [...new Set(getProjection(card).available)];
    const failure = failures.get(key);
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      renderCard(card),
      available.length > 0 && /* @__PURE__ */ jsx(
        "div",
        {
          role: "group",
          "aria-label": m.t("splicewire-beam-workflows::messages.board_transitions", { card: getCardLabel(card) }),
          className: "mt-2 flex flex-wrap gap-1.5",
          children: available.map((name) => /* @__PURE__ */ jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              "aria-disabled": busy.has(key) || void 0,
              onClick: () => void run(card, name),
              children: transitionLabel(name)
            },
            name
          ))
        }
      ),
      failure && /* @__PURE__ */ jsx("p", { role: "alert", className: "mt-1.5 text-xs text-destructive", children: failure })
    ] });
  };
  return /* @__PURE__ */ jsx(
    CardBoard,
    {
      lanes,
      cards,
      getCardKey,
      getCardLane: (card) => getProjection(card).current,
      getCardLabel,
      renderCard: renderWorkflowCard,
      onMove,
      label,
      className
    }
  );
}
function without(map, key) {
  const next = new Map(map);
  next.delete(key);
  return next;
}
export {
  WorkflowBoard,
  transitionIntoPlace
};
//# sourceMappingURL=workflow-board.js.map