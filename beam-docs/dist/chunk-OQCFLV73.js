import {
  DocsPublishingPanel,
  useBeamDocsMessages
} from "./chunk-SG3CULJL.js";

// src/pages/DocsPublishingPage.tsx
import { Head } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
function DocsPublishingPage({ publicationsEndpoint, docsUrl }) {
  const m = useBeamDocsMessages();
  const back = docsUrl?.startsWith("/") && !docsUrl.startsWith("//") ? docsUrl : null;
  return /* @__PURE__ */ jsxs("main", { className: "beam-docs-publishing-page", children: [
    /* @__PURE__ */ jsx(Head, { title: m.t("splicewire-beam-docs::messages.publishing_title") }),
    /* @__PURE__ */ jsxs("header", { children: [
      back && /* @__PURE__ */ jsx("a", { className: "beam-docs-back", href: back, children: m.t("splicewire-beam-docs::messages.page_back") }),
      /* @__PURE__ */ jsx("h1", { children: m.t("splicewire-beam-docs::messages.publishing_title") }),
      /* @__PURE__ */ jsx("p", { children: m.t("splicewire-beam-docs::messages.page_lead") })
    ] }),
    /* @__PURE__ */ jsx(DocsPublishingPanel, { endpoint: publicationsEndpoint })
  ] });
}

export {
  DocsPublishingPage
};
//# sourceMappingURL=chunk-OQCFLV73.js.map