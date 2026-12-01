// src/IngestProgress.tsx
import { Button } from "@schemastud/ui";

// src/hooks.ts
import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";

// src/provider.tsx
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var IngestContext = createContext(null);
function IngestProvider({
  services,
  children
}) {
  return /* @__PURE__ */ jsx(IngestContext.Provider, { value: services, children });
}
function useIngestServices() {
  const services = useContext(IngestContext);
  if (!services) throw new Error("IngestProgress requires an IngestProvider.");
  return services;
}

// src/hooks.ts
function isIngestFinished(run) {
  return run.finished || run.status === "completed" || run.status === "failed";
}
function useIngestProgress(run) {
  const services = useIngestServices();
  const notified = useRef(/* @__PURE__ */ new Set());
  const lastError = useRef(null);
  const progress = useQuery({
    queryKey: ["beam-ingest", run.id],
    queryFn: () => services.client.get(run.id),
    initialData: run,
    enabled: (query) => !isIngestFinished(query.state.data ?? run),
    refetchOnMount: (query) => !query.state.error && !isIngestFinished(query.state.data ?? run),
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: (query) => query.state.error || query.state.data && isIngestFinished(query.state.data) ? false : 1500
  });
  const current = progress.data;
  useEffect(() => {
    if (isIngestFinished(current) && !notified.current.has(current.id)) {
      notified.current.add(current.id);
      services.notify?.({ type: "finished", run: current });
    }
  }, [current, services]);
  useEffect(() => {
    if (progress.isError && (!lastError.current || lastError.current.id !== run.id || lastError.current.updatedAt !== progress.errorUpdatedAt)) {
      lastError.current = { id: run.id, updatedAt: progress.errorUpdatedAt };
      services.onError?.(progress.error);
    }
  }, [progress.isError, progress.error, progress.errorUpdatedAt, services, run.id]);
  return progress;
}

// src/messages.ts
import { createMessages } from "@schemastud/messages";
import { useMessages } from "@schemastud/messages/react";

// messages.default.json
var messages_default_default = {
  version: 1,
  package: "@splicewire/beam-ingest",
  sourceLocale: "en",
  namespace: "splicewire-beam-ingest",
  sharesWith: null,
  messages: {
    "splicewire-beam-ingest::messages.checking": "Checking\u2026",
    "splicewire-beam-ingest::messages.completed": "Import completed.",
    "splicewire-beam-ingest::messages.failed": "Import failed.",
    "splicewire-beam-ingest::messages.may_still_run": "The import may still be running.",
    "splicewire-beam-ingest::messages.progress_failed": "Could not check import progress.",
    "splicewire-beam-ingest::messages.retry": "Retry",
    "splicewire-beam-ingest::messages.rows": ":current of :total rows.|:current of :total rows.",
    "splicewire-beam-ingest::messages.status": "Import :status.",
    "splicewire-beam-ingest::messages.status_pending": "Import pending.",
    "splicewire-beam-ingest::messages.status_running": "Import running."
  }
};

// src/messages.ts
var englishBeamIngestMessages = createMessages(messages_default_default.messages);
var useBeamIngestMessages = () => useMessages(messages_default_default.messages);

// src/IngestProgress.tsx
import { Fragment, jsx as jsx2, jsxs } from "react/jsx-runtime";
var STATUS_LINE = {
  pending: "splicewire-beam-ingest::messages.status_pending",
  running: "splicewire-beam-ingest::messages.status_running",
  completed: "splicewire-beam-ingest::messages.completed"
};
function IngestProgress({ run }) {
  const m = useBeamIngestMessages();
  const progress = useIngestProgress(run);
  const current = progress.data;
  if (progress.isError) {
    return /* @__PURE__ */ jsxs("div", { role: "alert", className: "space-y-3 text-sm", children: [
      /* @__PURE__ */ jsx2("p", { children: progress.error instanceof Error ? progress.error.message : m.t("splicewire-beam-ingest::messages.progress_failed") }),
      /* @__PURE__ */ jsx2("p", { className: "text-muted-foreground", children: m.t("splicewire-beam-ingest::messages.may_still_run") }),
      /* @__PURE__ */ jsx2(
        Button,
        {
          variant: "outline",
          disabled: progress.isFetching,
          onClick: () => void progress.refetch(),
          children: progress.isFetching ? m.t("splicewire-beam-ingest::messages.checking") : m.t("splicewire-beam-ingest::messages.retry")
        }
      )
    ] });
  }
  if (current.status === "failed") {
    return /* @__PURE__ */ jsx2("p", { role: "alert", className: "text-sm text-destructive", children: current.error ?? m.t("splicewire-beam-ingest::messages.failed") });
  }
  return /* @__PURE__ */ jsxs("p", { role: "status", className: "text-sm", "aria-live": "polite", children: [
    Object.hasOwn(STATUS_LINE, current.status) ? m.t(STATUS_LINE[current.status]) : m.t("splicewire-beam-ingest::messages.status", { status: current.status }),
    current.totalRows != null && /* @__PURE__ */ jsxs(Fragment, { children: [
      " ",
      m.choice("splicewire-beam-ingest::messages.rows", current.totalRows, { current: current.currentRow ?? 0, total: current.totalRows })
    ] })
  ] });
}
export {
  IngestProgress,
  IngestProvider,
  isIngestFinished,
  useIngestProgress,
  useIngestServices
};
//# sourceMappingURL=index.js.map