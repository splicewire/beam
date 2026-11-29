// src/humanizeWorkflowKey.ts
function humanizeWorkflowKey(key) {
  const spaced = key.replace(/[_.-]+/g, " ").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

// src/messages.ts
import { createMessages } from "@schemastud/messages";
import { useMessages } from "@schemastud/messages/react";
import catalog from "@splicewire/beam-workflows/messages.js";
var englishBeamWorkflowsMessages = createMessages(catalog.messages);
var useBeamWorkflowsMessages = () => useMessages(catalog.messages);

export {
  englishBeamWorkflowsMessages,
  useBeamWorkflowsMessages,
  humanizeWorkflowKey
};
//# sourceMappingURL=chunk-4F7AYU6Y.js.map