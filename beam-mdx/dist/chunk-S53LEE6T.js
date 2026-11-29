// src/messages.ts
import { createMessages } from "@schemastud/messages";
import { useMessages } from "@schemastud/messages/react";

// messages.default.json
var messages_default_default = {
  version: 1,
  package: "@splicewire/beam-mdx",
  sourceLocale: "en",
  namespace: "splicewire-beam-mdx",
  sharesWith: null,
  messages: {
    "splicewire-beam-mdx::messages.doctor_fail": "Fail",
    "splicewire-beam-mdx::messages.doctor_pass": "Pass",
    "splicewire-beam-mdx::messages.doctor_summary": ":passed passed / :warned warn / :failed failed",
    "splicewire-beam-mdx::messages.doctor_warn": "Warn",
    "splicewire-beam-mdx::messages.draft": "Draft",
    "splicewire-beam-mdx::messages.insert_component": "Insert component",
    "splicewire-beam-mdx::messages.insert_placeholder": "Insert\u2026",
    "splicewire-beam-mdx::messages.kind_guide": "Guide",
    "splicewire-beam-mdx::messages.kind_insight": "Insight",
    "splicewire-beam-mdx::messages.kind_story": "Customer story",
    "splicewire-beam-mdx::messages.not_found_body": "Content \u201C:slug\u201D was not found.",
    "splicewire-beam-mdx::messages.not_found_title": "Not found",
    "splicewire-beam-mdx::messages.receipts": "Receipts",
    "splicewire-beam-mdx::messages.shared_content": "shared content",
    "splicewire-beam-mdx::messages.source_aria": "MDX source"
  }
};

// src/messages.ts
var englishBeamMdxMessages = createMessages(messages_default_default.messages);
var useBeamMdxMessages = () => useMessages(messages_default_default.messages);

export {
  useBeamMdxMessages
};
//# sourceMappingURL=chunk-S53LEE6T.js.map