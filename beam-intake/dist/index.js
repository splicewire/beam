// src/IntakeSectionForm.tsx
import { useMemo, useRef, useState } from "react";
import { SchemaForm, displayLabel } from "@schemastud/seam";
import { Card, CardContent, CardHeader, CardTitle } from "@schemastud/ui";

// src/hooks.ts
import { useMutation } from "@tanstack/react-query";

// src/provider.tsx
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var IntakeContext = createContext(null);
function IntakeProvider({
  services,
  children
}) {
  return /* @__PURE__ */ jsx(IntakeContext.Provider, { value: services, children });
}
function useIntakeServices() {
  const services = useContext(IntakeContext);
  if (!services)
    throw new Error("IntakeSectionForm requires an IntakeProvider.");
  return services;
}
function useOptionalIntakeServices() {
  return useContext(IntakeContext);
}

// src/hooks.ts
function useIntakeSubmission(sectionKey) {
  const { client, onError } = useIntakeServices();
  return useMutation({
    mutationFn: (fields) => client.submit(sectionKey, fields),
    onError
  });
}

// src/messages.ts
import { createMessages } from "@schemastud/messages";
import { useMessages } from "@schemastud/messages/react";

// messages.default.json
var messages_default_default = {
  version: 1,
  package: "@splicewire/beam-intake",
  sourceLocale: "en",
  namespace: "splicewire-beam-intake",
  sharesWith: null,
  messages: {
    "splicewire-beam-intake::messages.network_failed": "Your submission could not be sent. Check your connection and try again.",
    "splicewire-beam-intake::messages.preview_label": "Intake form \xB7 :key",
    "splicewire-beam-intake::messages.rate_limited": "Too many submissions. Please wait a minute and try again.",
    "splicewire-beam-intake::messages.section_failed": "Unable to submit this section.",
    "splicewire-beam-intake::messages.section_received": "Section received. Reference: :reference",
    "splicewire-beam-intake::messages.section_submitting": "Submitting section\u2026",
    "splicewire-beam-intake::messages.send": "Send",
    "splicewire-beam-intake::messages.success": "Thank you. Your submission was received.",
    "splicewire-beam-intake::messages.unavailable": "This form is not available."
  }
};

// src/messages.ts
var englishBeamIntakeMessages = createMessages(messages_default_default.messages);
var useBeamIntakeMessages = () => useMessages(messages_default_default.messages);

// src/IntakeSectionForm.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function IntakeSectionForm({
  section,
  disabled = false
}) {
  const m = useBeamIntakeMessages();
  const [fields, setFields] = useState(
    Array.isArray(section.fields) ? {} : section.fields
  );
  const submit = useIntakeSubmission(section.key);
  const submitting = useRef(false);
  const { renderForm } = useIntakeServices();
  const formSchema = useMemo(() => {
    const { title: _rootTitle, ...untitled } = section.schema;
    return untitled;
  }, [section.schema]);
  const form = {
    schema: section.schema,
    formData: fields,
    disabled: disabled || submit.isPending,
    onChange: (next) => {
      if (submitting.current || submit.isPending) return;
      setFields(next);
      submit.reset();
    },
    onSubmit: (next) => {
      if (disabled || submitting.current || submit.isPending) return;
      submitting.current = true;
      submit.mutate(next, {
        onSettled: () => {
          submitting.current = false;
        }
      });
    }
  };
  return /* @__PURE__ */ jsxs(Card, { "aria-busy": submit.isPending || void 0, children: [
    /* @__PURE__ */ jsx2(CardHeader, { children: /* @__PURE__ */ jsx2(CardTitle, { children: displayLabel(section.schema, section.key, { property: true }) }) }),
    /* @__PURE__ */ jsxs(CardContent, { children: [
      renderForm ? renderForm(form) : /* @__PURE__ */ jsx2(
        SchemaForm,
        {
          schema: formSchema,
          className: "rjsf grid gap-4",
          formData: form.formData,
          disabled: form.disabled,
          onChange: ({ formData }) => form.onChange(formData ?? {}),
          onSubmit: ({ formData }) => form.onSubmit(formData ?? {})
        }
      ),
      submit.isPending && /* @__PURE__ */ jsx2("p", { role: "status", className: "mt-3 text-sm text-muted-foreground", children: m.t("splicewire-beam-intake::messages.section_submitting") }),
      submit.isError && /* @__PURE__ */ jsx2("p", { role: "alert", className: "mt-3 text-sm text-destructive", children: submit.error instanceof Error && submit.error.message ? submit.error.message : m.t("splicewire-beam-intake::messages.section_failed") }),
      submit.isSuccess && /* @__PURE__ */ jsx2("p", { role: "status", className: "mt-3 text-sm", children: m.t("splicewire-beam-intake::messages.section_received", { reference: submit.data.submissionId }) })
    ] })
  ] });
}

// src/IntakeForm.tsx
import { xsrfHeader } from "@schemastud/frame/session";
import { createContext as createContext2, useContext as useContext2, useRef as useRef2, useState as useState2 } from "react";
import { SchemaForm as SchemaForm2 } from "@schemastud/seam";

// src/message-descriptor.ts
var notice = (key, parameters) => ({ key, parameters });
var say = (m, value) => typeof value === "string" ? value : m.t(value.key, value.parameters);

// src/IntakeForm.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var PublicIntakeContext = createContext2({ schemas: {} });
function PublicIntakeProvider({ value, children }) {
  return /* @__PURE__ */ jsx3(PublicIntakeContext.Provider, { value, children });
}
async function submitToIntakeDoor(captureKey, payload, endpoint = "/beam/intake") {
  const response = await fetch(`${endpoint}/${encodeURI(captureKey)}`, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", Accept: "application/json", ...xsrfHeader() },
    body: JSON.stringify(payload)
  });
  if (response.ok) {
    return { ok: true };
  }
  const body = await response.json().catch(() => ({}));
  return { ok: false, status: response.status, message: body.message, errors: body.errors ?? {} };
}
function pointerTokens(pointer) {
  return pointer === "" ? [] : pointer.split("/").slice(1).map((token) => token.replace(/~1/g, "/").replace(/~0/g, "~"));
}
var UNSAFE_TOKENS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function toErrorSchema(errors) {
  const out = /* @__PURE__ */ Object.create(null);
  for (const [pointer, messages] of Object.entries(errors)) {
    const path = pointerTokens(pointer);
    if (path.some((token) => UNSAFE_TOKENS.has(token))) continue;
    let cursor = out;
    for (const token of path) {
      if (!Object.hasOwn(cursor, token)) cursor[token] = /* @__PURE__ */ Object.create(null);
      cursor = cursor[token];
    }
    cursor.__errors = [...Object.hasOwn(cursor, "__errors") ? cursor.__errors : [], ...messages];
  }
  return out;
}
function IntakeForm({ captureKey, submitLabel, successMessage, preview = false }) {
  const m = useBeamIntakeMessages();
  const { schemas, honeypotField = "website", submit = submitToIntakeDoor, onSent } = useContext2(PublicIntakeContext);
  const services = useOptionalIntakeServices();
  const honeypot = useRef2(null);
  const [formData, setFormData] = useState2({});
  const [state, setState] = useState2({ status: "idle", errors: {} });
  const schema = schemas[captureKey];
  if (!schema) {
    return /* @__PURE__ */ jsx3("div", { role: "note", "data-beam-intake-form": captureKey, children: preview ? m.t("splicewire-beam-intake::messages.preview_label", { key: captureKey }) : m.t("splicewire-beam-intake::messages.unavailable") });
  }
  if (state.status === "sent") {
    return /* @__PURE__ */ jsx3("div", { role: "status", "data-beam-intake-form": captureKey, children: successMessage ?? m.t("splicewire-beam-intake::messages.success") });
  }
  const send = async (fields) => {
    if (preview || state.status === "sending") return;
    setState({ status: "sending", errors: {} });
    const payload = Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== void 0 && value !== ""));
    try {
      const honeypotValue = honeypot.current?.value ?? "";
      const result = await submit(captureKey, { ...payload, [honeypotField]: honeypotValue });
      if (result.ok) {
        setState({ status: "sent", errors: {} });
        if (!honeypotValue) {
          try {
            onSent?.(captureKey);
          } catch {
          }
        }
      } else {
        setState({ status: "idle", errors: result.errors, message: result.status === 429 ? notice("splicewire-beam-intake::messages.rate_limited") : result.message });
      }
    } catch {
      setState({ status: "idle", errors: {}, message: notice("splicewire-beam-intake::messages.network_failed") });
    }
  };
  const form = {
    schema,
    formData,
    disabled: preview || state.status === "sending",
    onChange: setFormData,
    onSubmit: (fields) => void send(fields),
    errors: state.errors,
    submitLabel: submitLabel ?? m.t("splicewire-beam-intake::messages.send")
  };
  return /* @__PURE__ */ jsxs2("div", { "data-beam-intake-form": captureKey, "aria-busy": state.status === "sending" || void 0, children: [
    state.message && /* @__PURE__ */ jsx3("p", { role: "alert", children: say(m, state.message) }),
    services?.renderForm ? services.renderForm(form) : /* @__PURE__ */ jsx3(
      SchemaForm2,
      {
        schema,
        formData: form.formData,
        disabled: form.disabled,
        extraErrors: toErrorSchema(state.errors),
        onChange: ({ formData: next }) => setFormData(next ?? {}),
        onSubmit: ({ formData: next }) => form.onSubmit(next ?? {}),
        children: /* @__PURE__ */ jsx3("button", { type: "submit", disabled: form.disabled, children: form.submitLabel })
      }
    ),
    /* @__PURE__ */ jsx3(
      "input",
      {
        ref: honeypot,
        type: "text",
        name: honeypotField,
        tabIndex: -1,
        autoComplete: "off",
        "aria-hidden": "true",
        style: { position: "absolute", left: "-10000px" },
        defaultValue: ""
      }
    )
  ] });
}
export {
  IntakeForm,
  IntakeProvider,
  IntakeSectionForm,
  PublicIntakeProvider,
  pointerTokens,
  submitToIntakeDoor,
  toErrorSchema,
  useIntakeSubmission,
  useOptionalIntakeServices
};
//# sourceMappingURL=index.js.map