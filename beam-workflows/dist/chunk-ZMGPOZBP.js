import {
  humanizeWorkflowKey
} from "./chunk-4F7AYU6Y.js";

// src/workflowSteps.ts
function workflowProjectionToSteps(projection, options = {}) {
  const at = projection.places.indexOf(projection.current);
  return projection.places.map((place, index) => ({
    key: place,
    label: options.label ? options.label(place) : humanizeWorkflowKey(place),
    summary: options.summary?.(place),
    status: at < 0 || index > at ? "upcoming" : index === at ? "current" : "done",
    body: options.body?.(place),
    wire: options.wire?.(place)
  }));
}

export {
  workflowProjectionToSteps
};
//# sourceMappingURL=chunk-ZMGPOZBP.js.map