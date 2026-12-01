import {
  proseRole,
  proseRuns,
  toProse
} from "./chunk-Z4NPVLTJ.js";
import {
  useEditMode
} from "./chunk-X5GHTMHH.js";
import {
  bindingRuntime,
  richFieldComponents
} from "./chunk-YC5ZNKLO.js";
import {
  VOID_TAGS,
  assertReferenceName,
  blockId,
  duplicateAt,
  freshBlockIds,
  getAt,
  indexOf,
  insertInto,
  isJsonBlock,
  isJsonOpaque,
  isJsonText,
  isLeafText,
  joinStyle,
  moveAfter,
  moveBefore,
  parentOf,
  parseStyle,
  propValue,
  readComponentDefinition,
  removeAt,
  removeProp,
  setProp,
  styleRows,
  updateAt
} from "./chunk-RIE4CLKO.js";
import {
  assertCondition,
  assertFieldPath,
  assertRepeat
} from "./chunk-PZNSQ73I.js";
import {
  BuiltReleaseAssembly,
  ReleasePanel,
  VersionRecordingReferences
} from "./chunk-IOM6445C.js";
import {
  DEFAULT_STYLE_REGISTRY,
  compileBlockStyle,
  compileEntryStyles,
  stylesIn
} from "./chunk-J4K4YBKB.js";
import {
  assertBlockStyle,
  legacyStyle
} from "./chunk-2NOVFPER.js";
import {
  NoticeError,
  notice,
  noticeOf,
  say
} from "./chunk-YARN53FB.js";
import {
  englishBeamUxMessages,
  useBeamUxMessages
} from "./chunk-B33ESE55.js";

// src/canvas/context.tsx
import { createContext as createContext3, useContext as useContext3 } from "react";

// src/canvas/props.ts
var VIEW_GATE_ATTR = "data-view-gate";
var EDIT_GATE_ATTR = "data-edit-gate";
var RESERVED_ATTRS = /* @__PURE__ */ new Set(["className", "style", "md", VIEW_GATE_ATTR, EDIT_GATE_ATTR]);
var editGateOf = (block2) => {
  const v = propValue(block2, EDIT_GATE_ATTR);
  return typeof v === "string" && v !== "" ? v : null;
};
var viewGateOf = (block2) => {
  const v = propValue(block2, VIEW_GATE_ATTR);
  return typeof v === "string" && v !== "" ? v : null;
};
function blockToProps(block2, registry) {
  const out = {};
  for (const p of block2.props) {
    if (p.kind === "expression") continue;
    if (p.name === "className") out.className = String(p.value ?? "");
    else if (p.name === "style" && p.kind === "string") out.style = parseStyle(String(p.value ?? ""));
    else out[p.name] = p.value;
  }
  if (block2.style) out.className = [out.className, compileBlockStyle(block2.style, registry).className].filter(Boolean).join(" ");
  return out;
}
function islandProps(block2, registry) {
  const out = {};
  for (const p of block2.props) {
    if (p.kind === "expression") continue;
    out[p.name] = p.value;
  }
  if (block2.style) out.className = [out.className, compileBlockStyle(block2.style, registry).className].filter(Boolean).join(" ");
  return out;
}
function attrsView(block2) {
  const out = {};
  for (const p of block2.props) {
    if (p.kind === "string" || p.kind === "number" || p.kind === "boolean") {
      out[p.name] = String(p.value ?? "");
    }
  }
  return out;
}
var blockText = (block2) => block2.children.filter(isJsonText).map((c) => c.value).join("");
function applyAttrs(block2, patch) {
  let next = block2;
  const current = attrsView(block2);
  const keys = /* @__PURE__ */ new Set([...Object.keys(current), ...Object.keys(patch)]);
  for (const k of keys) {
    const has = Object.prototype.hasOwnProperty.call(patch, k);
    const v = patch[k];
    if (has && v === void 0) {
      next = removeProp(next, k);
    } else if (has) {
      next = setProp(next, k, v, "string");
    }
  }
  return next;
}
function setAttrs(block2, attrs) {
  const kept = block2.props.filter(
    (p) => p.kind !== "string" && !(p.name in attrs)
  );
  const rebuilt = Object.entries(attrs).map(([name, value]) => ({
    name,
    kind: "string",
    value
  }));
  return { ...block2, props: [...kept, ...rebuilt] };
}

// src/canvas/StyleSelection.tsx
import { createContext, useContext, useState } from "react";
import { jsx } from "react/jsx-runtime";
var Context = createContext({ selection: { breakpoint: null, state: null }, select: () => {
} });
function StyleSelectionProvider({ children }) {
  const [selection, select] = useState({ breakpoint: null, state: null });
  return /* @__PURE__ */ jsx(Context.Provider, { value: { selection, select }, children });
}
var useStyleSelection = () => useContext(Context);

// src/canvas/CanvasSelection.tsx
import { createContext as createContext2, useCallback, useContext as useContext2, useState as useState2 } from "react";
import { jsx as jsx2 } from "react/jsx-runtime";
var Context2 = createContext2({ paths: [], setPaths: () => {
}, commands: null, register: () => {
} });
function CanvasSelectionProvider({ children }) {
  const [paths, setPaths] = useState2([]);
  const [commands, setCommands] = useState2(null);
  const register = useCallback((next) => setCommands(next), []);
  return /* @__PURE__ */ jsx2(Context2.Provider, { value: { paths, setPaths, commands, register }, children });
}
var useCanvasSelection = () => useContext2(Context2);

// src/canvas/TreeRender.tsx
import { createElement } from "react";

// src/canvas/mdx-island.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function RetiredMdxIsland({ md }) {
  if (typeof md !== "string" || md.trim() === "") {
    return null;
  }
  return /* @__PURE__ */ jsx3("div", { "data-beam-mdx-island": "retired", style: { whiteSpace: "pre-wrap" }, children: md });
}

// src/canvas/TreeRender.tsx
import { Fragment, jsx as jsx4, jsxs } from "react/jsx-runtime";
function renderNode(node, path, config, record = config.record) {
  if (isJsonText(node)) return node.prop != null ? componentValue(config, node.prop) : node.field == null ? node.value : bindingRuntime.text(record, node.field, node.value);
  if (isJsonOpaque(node)) {
    return createElement("pre", { key: path, className: "ve-opaque-src" }, node.source);
  }
  const block2 = node;
  if (block2.name === "Slot") {
    const name = block2.props.find((prop) => prop.name === "name")?.value ?? "children";
    const value = typeof name === "string" ? config.componentProps?.[name] : void 0;
    return value == null ? block2.children.map((child, index) => renderNode(child, `${path}.fallback.${index}`, config, record)) : value;
  }
  if (block2.repeat) {
    const template = { ...block2, repeat: void 0 };
    return bindingRuntime.repeat(
      config.bindings?.[block2.id ?? ""],
      (item) => renderNode(template, path, { ...config, bindings: item.bindings }, item),
      () => (block2.repeat?.empty ?? []).map((child, index) => renderNode(child, `${path}.empty.${index}`, config, record))
    );
  }
  if (block2.when && !bindingRuntime.when(block2.when, record)) return null;
  const references = Object.fromEntries(block2.props.filter((prop) => prop.kind === "prop").map((prop) => [prop.name, typeof prop.value === "string" ? componentValue(config, prop.value) : null]));
  const fields = Object.fromEntries(block2.props.filter((prop) => prop.kind === "field").map((prop) => [prop.name, bindingRuntime.attribute(record, String(prop.value), prop.name)]));
  if (block2.name === "Mdx") {
    const file = propValue(block2, "file");
    const md = propValue(block2, "md");
    const View = config.MdxView ?? RetiredMdxIsland;
    return /* @__PURE__ */ jsx4(
      View,
      {
        file: file !== void 0 ? String(file) : void 0,
        md: md !== void 0 ? String(md) : void 0
      },
      path
    );
  }
  if (isIsland(config, block2.name)) {
    const slots = Object.fromEntries(Object.entries(block2.slots ?? {}).map(([name, children]) => [name, children.map((child, index) => renderNode(child, `${path}.slots.${name}.${index}`, config, record))]));
    return createElement(config.registry[block2.name], {
      key: path,
      ...islandProps(block2, config.styleRegistry),
      ...fields,
      ...references,
      ...slots
    }, ...block2.children.map((child, index) => renderNode(child, `${path}.${index}`, config, record)));
  }
  const tag = block2.name ?? "div";
  const props = { key: path, ...blockToProps(block2, config.styleRegistry), ...fields, ...references };
  if (VOID_TAGS.has(tag)) return createElement(tag, props);
  return createElement(
    tag,
    props,
    block2.children.map((c, i) => renderNode(c, `${path}.${i}`, config, record))
  );
}
function TreeRender({ tree }) {
  const config = useCanvas();
  const roots = Array.isArray(tree) ? tree : [tree];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx4("style", { "data-beam-block-style": "", children: compileEntryStyles(stylesIn(roots), config.styleRegistry).css }),
    roots.map((n, i) => renderNode(n, String(i), config))
  ] });
}

// src/canvas/authored-components.tsx
import { Fragment as Fragment2, jsx as jsx5 } from "react/jsx-runtime";
var authoredRenderers = /* @__PURE__ */ new WeakSet();
function authoredEntry(config, name) {
  return name && config.registry[name] && authoredRenderers.has(config.registry[name]) ? config.authoredComponents?.find((entry) => entry.definition.name === name) : void 0;
}
function withAuthoredComponents(config) {
  if (!config.authoredComponents?.length && !Object.values(config.registry).some((render) => authoredRenderers.has(render))) return config;
  const registry = {};
  const resolved = { ...config, registry };
  for (const entry of config.authoredComponents ?? []) {
    const name = entry.definition.name;
    if (name) {
      registry[name] = authored(entry, resolved);
      authoredRenderers.add(registry[name]);
    }
  }
  Object.assign(registry, Object.fromEntries(Object.entries(config.registry).filter(([, render]) => !authoredRenderers.has(render))));
  return resolved;
}
function authored(entry, config) {
  return function AuthoredWorkingHead(incoming) {
    const defaults = Object.fromEntries((entry.definition.props ?? []).filter((prop) => prop.default != null).map((prop) => [prop.name, prop.default]));
    const scope = {
      ...config,
      record: void 0,
      bindings: entry.bindings ?? {},
      componentProps: { ...defaults, ...incoming }
    };
    return /* @__PURE__ */ jsx5(Fragment2, { children: entry.body.map((node, index) => {
      const root = node.kind === "block" && incoming.className ? { ...node, props: [
        ...node.props.filter((prop) => prop.name !== "className"),
        {
          name: "className",
          kind: "string",
          value: [node.props.find((prop) => prop.name === "className")?.value, incoming.className].filter(Boolean).join(" ")
        }
      ] } : node;
      return renderNode(root, `${entry.id}.${index}`, scope);
    }) });
  };
}
function componentValue(config, name) {
  const value = config.componentProps?.[name];
  return typeof value === "string" || typeof value === "number" || typeof value === "boolean" || value == null ? value : null;
}

// src/canvas/context.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var CanvasContext = createContext3(null);
function CanvasProvider({ config, children }) {
  config = withAuthoredComponents(config);
  config = { ...config, registry: { ...config.registry, ...richFieldComponents } };
  return /* @__PURE__ */ jsx6(CanvasContext.Provider, { value: config, children: /* @__PURE__ */ jsx6(StyleSelectionProvider, { children: /* @__PURE__ */ jsx6(CanvasSelectionProvider, { children }) }) });
}
function CanvasRuntimeProvider({ config, children }) {
  return /* @__PURE__ */ jsx6(CanvasContext.Provider, { value: config, children });
}
function useCanvas() {
  const ctx = useContext3(CanvasContext);
  if (!ctx) throw new Error("useCanvas() must be used within a <CanvasProvider>.");
  return ctx;
}
var isIsland = (config, name) => name !== null && Object.prototype.hasOwnProperty.call(config.registry, name);
var isEditGated = (config, block2) => {
  const key = editGateOf(block2);
  return key !== null && config.can !== void 0 && !config.can[key];
};

// src/canvas/CanvasInstance.tsx
import { useEffect, useRef, useState as useState3 } from "react";

// src/canvas/CanvasSiblings.tsx
import { createElement as createElement2, lazy, Suspense } from "react";
import { Fragment as Fragment3, jsx as jsx7 } from "react/jsx-runtime";
var loadProseRun = () => import("./ProseRun-X63CZK2G.js");
var ProseRun = lazy(loadProseRun);
function CanvasSiblings({
  nodes,
  parent,
  editing,
  onEditProse,
  ...props
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const path = (index) => parent ? `${parent}.${index}` : String(index);
  const profile = config.profile;
  let run;
  if (profile && editing && onEditProse) {
    run = proseRuns(nodes, profile).find((r) => Array.from({ length: r.end - r.start }, (_, i) => path(r.start + i)).some((p) => editing === p || editing.startsWith(`${p}.`)));
    if (run) {
      const body = nodes.slice(run.start, run.end);
      const gated = (doc) => doc.some((n) => n.kind === "block" && (isEditGated(config, n) || !!n.repeat || !!n.when || n.props.some((p) => p.kind === "field" || p.kind === "prop") || n.children.some((c) => c.kind === "text" && (!!c.field || !!c.prop)) || gated(n.children)));
      try {
        if (gated(body)) run = void 0;
        else toProse(body, profile);
      } catch {
        run = void 0;
      }
    }
  }
  return /* @__PURE__ */ jsx7(Fragment3, { children: nodes.map((node, index) => {
    if (run && index >= run.start && index < run.end) {
      if (index !== run.start) return null;
      const { start, end } = run;
      const cell = node.kind === "block" && proseRole(node.name, profile) === "cell";
      const tag = cell && node.name ? node.name : "div";
      return createElement2(tag, { key: path(index), "data-bd-path": path(index), ...cell ? blockToProps(node, config.styleRegistry) : {} }, /* @__PURE__ */ jsx7(Suspense, { fallback: /* @__PURE__ */ jsx7("span", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_loading_text_editor") }), children: /* @__PURE__ */ jsx7(ProseRun, { value: nodes.slice(start, end), profile, onChange: (body) => onEditProse(parent, start, end, body) }) }));
    }
    return /* @__PURE__ */ jsx7(CanvasNode, { node, path: path(index), editing, onEditProse, ...props }, path(index));
  }) });
}

// src/canvas/CanvasInstance.tsx
import { Fragment as Fragment4, jsx as jsx8, jsxs as jsxs2 } from "react/jsx-runtime";
function CanvasInstance({
  node: block2,
  path,
  ...rest
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  if (block2.repeat)
    return /* @__PURE__ */ jsx8(Fragment4, { children: bindingRuntime.repeat(
      config.bindings?.[block2.id ?? ""],
      (record) => /* @__PURE__ */ jsx8(
        CanvasRuntimeProvider,
        {
          config: {
            ...config,
            record,
            bindings: record.bindings
          },
          children: /* @__PURE__ */ jsx8(
            CanvasInstance,
            {
              ...rest,
              path,
              node: { ...block2, repeat: void 0 }
            }
          )
        },
        JSON.stringify(record.fields)
      ),
      () => /* @__PURE__ */ jsx8(
        CanvasSiblings,
        {
          ...rest,
          nodes: block2.repeat?.empty ?? [],
          parent: `${path}.repeat.empty`
        }
      )
    ) });
  if (block2.when && !bindingRuntime.when(block2.when, config.record))
    return /* @__PURE__ */ jsx8("div", { "data-bd-path": path, children: m.t("splicewire-beam-ux::messages.canvas_component_hidden") });
  return /* @__PURE__ */ jsx8(RenderedInstance, { ...rest, path, block: block2 });
}
function RenderedInstance({
  block: block2,
  path,
  ...rest
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const Comp = config.registry[block2.name];
  const element = useRef(null);
  const entry = authoredEntry(config, block2.name);
  const port = config.componentAuthoring;
  const latest = useRef(port);
  latest.current = port;
  const check = port?.client.componentCapabilities;
  const [admission, setAdmission] = useState3(null);
  useEffect(() => {
    let live = true;
    if (entry && check)
      void check(entry.id).then(
        (value) => {
          if (live)
            setAdmission({ id: entry.id, check, canEdit: value.canEdit });
        },
        () => {
          if (live) setAdmission(null);
        }
      );
    return () => {
      live = false;
    };
  }, [entry?.id, port?.entryId, check]);
  const canEdit = !!entry && admission?.id === entry.id && admission.check === check && admission.canEdit && !!port?.open;
  const values = {
    ...islandProps(block2, config.styleRegistry),
    ...Object.fromEntries(
      block2.props.filter((prop) => prop.kind === "field").map((prop) => [
        prop.name,
        bindingRuntime.attribute(
          config.record,
          String(prop.value),
          prop.name
        )
      ])
    ),
    ...Object.fromEntries(
      block2.props.filter((prop) => prop.kind === "prop").map((prop) => [prop.name, componentValue(config, String(prop.value))])
    )
  };
  const slots = slotDefaults(entry?.body ?? []);
  const defaults = Object.fromEntries(
    (entry?.definition.props ?? []).filter((prop) => prop.default != null).map((prop) => [prop.name, prop.default])
  );
  const fallbackConfig = {
    ...config,
    record: void 0,
    bindings: entry?.bindings ?? {},
    componentProps: { ...defaults, ...values }
  };
  const subtree = (nodes, parent, name) => /* @__PURE__ */ jsx8(
    "div",
    {
      "data-bd-slot": parent,
      style: { pointerEvents: "auto", minHeight: 24 },
      onDragOver: (event) => {
        event.preventDefault();
        event.stopPropagation();
        rest.dnd.onDragOverNode(`${parent}.${nodes.length}`, "before");
      },
      onDrop: (event) => {
        event.preventDefault();
        event.stopPropagation();
        rest.dnd.onDrop(event.dataTransfer);
      },
      children: nodes.length ? /* @__PURE__ */ jsx8(CanvasSiblings, { ...rest, nodes, parent }) : /* @__PURE__ */ jsx8("div", { style: { pointerEvents: "none" }, children: (slots.get(name) ?? []).map(
        (node, index) => renderNode(node, `${parent}.fallback.${index}`, fallbackConfig)
      ) })
    }
  );
  const declaration2 = config.profile?.nodes.find(
    (item) => item.name === block2.name
  );
  const named2 = /* @__PURE__ */ new Set([
    ...(declaration2?.slots ?? []).map((slot) => slot.name),
    ...Object.keys(block2.slots ?? {})
  ]);
  const content = Object.fromEntries(
    [...named2].map((name) => [
      name,
      subtree(block2.slots?.[name] ?? [], `${path}.slots.${name}`, name)
    ])
  );
  const children = block2.children.length || declaration2?.admitsChildCategories === null || (declaration2?.admitsChildCategories?.length ?? 0) > 0 ? subtree(block2.children, path, "children") : void 0;
  const open = () => {
    if (canEdit && entry && element.current)
      port.open(entry, { ...values, ...content, children }, element.current);
  };
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      ref: element,
      tabIndex: -1,
      "data-bd-path": path,
      className: "ve-island",
      draggable: true,
      onDragStart: (event) => {
        event.stopPropagation();
        rest.dnd.onDragStart(path);
      },
      onDragOver: (event) => {
        event.preventDefault();
        event.stopPropagation();
        rest.dnd.onDragOverNode(
          path,
          edgeAt(event.currentTarget, event.clientY)
        );
      },
      onDrop: (event) => {
        event.preventDefault();
        event.stopPropagation();
        rest.dnd.onDrop(event.dataTransfer);
      },
      onDragEnd: rest.dnd.onDragEnd,
      onDoubleClick: (event) => {
        if (event.target instanceof Element && event.target.closest("[data-bd-slot]"))
          return;
        event.preventDefault();
        event.stopPropagation();
        open();
      },
      children: [
        canEdit && /* @__PURE__ */ jsx8(
          "button",
          {
            type: "button",
            "data-component-action": true,
            onClick: (event) => {
              event.stopPropagation();
              open();
            },
            children: m.t("splicewire-beam-ux::messages.canvas_edit_component")
          }
        ),
        /* @__PURE__ */ jsx8("div", { style: { pointerEvents: "none" }, children: /* @__PURE__ */ jsx8(Comp, { ...values, ...content, children }) })
      ]
    }
  );
}
function slotDefaults(doc) {
  const found = /* @__PURE__ */ new Map();
  const stack = [...doc];
  while (stack.length) {
    const node = stack.pop();
    if (node.kind !== "block") continue;
    if (node.name === "Slot")
      found.set(
        String(
          node.props.find((prop) => prop.name === "name")?.value ?? "children"
        ),
        node.children
      );
    stack.push(
      ...node.children,
      ...Object.values(node.slots ?? {}).flat(),
      ...node.repeat?.empty ?? []
    );
  }
  return found;
}

// src/canvas/CanvasNode.tsx
import React from "react";
import { Fragment as Fragment5, jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
function edgeAt(el, clientY) {
  const rect = el.getBoundingClientRect();
  return clientY - rect.top < rect.height / 2 ? "before" : "after";
}
function CanvasNode({ node, path, editing, onEditMd, onEditProse, dnd }) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const { MdxEdit, registry } = config;
  const isEditingThis = editing === path;
  if (isJsonText(node)) return /* @__PURE__ */ jsx9(Fragment5, { children: node.prop ? componentValue(config, node.prop) : node.field ? bindingRuntime.text(config.record, node.field, node.value) : node.value });
  if (isJsonOpaque(node)) {
    return /* @__PURE__ */ jsx9(
      "div",
      {
        "data-bd-path": path,
        className: "ve-opaque",
        draggable: true,
        onDragStart: (e) => {
          e.stopPropagation();
          dnd.onDragStart(path);
        },
        onDragOver: (e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onDragOverNode(path, edgeAt(e.currentTarget, e.clientY));
        },
        onDrop: (e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onDrop(e.dataTransfer);
        },
        onDragEnd: dnd.onDragEnd,
        title: m.t("splicewire-beam-ux::messages.canvas_sealed_island", { reason: node.reason }),
        children: /* @__PURE__ */ jsx9("pre", { className: "ve-opaque-src", style: { pointerEvents: "none" }, children: node.source })
      }
    );
  }
  const block2 = node;
  if (block2.name === "Mdx") {
    const file = propValue(block2, "file");
    const md = propValue(block2, "md");
    return /* @__PURE__ */ jsxs3("div", { "data-bd-path": path, className: "ve-mdx-block", children: [
      /* @__PURE__ */ jsxs3(
        "div",
        {
          className: "ve-mdx-handle",
          draggable: true,
          onDragStart: (e) => {
            e.stopPropagation();
            dnd.onDragStart(path);
          },
          onDragOver: (e) => {
            e.preventDefault();
            e.stopPropagation();
            dnd.onDragOverNode(path, edgeAt(e.currentTarget, e.clientY));
          },
          onDrop: (e) => {
            e.preventDefault();
            e.stopPropagation();
            dnd.onDrop(e.dataTransfer);
          },
          onDragEnd: dnd.onDragEnd,
          title: m.t("splicewire-beam-ux::messages.canvas_select_content_block"),
          children: [
            "\u25C6 ",
            m.t("splicewire-beam-ux::messages.canvas_content_tag"),
            file ? ` \xB7 ${String(file)}` : ""
          ]
        }
      ),
      MdxEdit ? /* @__PURE__ */ jsx9("div", { "data-mdx-edit": true, children: /* @__PURE__ */ jsx9(
        MdxEdit,
        {
          file: file !== void 0 ? String(file) : void 0,
          md: md !== void 0 ? String(md) : void 0,
          onChange: (next) => onEditMd?.(path, next)
        }
      ) }) : /* @__PURE__ */ jsx9(RetiredMdxIsland, { file: file !== void 0 ? String(file) : void 0, md: md !== void 0 ? String(md) : void 0 })
    ] });
  }
  if (isIsland(config, block2.name) && !isEditGated(config, block2)) return /* @__PURE__ */ jsx9(CanvasInstance, { node: block2, path, editing, onEditMd, onEditProse, dnd });
  if (block2.name === "Slot") {
    const name = String(block2.props.find((prop) => prop.name === "name")?.value ?? "children");
    const supplied = config.componentProps?.[name];
    return /* @__PURE__ */ jsx9("div", { "data-bd-path": path, "data-component-slot": name, children: supplied == null ? /* @__PURE__ */ jsx9(CanvasSiblings, { nodes: block2.children, parent: path, editing, onEditMd, onEditProse, dnd }) : /* @__PURE__ */ jsx9("div", { style: { pointerEvents: "none" }, children: supplied }) });
  }
  if (isEditGated(config, block2) || block2.repeat || block2.when || block2.props.some((prop) => prop.kind === "field" || prop.kind === "prop") || block2.children.some((child) => child.kind === "text" && (child.field || child.prop))) {
    return /* @__PURE__ */ jsx9(
      "div",
      {
        "data-bd-path": path,
        className: block2.repeat ? "ve-island ve-repeat" : "ve-island ve-gated",
        draggable: true,
        onDragStart: (e) => {
          e.stopPropagation();
          dnd.onDragStart(path);
        },
        onDragOver: (e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onDragOverNode(path, edgeAt(e.currentTarget, e.clientY));
        },
        onDrop: (e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onDrop(e.dataTransfer);
        },
        onDragEnd: dnd.onDragEnd,
        title: isEditGated(config, block2) ? m.t("splicewire-beam-ux::messages.canvas_sealed_gate", { gate: editGateOf(block2) }) : block2.repeat ? m.t("splicewire-beam-ux::messages.canvas_repeat_preview") : m.t("splicewire-beam-ux::messages.canvas_bound_preview"),
        children: /* @__PURE__ */ jsx9("div", { style: { pointerEvents: "none" }, children: renderNode(block2, path, config) })
      }
    );
  }
  const props = {
    "data-bd-path": path,
    // Set whenever the LENS parsed this as a PascalCase component tag (`block.isComponent`) —
    // regardless of whether it's currently registered as a sealed island (below) or falls through
    // to render/drill in as a plain tag. Before this, an unregistered (or drill-in-able) component
    // was visually IDENTICAL to a bare `<div>` — the only nodes with any distinct treatment were
    // ones already `isIsland` (registered), via `.ve-island`. A plain data attribute (not a class)
    // so CSS can target it with `[data-bd-component]` without a JS-side class-name concat.
    ...block2.isComponent ? { "data-bd-component": "true" } : {},
    // A node mid text-edit isn't draggable — HTML5 drag and contentEditable's own click-drag text
    // selection fight over the same mousedown-then-move gesture, so a drag start here would hijack
    // what the user meant as "select this word" and the caret would never land.
    draggable: !isEditingThis,
    onDragStart: (e) => {
      if (e.target.closest("[data-mdx-edit]")) {
        e.preventDefault();
        return;
      }
      e.stopPropagation();
      dnd.onDragStart(path);
    },
    onDragOver: (e) => {
      e.preventDefault();
      e.stopPropagation();
      dnd.onDragOverNode(path, edgeAt(e.currentTarget, e.clientY));
    },
    onDrop: (e) => {
      e.preventDefault();
      e.stopPropagation();
      dnd.onDrop(e.dataTransfer);
    },
    onDragEnd: dnd.onDragEnd,
    ...blockToProps(block2, config.styleRegistry)
  };
  if (isIsland(config, block2.name)) {
    const Comp = registry[block2.name];
    const subtree = (nodes, parent) => /* @__PURE__ */ jsx9(
      "div",
      {
        style: { pointerEvents: "auto", minHeight: nodes.length ? void 0 : 24 },
        "data-bd-slot": parent,
        onDragOver: (event) => {
          event.preventDefault();
          event.stopPropagation();
          dnd.onDragOverNode(`${parent}.${nodes.length}`, "before");
        },
        onDrop: (event) => {
          event.preventDefault();
          event.stopPropagation();
          dnd.onDrop(event.dataTransfer);
        },
        children: /* @__PURE__ */ jsx9(CanvasSiblings, { nodes, parent, editing, onEditMd, onEditProse, dnd })
      }
    );
    const declaration2 = config.profile?.nodes.find((entry) => entry.name === block2.name);
    const names = /* @__PURE__ */ new Set([...(declaration2?.slots ?? []).map((slot) => slot.name), ...Object.keys(block2.slots ?? {})]);
    const slots = Object.fromEntries([...names].map((name) => [name, subtree(block2.slots?.[name] ?? [], `${path}.slots.${name}`)]));
    return /* @__PURE__ */ jsx9("div", { ...props, className: "ve-island", children: /* @__PURE__ */ jsx9("div", { style: { pointerEvents: "none" }, children: /* @__PURE__ */ jsx9(Comp, { ...islandProps(block2, config.styleRegistry), ...slots, children: block2.children.length || declaration2?.admitsChildCategories === null || (declaration2?.admitsChildCategories?.length ?? 0) > 0 ? subtree(block2.children, path) : void 0 }) }) });
  }
  const tag = block2.name ?? "div";
  if (VOID_TAGS.has(tag)) {
    return React.createElement(tag, props);
  }
  return React.createElement(
    tag,
    props,
    /* @__PURE__ */ jsx9(
      CanvasSiblings,
      {
        nodes: block2.children,
        parent: path,
        editing,
        onEditMd,
        onEditProse,
        dnd
      }
    )
  );
}

// src/canvas/Breadcrumb.tsx
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
function labelFor(doc, path) {
  const node = getAt(doc, path);
  if (!node) return "?";
  if (isJsonBlock(node)) return node.name ?? "fragment";
  return node.kind;
}
function Breadcrumb({ doc, path, onSelect }) {
  const m = useBeamUxMessages();
  const segments = path.split(".").map((_, i, arr) => arr.slice(0, i + 1).join("."));
  return /* @__PURE__ */ jsx10("nav", { className: "ve-crumbs", "aria-label": m.t("splicewire-beam-ux::messages.canvas_selection_path"), children: segments.map((p, i) => /* @__PURE__ */ jsxs4("span", { className: "ve-crumb-seg", children: [
    i > 0 && /* @__PURE__ */ jsx10("span", { className: "ve-crumb-sep", children: "/" }),
    /* @__PURE__ */ jsx10(
      "button",
      {
        className: "ve-crumb",
        disabled: p === path,
        onClick: () => onSelect(p),
        title: p === path ? void 0 : m.t("splicewire-beam-ux::messages.canvas_select_node", { label: labelFor(doc, p) }),
        children: labelFor(doc, p)
      }
    )
  ] }, p)) });
}

// src/canvas/ContextMenu.tsx
import { useEffect as useEffect2, useRef as useRef2, useState as useState4 } from "react";
import { jsx as jsx11, jsxs as jsxs5 } from "react/jsx-runtime";
function ContextMenu({ state, actions, onClose }) {
  const [openSubmenu, setOpenSubmenu] = useState4(null);
  const rootRef = useRef2(null);
  useEffect2(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) onClose();
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("click", onDocClick, true);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("click", onDocClick, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);
  return /* @__PURE__ */ jsx11(
    "div",
    {
      ref: rootRef,
      className: "ve-menu",
      style: { position: "fixed", left: state.x, top: state.y },
      children: actions.map((a) => /* @__PURE__ */ jsxs5(
        "div",
        {
          style: { position: "relative" },
          onMouseEnter: () => a.children && setOpenSubmenu(a.label),
          onMouseLeave: () => a.children && setOpenSubmenu((cur) => cur === a.label ? null : cur),
          children: [
            /* @__PURE__ */ jsxs5(
              "button",
              {
                className: `ve-menu-item${a.danger ? " danger" : ""}`,
                disabled: a.disabled,
                onClick: () => {
                  if (a.children) return;
                  a.onSelect?.();
                  onClose();
                },
                children: [
                  a.label,
                  a.children ? " \u25B8" : ""
                ]
              }
            ),
            a.children && openSubmenu === a.label && /* @__PURE__ */ jsx11("div", { className: "ve-menu", style: { position: "absolute", left: "100%", top: 0 }, children: a.children.map((c) => /* @__PURE__ */ jsx11(
              "button",
              {
                className: `ve-menu-item${c.danger ? " danger" : ""}`,
                disabled: c.disabled,
                onClick: () => {
                  c.onSelect?.();
                  onClose();
                },
                children: c.label
              },
              c.label
            )) })
          ]
        },
        a.label
      ))
    }
  );
}

// src/canvas/VisualEditor.tsx
import { useMemo as useMemo2, useRef as useRef7 } from "react";
import { FiveRegionEditShell, useEditShellMount as useEditShellMount4 } from "@schemastud/frame/editor";

// src/canvas/CanvasPalette.tsx
import { useEditShellMount } from "@schemastud/frame/editor";

// src/canvas/block-style.ts
function blockStyleFields(block2, input, registry = DEFAULT_STYLE_REGISTRY, messages = englishBeamUxMessages) {
  const properties = {
    ...input.schema.properties
  };
  const attrs = { ...input.attrs };
  delete properties.style;
  delete attrs.style;
  const legacy = block2.props.find(
    (p) => p.name === "style" && p.kind === "string"
  );
  properties.bdStyle = {
    type: "object",
    title: messages.t("splicewire-beam-ux::messages.canvas_block_style"),
    "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_style"),
    additionalProperties: false,
    required: ["layers"],
    properties: {
      layers: {
        type: "array",
        title: messages.t("splicewire-beam-ux::messages.canvas_layers"),
        items: {
          type: "object",
          additionalProperties: false,
          required: ["declarations"],
          properties: {
            breakpoint: {
              type: ["string", "null"],
              title: messages.t("splicewire-beam-ux::messages.canvas_breakpoint"),
              enum: [null, ...Object.keys(registry.breakpoints)]
            },
            state: {
              type: ["string", "null"],
              title: messages.t("splicewire-beam-ux::messages.canvas_state"),
              enum: [null, ...Object.keys(registry.states)]
            },
            declarations: {
              type: "object",
              title: messages.t("splicewire-beam-ux::messages.canvas_properties"),
              additionalProperties: { type: "string" }
            }
          }
        }
      }
    }
  };
  const bdStyle = block2.style ?? (legacy ? legacyStyle(String(legacy.value ?? "")) : { layers: [] });
  return { schema: { ...input.schema, properties }, attrs: { ...attrs, bdStyle } };
}
function applyBlockStyle(block2, value) {
  assertBlockStyle(value);
  return {
    ...block2,
    style: value,
    props: block2.props.filter(
      (p) => !(p.name === "style" && p.kind === "string")
    )
  };
}

// src/canvas/CanvasOutline.tsx
import { useState as useState5 } from "react";

// src/canvas/inspector-style.ts
var matches = (layer, selected) => (layer.breakpoint ?? null) === selected.breakpoint && (layer.state ?? null) === selected.state;
var width = (value) => parseFloat(value) * (value.endsWith("px") ? 1 : 16);
function effectiveDeclaration(style, property, selected, registry) {
  let found;
  const max = selected.breakpoint ? width(registry.breakpoints[selected.breakpoint]) : 0;
  for (const layer of style.layers) {
    if (layer.breakpoint && width(registry.breakpoints[layer.breakpoint]) > max) continue;
    if (layer.state && layer.state !== selected.state) continue;
    if (Object.hasOwn(layer.declarations, property)) found = { value: layer.declarations[property], layer: [layer.breakpoint ?? "Base", layer.state].filter(Boolean).join(" / ") };
  }
  return found;
}
function editDeclaration(style, selected, property, value) {
  const layers = style.layers.map((layer) => {
    const declarations = { ...layer.declarations };
    if (matches({ breakpoint: layer.breakpoint ?? null, state: layer.state ?? null }, selected)) delete declarations[property];
    return { ...layer, declarations };
  }).filter((layer) => Object.keys(layer.declarations).length);
  if (value !== null && value !== "") {
    const found = [...layers].reverse().find((layer) => matches({ breakpoint: layer.breakpoint ?? null, state: layer.state ?? null }, selected));
    if (found) found.declarations[property] = value;
    else layers.push({ ...selected, declarations: { [property]: value } });
  }
  return { layers };
}
function validatedEdit(style, selected, property, value, registry) {
  const next = editDeclaration(style, selected, property, value);
  compileBlockStyle(next, registry);
  return next;
}
function rgb(value) {
  const hex = /^#([a-f\d]{3}|[a-f\d]{6})$/i.exec(value.trim());
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  }
  const match = /^rgb\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)\s*\)$/i.exec(value.trim());
  return match && match.slice(1).every((v) => +v <= 255) ? match.slice(1).map(Number) : null;
}
var luminance = (channels) => channels.map((x) => {
  const c = x / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}).reduce((v, c, i) => v + c * [0.2126, 0.7152, 0.0722][i], 0);
function contrastRatio(foreground, background) {
  const a = rgb(foreground), b = rgb(background);
  if (!a || !b) return null;
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function readableShade(foreground, background) {
  const start = rgb(foreground);
  if (!start || !rgb(background)) return null;
  if ((contrastRatio(foreground, background) ?? 0) >= 4.5) return foreground;
  const target = (contrastRatio("#000000", background) ?? 0) > (contrastRatio("#ffffff", background) ?? 0) ? 0 : 255;
  for (let step = 1; step <= 100; step++) {
    const shade = "#" + start.map((c) => Math.round(c + (target - c) * step / 100).toString(16).padStart(2, "0")).join("");
    if ((contrastRatio(shade, background) ?? 0) >= 4.5) return shade;
  }
  return null;
}

// src/canvas/binding-edit.ts
var object = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function eventOffers(profile) {
  if (!object(profile) || !Array.isArray(profile["x-events"])) return [];
  return profile["x-events"].flatMap((event) => object(event) && typeof event.name === "string" && ["package", "host"].includes(String(event.source)) && Array.isArray(event.parameters) ? [{ name: event.name, source: event.source, parameters: event.parameters.filter((parameter) => typeof parameter === "string") }] : []);
}
function collectionOffers(profile) {
  if (!object(profile) || !Array.isArray(profile["x-collections"])) return [];
  return profile["x-collections"].flatMap((offer) => object(offer) && typeof offer.name === "string" && object(offer.schema) ? [{ name: offer.name, schema: offer.schema, publicRead: typeof offer.publicRead === "boolean" ? offer.publicRead : null, hasRecordPage: offer.hasRecordPage === true }] : []);
}
function bindingFields(schema) {
  const fields = [];
  const walk = (raw, path, refs, depth) => {
    if (!object(raw) || depth > 12) return;
    let node = raw;
    if (typeof node.$ref === "string") {
      if (!node.$ref.startsWith("#/") || refs.includes(node.$ref)) return;
      let target = schema;
      for (const part of node.$ref.slice(2).split("/")) target = object(target) ? target[part.replaceAll("~1", "/").replaceAll("~0", "~")] : void 0;
      if (!object(target)) return;
      refs = [...refs, node.$ref];
      node = { ...target, ...node };
    }
    const types = typeof node.type === "string" ? [node.type] : Array.isArray(node.type) ? node.type : [];
    const type = types.find((type2) => typeof type2 === "string" && type2 !== "null");
    if (path && typeof type === "string" && ["string", "number", "integer", "boolean"].includes(type)) fields.push({ path, type, format: typeof node.format === "string" ? node.format : void 0, label: typeof node.title === "string" ? node.title : path, filterName: object(node["x-filter"]) && typeof node["x-filter"].name === "string" ? node["x-filter"].name : void 0, sortName: object(node["x-sort"]) && typeof node["x-sort"].name === "string" ? node["x-sort"].name : void 0 });
    if (object(node.properties)) for (const [key, value] of Object.entries(node.properties)) {
      if (["__proto__", "prototype", "constructor"].includes(key)) continue;
      walk(value, path ? `${path}.${key}` : key, refs, depth + 1);
    }
  };
  walk(schema, "", [], 0);
  return fields;
}
function recordOffer(doc, path, offers, rootCollection) {
  let current = path;
  while (current) {
    const node = getAt(doc, current);
    if (node && isJsonBlock(node) && node.repeat) {
      if (node.repeat.relation) return void 0;
      return offers.find((offer) => offer.name === node.repeat?.collection);
    }
    const dot = current.lastIndexOf(".");
    current = dot < 0 ? "" : current.slice(0, dot);
  }
  return offers.find((offer) => offer.name === rootCollection);
}
function repeatCollection(node, collection) {
  if (node.repeat?.collection === collection) return node;
  if (!collection) {
    const { repeat: _, ...rest } = node;
    return rest;
  }
  const repeat = { collection, query: { limit: 25 }, empty: node.repeat?.empty ?? [] };
  assertRepeat(repeat);
  return { ...node, id: node.id ?? crypto.randomUUID(), repeat };
}
function bindText(node, field) {
  const first = node.children.findIndex((child) => child.kind === "text");
  if (first < 0) return field ? { ...node, children: [...node.children, { kind: "text", value: "", field }] } : node;
  return { ...node, children: node.children.map((child, index) => {
    if (index !== first || child.kind !== "text") return child;
    const { field: _, ...text } = child;
    return field ? { ...text, field } : text;
  }) };
}
function scalarValue(value, field) {
  if (field?.type === "boolean") {
    if (!["true", "false"].includes(value)) throw new NoticeError(notice("splicewire-beam-ux::messages.binding_edit_enter_true_or_false"));
    return value === "true";
  }
  if (field?.type === "number" || field?.type === "integer") {
    const number = Number(value);
    if (!Number.isFinite(number) || field.type === "integer" && !Number.isInteger(number)) throw new NoticeError(notice("splicewire-beam-ux::messages.binding_edit_enter_finite", { type: field.type }));
    return number;
  }
  return value;
}
function condition(node, value) {
  if (value) assertCondition(value);
  return { ...node, when: value };
}

// src/canvas/unavailable-bindings.ts
var object2 = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function declaration(root, path) {
  const resolve = (raw) => {
    if (!object2(raw)) return void 0;
    let node2 = raw;
    const seen = /* @__PURE__ */ new Set();
    while (typeof node2.$ref === "string") {
      const ref = node2.$ref;
      if (!ref.startsWith("#/") || seen.has(ref)) return void 0;
      seen.add(ref);
      let target = root;
      for (const part of ref.slice(2).split("/")) target = object2(target) ? target[part.replaceAll("~1", "/").replaceAll("~0", "~")] : void 0;
      if (!object2(target)) return void 0;
      const { $ref: _, ...own } = node2;
      node2 = { ...target, ...own };
    }
    return node2;
  };
  let node = root;
  for (const part of path.split(".")) {
    node = resolve(node);
    if (!node) return void 0;
    if (!object2(node.properties) || !Object.hasOwn(node.properties, part)) return false;
    node = resolve(node.properties[part]);
  }
  return node;
}
function queryVocabulary(schema) {
  const names = { filter: /* @__PURE__ */ new Set(), sort: /* @__PURE__ */ new Set() };
  let complete = true;
  const walk = (path, depth) => {
    const field = declaration(schema, path);
    if (!field || depth > 24) {
      complete = false;
      return;
    }
    for (const key of ["filter", "sort"]) {
      const value = field[`x-${key}`];
      if (object2(value) && typeof value.name === "string") names[key].add(value.name);
    }
    if (object2(field.properties)) for (const key of Object.keys(field.properties)) walk(`${path}.${key}`, depth + 1);
  };
  walk("fields", 0);
  return complete ? names : void 0;
}
function unavailableBindings(doc, profile, recordCollection, messages = englishBeamUxMessages) {
  if (!object2(profile) || !Array.isArray(profile["x-collections"])) return {};
  const offers = collectionOffers(profile);
  const out = {};
  const add = (path, message) => {
    (out[path] ??= []).push(message);
  };
  const walk = (nodes, parent, scope) => nodes.forEach((node, index) => {
    const path = parent ? `${parent}.${index}` : String(index);
    let current = scope;
    if (isJsonBlock(node) && node.repeat) {
      if (node.repeat.collection) {
        current = offers.find((offer) => offer.name === node.repeat?.collection);
        if (!current) add(path, messages.t("splicewire-beam-ux::messages.bindings_collection_unavailable", { name: node.repeat.collection }));
      } else if (node.repeat.relation) {
        const field = scope ? declaration(scope.schema, `fields.${node.repeat.relation}`) : void 0;
        const edge = field && object2(field["x-beam-relation"]) ? field["x-beam-relation"] : void 0;
        const stem = field && field.type === "array" && object2(field.items) && field.items.type === "string" ? edge?.collection : void 0;
        current = typeof stem === "string" ? offers.find((offer) => {
          const fields = declaration(offer.schema, "fields");
          return fields && typeof fields.$id === "string" && fields.$id.slice(0, fields.$id.lastIndexOf("/")) === stem;
        }) : void 0;
        if (!current) add(path, messages.t("splicewire-beam-ux::messages.bindings_relation_unavailable", { name: node.repeat.relation }));
      }
      const query = node.repeat.query;
      const vocabulary = current && !query?.filterVariant ? queryVocabulary(current.schema) : void 0;
      if (query && vocabulary) {
        for (const name of Object.keys(query.filter ?? {})) if (!vocabulary.filter.has(name)) add(path, messages.t("splicewire-beam-ux::messages.bindings_filter_unavailable", { name }));
        for (const raw of query.sort?.split(",") ?? []) {
          const name = raw.trim().replace(/^-/, "");
          if (name && !vocabulary.sort.has(name)) add(path, messages.t("splicewire-beam-ux::messages.bindings_sort_unavailable", { name }));
        }
      }
      walk(node.repeat.empty ?? [], `${path}.repeat.empty`, scope);
    }
    const paths = node.kind === "text" && node.field ? [node.field] : [];
    if (isJsonBlock(node)) {
      for (const prop of node.props) if (prop.kind === "field" && typeof prop.value === "string") paths.push(prop.value);
      for (const rule of node.when?.all ?? node.when?.any ?? []) paths.push(rule.field);
    }
    for (const field of new Set(paths)) {
      try {
        assertFieldPath(field);
      } catch {
        add(path, messages.t("splicewire-beam-ux::messages.bindings_field_unavailable", { name: field }));
        continue;
      }
      if (current && field === "url") {
        if (!current.hasRecordPage) add(path, messages.t("splicewire-beam-ux::messages.bindings_field_unavailable", { name: field }));
      } else if (current && declaration(current.schema, field) === false) add(path, messages.t("splicewire-beam-ux::messages.bindings_field_unavailable", { name: field }));
    }
    if (isJsonBlock(node)) {
      walk(node.children, path, current);
      for (const [name, children] of Object.entries(node.slots ?? {})) walk(children, `${path}.slots.${name}`, current);
    }
  });
  const root = offers.find((offer) => offer.name === recordCollection);
  if (recordCollection && !root) add("", messages.t("splicewire-beam-ux::messages.bindings_record_page_unavailable", { name: recordCollection }));
  walk(doc, "", root);
  return out;
}

// src/canvas/CanvasOutline.tsx
import { jsx as jsx12, jsxs as jsxs6 } from "react/jsx-runtime";
function CanvasOutline({ doc, onSelect, onHide }) {
  const m = useBeamUxMessages();
  const [collapsed, setCollapsed] = useState5(/* @__PURE__ */ new Set());
  const selection = useCanvasSelection();
  const { selection: layer } = useStyleSelection();
  const config = useCanvas();
  const unavailable = unavailableBindings(doc, config.profile, config.bindingPreview?.recordCollection, m);
  const registry = config.styleRegistry ?? DEFAULT_STYLE_REGISTRY;
  const toggle = (path) => setCollapsed((previous) => {
    const next = new Set(previous);
    next.has(path) ? next.delete(path) : next.add(path);
    return next;
  });
  const rows = [];
  const walk = (nodes, parent, depth) => nodes.forEach((node, i) => {
    if (!isJsonBlock(node)) return;
    const path = parent ? `${parent}.${i}` : String(i);
    const style = blockStyleFields(node, { schema: {}, attrs: {} }).attrs.bdStyle;
    const selectedLayer = { breakpoint: layer.breakpoint, state: null };
    const own = style.layers.some((l) => (l.breakpoint ?? null) === layer.breakpoint && !l.state && l.declarations.display === "none");
    const sealed = node.dynamic || isEditGated(config, node);
    rows.push({ path, depth, name: node.name ?? "Fragment", hasChildren: !sealed && [...node.children, ...Object.values(node.slots ?? {}).flat()].some(isJsonBlock), own, hidden: effectiveDeclaration(style, "display", selectedLayer, registry)?.value === "none" });
    if (!sealed && !collapsed.has(path)) {
      walk(node.children, path, depth + 1);
      for (const [name, children] of Object.entries(node.slots ?? {})) walk(children, `${path}.slots.${name}`, depth + 1);
    }
  });
  walk(doc, "", 1);
  const focus = (index, root) => root.querySelectorAll("[data-outline-select]")[index]?.focus();
  return /* @__PURE__ */ jsxs6("section", { className: "ve-outline", "aria-label": m.t("splicewire-beam-ux::messages.canvas_block_outline"), children: [
    /* @__PURE__ */ jsx12("h3", { children: m.t("splicewire-beam-ux::messages.canvas_outline") }),
    /* @__PURE__ */ jsx12("p", { children: m.t("splicewire-beam-ux::messages.canvas_outline_hide_hint", { width: layer.breakpoint ? `${layer.breakpoint}+` : m.t("splicewire-beam-ux::messages.canvas_all_widths") }) }),
    /* @__PURE__ */ jsx12("div", { role: "tree", "aria-label": m.t("splicewire-beam-ux::messages.canvas_page_blocks"), "aria-multiselectable": "true", children: rows.map((row, index) => /* @__PURE__ */ jsxs6(
      "div",
      {
        className: "ve-outline-row",
        role: "treeitem",
        "aria-level": row.depth,
        "aria-selected": selection.paths.includes(row.path),
        "aria-expanded": row.hasChildren ? !collapsed.has(row.path) : void 0,
        style: { paddingInlineStart: (row.depth - 1) * 12 },
        onKeyDown: (event) => {
          const root = event.currentTarget.parentElement;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            focus(Math.min(rows.length - 1, index + 1), root);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            focus(Math.max(0, index - 1), root);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            if (row.hasChildren && !collapsed.has(row.path)) toggle(row.path);
            else {
              const parent = row.path.slice(0, row.path.lastIndexOf("."));
              const at = rows.findIndex((r) => r.path === parent);
              if (at >= 0) focus(at, root);
            }
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            if (row.hasChildren && collapsed.has(row.path)) toggle(row.path);
            else if (row.hasChildren) focus(index + 1, root);
          }
          if (event.key === "Home") {
            event.preventDefault();
            focus(0, root);
          }
          if (event.key === "End") {
            event.preventDefault();
            focus(rows.length - 1, root);
          }
        },
        children: [
          row.hasChildren && /* @__PURE__ */ jsx12("button", { type: "button", "aria-label": m.t(collapsed.has(row.path) ? "splicewire-beam-ux::messages.canvas_outline_expand" : "splicewire-beam-ux::messages.canvas_outline_collapse", { name: row.name, path: row.path }), onClick: () => toggle(row.path), children: collapsed.has(row.path) ? "\u25B8" : "\u25BE" }),
          /* @__PURE__ */ jsxs6("button", { type: "button", "data-outline-select": "", onClick: (event) => onSelect(row.path, event.ctrlKey || event.metaKey || event.shiftKey), children: [
            row.name,
            " ",
            row.path
          ] }),
          /* @__PURE__ */ jsx12("button", { type: "button", disabled: selection.commands?.readOnly, onClick: () => onHide(row.path, !row.own), children: m.t(row.own ? "splicewire-beam-ux::messages.canvas_outline_show" : "splicewire-beam-ux::messages.canvas_outline_hide", { name: row.name, path: row.path }) }),
          Object.entries(unavailable).filter(([path]) => path === row.path || path.slice(0, path.lastIndexOf(".")) === row.path).map(([path, messages]) => /* @__PURE__ */ jsx12("small", { role: "status", "data-binding-unavailable": path, children: m.t("splicewire-beam-ux::messages.canvas_binding_unavailable", { messages: messages.join("; ") }) }, path)),
          row.hidden && /* @__PURE__ */ jsxs6("small", { children: [
            m.t("splicewire-beam-ux::messages.canvas_outline_hidden_at", { width: layer.breakpoint ? `${layer.breakpoint}+` : m.t("splicewire-beam-ux::messages.canvas_all_widths") }),
            !row.own ? ` ${m.t("splicewire-beam-ux::messages.canvas_outline_inherited")}` : ""
          ] })
        ]
      },
      row.path
    )) })
  ] });
}

// src/canvas/profile.ts
function assertDocRegistry(doc, registry) {
  const missing = [...new Set(usedComponentNames(doc))].filter((name) => !Object.hasOwn(registry, name));
  if (missing.length) throw new Error(`Components used in this document are missing from the JS registry: ${missing.join(", ")}`);
}
function usedComponentNames(nodes) {
  const names = [];
  for (const node of nodes) {
    if (!isJsonBlock(node)) continue;
    if (node.name !== null && /^[A-Z]/.test(node.name)) names.push(node.name);
    names.push(...usedComponentNames(node.children));
    for (const slot of Object.values(node.slots ?? {})) names.push(...usedComponentNames(slot));
  }
  return names;
}
function profileTemplates(templates, profile, doc, selected, registry) {
  const target = selected && getAt(doc, selected) ? selected : "0";
  const node = getAt(doc, target);
  const parentPath = node && isJsonBlock(node) && !isLeafText(node) && target === "0" ? target : parentOf(target);
  return profileTemplatesAtParent(templates, profile, doc, parentPath, registry);
}
function profileParentDeclaration(profile, doc, parentPath) {
  const parent = parentPath ? getAt(doc, parentPath) : null;
  const slot = parentPath.match(/^(.*)\.slots\.([A-Za-z_$][A-Za-z0-9_$]*)$/);
  const owner = slot ? getAt(doc, slot[1]) : null;
  return slot && owner && isJsonBlock(owner) ? profile.nodes.find((node) => node.name === owner.name)?.slots?.find((entry) => entry.name === slot[2]) : parent && isJsonBlock(parent) ? profile.nodes.find((n) => n.name === parent.name) : profile.doc;
}
function profileTemplatesAtParent(templates, profile, doc, parentPath, registry) {
  const declaration2 = profileParentDeclaration(profile, doc, parentPath);
  const categories = declaration2?.admitsChildCategories;
  const presented = new Set(templates.map((template) => template.make().name));
  const components = profile.nodes.filter((node) => /^[A-Z]/.test(node.name) && !presented.has(node.name)).map((node) => ({
    label: node.name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, " "),
    make: () => ({ kind: "block", name: node.name, isComponent: true, dynamic: false, props: [], children: [] })
  }));
  return [...templates, ...components].filter((template) => {
    const block2 = template.make();
    const candidate = profile.nodes.find((n) => n.name === block2.name);
    if ("x-admits-code" in profile && profile["x-admits-code"] === false && block2.props.some((prop) => prop.kind === "expression")) return false;
    if (registry && block2.name !== null && /^[A-Z]/.test(block2.name) && !Object.hasOwn(registry, block2.name)) return false;
    return candidate !== void 0 && declaration2 !== void 0 && (categories === null || candidate.category !== null && categories?.includes(candidate.category) === true);
  });
}
function profileAttrs(block2, profile) {
  const declaration2 = profile.nodes.find((n) => n.name === block2.name);
  const source = declaration2?.attrsSchema ?? { type: "object", properties: {}, additionalProperties: false };
  const properties = { ...source.properties };
  if (source.additionalProperties !== false) {
    for (const prop of block2.props) {
      if (prop.kind !== "expression" && !Object.hasOwn(properties, prop.name)) properties[prop.name] = { type: prop.kind };
    }
  }
  for (const prop of block2.props) if (prop.kind === "field") delete properties[prop.name];
  const noCode = "x-admits-code" in profile && profile["x-admits-code"] === false;
  if (noCode) {
    for (const prop of block2.props) if (prop.kind === "expression") delete properties[prop.name];
    for (const key of Object.keys(properties)) if (/^on[A-Z]/.test(key)) delete properties[key];
  }
  const attrs = Object.fromEntries(block2.props.filter((prop) => prop.kind !== "expression" && Object.hasOwn(properties, prop.name)).map((prop) => [prop.name, prop.value]));
  return { schema: {
    ...source,
    properties,
    ...Array.isArray(source.required) ? { required: source.required.filter((key) => typeof key === "string" && Object.hasOwn(properties, key)) } : {},
    ...noCode ? { additionalProperties: false } : {}
  }, attrs };
}
function setProfileAttrs(block2, attrs, profile) {
  const { schema } = profileAttrs(block2, profile);
  const properties = schema.properties;
  let next = block2;
  for (const key of Object.keys(properties)) {
    if (!Object.hasOwn(attrs, key)) {
      next = removeProp(next, key);
      continue;
    }
    const value = attrs[key];
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      next = setProp(next, key, value, typeof value);
    }
  }
  return next;
}

// src/canvas/commands.ts
import validator from "@rjsf/validator-ajv8";
var compare = (a, b) => {
  const x = a.split("."), y = b.split(".");
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return /^\d+$/.test(x[i]) && /^\d+$/.test(y[i]) ? Number(x[i]) - Number(y[i]) : x[i].localeCompare(y[i]);
  return x.length - y.length;
};
function selectionRoots(paths) {
  const sorted = [...new Set(paths)].sort(compare);
  return sorted.filter((path) => !sorted.some((other) => path.startsWith(other + ".")));
}
function clipboardText(doc, paths) {
  const nodes = selectionRoots(paths).map((path) => getAt(doc, path));
  if (!nodes.length || nodes.some((node) => !node || !isJsonBlock(node))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_select_to_copy"));
  return JSON.stringify({ format: "beam-blocks", version: 1, nodes });
}
function parseClipboard(text) {
  if (text.length > 1e6) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_clipboard_too_large"));
  const input = JSON.parse(text);
  let count = 0;
  const visit = (node, depth) => {
    if (++count > 5e3 || depth > 100 || !node || typeof node !== "object") throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_clipboard"));
    if (node.kind === "text") {
      if (typeof node.value !== "string") throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_text"));
      if (node.prop !== void 0) assertReferenceName(node.prop);
      return;
    }
    if (node.kind === "opaque") {
      if (typeof node.source !== "string" || !["map", "conditional", "ternary", "expression", "spread"].includes(node.reason)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_opaque"));
      return;
    }
    if (node.kind !== "block" || typeof node.name !== "string" && node.name !== null || typeof node.dynamic !== "boolean" || typeof node.isComponent !== "boolean" || !Array.isArray(node.props) || !Array.isArray(node.children)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_block"));
    for (const prop of node.props) if (!prop || typeof prop.name !== "string" || !["string", "number", "boolean", "boolean-shorthand", "expression", "field", "prop"].includes(prop.kind) || !["string", "number", "boolean"].includes(typeof prop.value) && prop.value !== null) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_prop"));
    for (const prop of node.props) if (prop.kind === "prop") assertReferenceName(prop.value);
    if (node.style) assertBlockStyle(node.style);
    node.children.forEach((child) => visit(child, depth + 1));
    if (node.slots !== void 0 && (!node.slots || typeof node.slots !== "object" || Array.isArray(node.slots))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_slots"));
    Object.entries(node.slots ?? {}).forEach(([name, nodes]) => {
      assertReferenceName(name);
      if (!Array.isArray(nodes)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_slot"));
      nodes.forEach((child) => visit(child, depth + 1));
    });
    node.repeat?.empty?.forEach((child) => visit(child, depth + 1));
  };
  if (input?.format !== "beam-blocks" || input.version !== 1 || !Array.isArray(input.nodes) || !input.nodes.length) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_not_block_clipboard"));
  input.nodes.forEach((node) => {
    visit(node, 0);
    if (!isJsonBlock(node)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_select_blocks"));
  });
  return input.nodes;
}
function assertPasteProfile(nodes, profile, parent, registry = DEFAULT_STYLE_REGISTRY, containerDeclaration) {
  const noCode = profile && "x-admits-code" in profile && profile["x-admits-code"] === false;
  const visit = (node, container) => {
    if (node.kind === "text") {
      if (noCode && node.prop !== void 0) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_no_enclosing_reference"));
      return;
    }
    if (node.kind === "opaque") {
      if (noCode) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_profile_no_code"));
      return;
    }
    if (noCode && node.props.some((p) => p.kind === "prop")) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_no_enclosing_reference"));
    if (node.style) compileBlockStyle(node.style, registry);
    if (!profile) {
      [...node.children, ...Object.values(node.slots ?? {}).flat()].forEach((child) => visit(child, void 0));
      return;
    }
    const declaration3 = profile.nodes.find((n) => n.name === node.name);
    if (!declaration3 || !container) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_profile_no_node", { name: String(node.name) }));
    if (container.admitsChildCategories !== null && (!declaration3.category || !container.admitsChildCategories?.includes(declaration3.category))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_parent_no_node", { name: String(node.name) }));
    if (noCode && (node.dynamic || node.props.some((p) => p.kind === "expression" || /^on[A-Z]/.test(p.name)))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_profile_no_code"));
    if (!node.props.some((p) => p.kind === "expression")) {
      const attrs = Object.fromEntries(node.props.map((p) => [p.name, p.value]));
      const result = validator.validateFormData(attrs, declaration3.attrsSchema ?? { type: "object", properties: {}, additionalProperties: false });
      if (result.errors.length) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_invalid_attributes", { name: String(node.name), detail: String(result.errors[0].message) }));
    }
    node.children.forEach((child) => visit(child, declaration3));
    for (const [name, children] of Object.entries(node.slots ?? {})) {
      const slot = declaration3.slots?.find((slot2) => slot2.name === name);
      if (!slot) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_undeclared_slot", { name }));
      children.forEach((child) => visit(child, slot));
    }
    node.repeat?.empty?.forEach((child) => visit(child, container));
  };
  const declaration2 = containerDeclaration === void 0 ? parent ? profile?.nodes.find((n) => n.name === parent.name) : profile?.doc : containerDeclaration ?? void 0;
  nodes.forEach((node) => visit(node, declaration2));
}
function pasteBlocks(doc, parentPath, nodes, profile, registry) {
  const parent = parentPath ? getAt(doc, parentPath) : null;
  if (parentPath && (!parent || !isJsonBlock(parent))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_paste_destination_gone"));
  if (parent && isJsonBlock(parent) && (parent.dynamic || VOID_TAGS.has(parent.name ?? ""))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_paste_editable_container"));
  assertPasteProfile(nodes, profile, parent, registry, profile ? profileParentDeclaration(profile, doc, parentPath) ?? null : void 0);
  let next = doc;
  let at = parent && isJsonBlock(parent) ? parent.children.length : doc.length;
  for (const node of nodes) next = insertInto(next, parentPath, at++, freshBlockIds(node));
  return next;
}
function removeBlocks(doc, paths) {
  return selectionRoots(paths).sort(compare).reverse().reduce((next, path) => removeAt(next, path), doc);
}
function wrapBlocks(doc, paths, layout, profile) {
  const roots = selectionRoots(paths);
  const parent = parentOf(roots[0] ?? "");
  if (!roots.length || roots.some((path, i) => parentOf(path) !== parent || indexOf(path) !== indexOf(roots[0]) + i)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_wrap_contiguous"));
  const children = roots.map((path) => getAt(doc, path));
  if (children.some((node) => !node || !isJsonBlock(node))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_select_to_wrap"));
  const wrapper = { kind: "block", id: blockId(), name: "div", isComponent: false, dynamic: false, props: [], children, style: { layers: [{ declarations: { display: layout } }] } };
  const container = parent ? getAt(doc, parent) : null;
  assertPasteProfile([wrapper], profile, container, void 0, profile ? profileParentDeclaration(profile, doc, parent) ?? null : void 0);
  return insertInto(removeBlocks(doc, roots), parent, indexOf(roots[0]), wrapper);
}
function unwrapBlock(doc, path, profile) {
  const node = getAt(doc, path);
  if (!node || !isJsonBlock(node) || node.isComponent || node.dynamic) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_select_to_unwrap"));
  const parent = parentOf(path), container = parent ? getAt(doc, parent) : null;
  assertPasteProfile(node.children, profile, container, void 0, profile ? profileParentDeclaration(profile, doc, parent) ?? null : void 0);
  let next = removeAt(doc, path);
  let at = indexOf(path);
  for (const child of node.children) next = insertInto(next, parent, at++, child);
  return next;
}
function editStyles(doc, paths, selection, property, value, registry) {
  let next = doc;
  for (const path of [...new Set(paths)]) {
    const node = getAt(next, path);
    if (!node || !isJsonBlock(node)) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_selection_gone"));
    if (node.isComponent || /^[A-Z]/.test(node.name ?? "")) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cmd_no_root_style_forwarding"));
    const style = blockStyleFields(node, { schema: {}, attrs: {} }).attrs.bdStyle;
    const changed = applyBlockStyle(node, validatedEdit(style, selection, property, value, registry));
    next = updateAt(next, path, () => changed);
  }
  return next;
}

// src/canvas/CanvasWidget.tsx
import { useEffect as useEffect5, useMemo, useRef as useRef3, useState as useState8 } from "react";

// src/canvas/attrsSchema.ts
function gateEnum(entitlementKeys, current) {
  const set = new Set(entitlementKeys);
  if (current) set.add(current);
  return ["", ...Array.from(set)];
}
function attrsSchemaFor(block2, entitlementKeys = [], messages = englishBeamUxMessages) {
  const view = attrsView(block2);
  const otherKeys = Object.keys(view).filter((k) => !RESERVED_ATTRS.has(k));
  const properties = {
    className: {
      type: "string",
      title: messages.t("splicewire-beam-ux::messages.canvas_classes"),
      "x-widget": "class-chips",
      "x-group": messages.t("splicewire-beam-ux::messages.canvas_classes"),
      "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_style"),
      // The "Classes" x-group fieldset legend already labels this — a single-property
      // group repeating its own title as the field label too was pure duplication.
      "x-widget-options": { label: false }
    },
    style: {
      type: "string",
      title: messages.t("splicewire-beam-ux::messages.canvas_style_css_vars"),
      "x-widget": "style-rows",
      "x-group": messages.t("splicewire-beam-ux::messages.canvas_group_style"),
      "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_style"),
      "x-widget-options": { label: false }
    },
    [VIEW_GATE_ATTR]: {
      type: "string",
      title: messages.t("splicewire-beam-ux::messages.canvas_view_gate"),
      "x-widget": "select",
      "x-group": messages.t("splicewire-beam-ux::messages.canvas_group_access"),
      "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_advanced"),
      enum: gateEnum(entitlementKeys, view[VIEW_GATE_ATTR])
    },
    [EDIT_GATE_ATTR]: {
      type: "string",
      title: messages.t("splicewire-beam-ux::messages.canvas_edit_gate"),
      "x-widget": "select",
      "x-group": messages.t("splicewire-beam-ux::messages.canvas_group_access"),
      "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_advanced"),
      enum: gateEnum(entitlementKeys, view[EDIT_GATE_ATTR])
    }
  };
  for (const k of otherKeys) {
    properties[k] = { type: "string", title: k, "x-group": messages.t("splicewire-beam-ux::messages.canvas_group_attributes"), "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_advanced") };
  }
  const attrs = {
    className: view.className ?? "",
    style: view.style ?? "",
    [VIEW_GATE_ATTR]: view[VIEW_GATE_ATTR] ?? "",
    [EDIT_GATE_ATTR]: view[EDIT_GATE_ATTR] ?? ""
  };
  for (const k of otherKeys) attrs[k] = view[k];
  return {
    schema: {
      type: "object",
      properties,
      additionalProperties: { type: "string", "x-group": messages.t("splicewire-beam-ux::messages.canvas_group_attributes"), "x-tab": messages.t("splicewire-beam-ux::messages.canvas_tab_advanced") }
    },
    attrs
  };
}

// src/canvas/use-canvas-bindings.ts
import { useEffect as useEffect3, useState as useState6 } from "react";
function useCanvasBindings(port, doc) {
  const body = JSON.stringify(doc);
  const [selected, setSelected] = useState6(null);
  const selection = selected && selected.entry === port?.entryId ? selected.value : null;
  const [result, setResult] = useState6(null);
  const current = result && result.port === port && result.body === body && result.selection === selection ? result : null;
  useEffect3(() => {
    let live = true;
    if (!port?.resolve) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      void port.resolve(port.entryId, JSON.parse(body), selection, { signal: controller.signal }).then(
        (data) => {
          if (live) setResult({ port, body, selection, data });
        },
        () => {
          if (live) setResult({ port, body, selection, error: notice("splicewire-beam-ux::messages.canvas_live_preview_failed") });
        }
      );
    }, 150);
    return () => {
      live = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [port, body, selection]);
  return {
    data: current?.data,
    error: current?.error,
    unavailable: !port?.resolve,
    loading: !!port?.resolve && !current,
    select: (value) => {
      if (port) setSelected({ entry: port.entryId, value });
    }
  };
}

// src/canvas/CanvasBindingWarnings.tsx
import { Fragment as Fragment6, jsx as jsx13, jsxs as jsxs7 } from "react/jsx-runtime";
function CanvasBindingWarnings({ doc, profile, pagePublic, recordCollection }) {
  const m = useBeamUxMessages();
  const unavailable = unavailableBindings(doc, profile, recordCollection, m);
  const missing = Object.entries(unavailable).length ? /* @__PURE__ */ jsx13("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_unavailable_bindings"), children: Object.entries(unavailable).map(([path, messages]) => /* @__PURE__ */ jsx13("p", { role: "status", "data-binding-unavailable": path, children: m.t("splicewire-beam-ux::messages.canvas_binding_unavailable_node", { path: path || m.t("splicewire-beam-ux::messages.canvas_binding_document"), messages: messages.join("; ") }) }, path)) }) : null;
  const referenced = new Set(recordCollection ? [recordCollection] : []);
  const stack = [...doc];
  while (stack.length) {
    const node = stack.pop();
    if (!isJsonBlock(node)) continue;
    if (node.repeat?.collection) referenced.add(node.repeat.collection);
    stack.push(...node.children, ...Object.values(node.slots ?? {}).flat(), ...node.repeat?.empty ?? []);
  }
  if (!referenced.size || pagePublic === false) return missing;
  if (pagePublic !== true) return /* @__PURE__ */ jsxs7(Fragment6, { children: [
    missing,
    /* @__PURE__ */ jsx13("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_guest_access_unknown") })
  ] });
  const offers = collectionOffers(profile);
  return /* @__PURE__ */ jsxs7(Fragment6, { children: [
    missing,
    /* @__PURE__ */ jsx13("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_public_read_warnings"), children: [...referenced].map((name) => {
      const offer = offers.find((item) => item.name === name);
      return offer?.publicRead === true ? null : /* @__PURE__ */ jsx13("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_collection_public_read", { name, state: offer?.publicRead === false ? m.t("splicewire-beam-ux::messages.canvas_public_read_none") : m.t("splicewire-beam-ux::messages.canvas_public_read_unknown") }) }, name);
    }) })
  ] });
}

// src/canvas/ComponentTools.tsx
import { useEffect as useEffect4, useState as useState7 } from "react";

// src/canvas/component-authoring.ts
var GATES = /* @__PURE__ */ new Set(["data-view-gate", "data-edit-gate"]);
function literal(value) {
  if (["expression", "field", "prop"].includes(value.kind))
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_a_literal_value_is_required"));
  if (value.value == null) return null;
  if (["string", "number", "boolean"].includes(typeof value.value))
    return value.value;
  throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_a_scalar_literal_value_is_required"));
}
function scalar(name, value) {
  return {
    name,
    kind: typeof value === "boolean" ? "boolean" : typeof value === "number" ? "number" : "string",
    value: value ?? ""
  };
}
function mergeStyles(base, override) {
  if (!override) return base;
  const layers = structuredClone(base?.layers ?? []);
  for (const layer of override.layers) {
    const index = layers.findIndex(
      (old) => (old.breakpoint ?? null) === (layer.breakpoint ?? null) && (old.state ?? null) === (layer.state ?? null)
    );
    if (index < 0) layers.push(structuredClone(layer));
    else
      layers[index] = {
        ...layers[index],
        declarations: { ...layers[index].declarations, ...layer.declarations }
      };
  }
  return { layers };
}
function detachComponent(instance, entry) {
  if (!entry) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_is_available_only_for_an_authored_compone"));
  if (instance.name !== entry.definition.name)
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_the_instance_must_match_the_component_name"));
  if (entry.body.length !== 1 || !isJsonBlock(entry.body[0]))
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_an_authored_component_must_have_one_root"));
  if (entry.body[0].repeat && instance.repeat)
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_cannot_combine_the_instance_repeat_and_th"));
  const values = /* @__PURE__ */ new Map();
  for (const prop of entry.definition.props) {
    const supplied = instance.props.find((value) => value.name === prop.name);
    if (supplied?.kind === "expression")
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_cannot_substitute_an_executable_expressio"));
    if (supplied) values.set(prop.name, supplied);
    else if (prop.default != null)
      values.set(prop.name, scalar(prop.name, prop.default));
    else if (prop.required)
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_required_prop_missing", { name: prop.name }));
  }
  const substitute = (nodes, repeatScope = false) => nodes.flatMap((node) => {
    if (node.kind === "opaque")
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_cannot_copy_executable_source"));
    if (node.kind === "text") {
      if (!node.prop) return [structuredClone(node)];
      const value = values.get(node.prop);
      const { prop: _, field: __, ...text } = node;
      if (value?.kind === "field") {
        if (repeatScope)
          throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_would_move_a_caller_field_into_a_componen"));
        return [{ ...text, field: String(value.value) }];
      }
      if (value?.kind === "prop")
        return [{ ...text, prop: String(value.value) }];
      return [{ ...text, value: value ? String(literal(value) ?? "") : "" }];
    }
    const scoped = repeatScope || !!node.repeat;
    if (node.name === "Slot") {
      const name = node.props.find((value) => value.name === "name")?.value ?? "children";
      const supplied = name === "children" ? instance.children.length ? instance.children : void 0 : instance.slots?.[String(name)];
      if (scoped && supplied?.length)
        throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_would_move_caller_slot_content_into_a_com"));
      return supplied === void 0 ? substitute(node.children, scoped) : structuredClone(supplied);
    }
    return [
      {
        ...structuredClone(node),
        props: node.props.map((prop) => {
          if (prop.kind !== "prop") return structuredClone(prop);
          const value = values.get(String(prop.value));
          if (scoped && value?.kind === "field")
            throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_would_move_a_caller_field_into_a_componen"));
          return value ? { ...structuredClone(value), name: prop.name } : scalar(prop.name, null);
        }),
        children: substitute(node.children, scoped),
        ...node.slots ? {
          slots: Object.fromEntries(
            Object.entries(node.slots).map(([name, content]) => [
              name,
              substitute(content, scoped)
            ])
          )
        } : {},
        ...node.repeat ? {
          repeat: {
            ...structuredClone(node.repeat),
            // Empty runs in the incoming Record scope, outside this node's Repeat.
            empty: substitute(node.repeat.empty ?? [], repeatScope)
          }
        } : {}
      }
    ];
  });
  const [root] = substitute(entry.body);
  if (!root || !isJsonBlock(root)) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_detach_requires_a_block_root"));
  delete root.component;
  root.style = mergeStyles(root.style, instance.style);
  root.repeat = structuredClone(instance.repeat ?? root.repeat);
  root.when = structuredClone(instance.when ?? root.when);
  for (const prop of instance.props.filter((prop2) => GATES.has(prop2.name))) {
    root.props = [
      ...root.props.filter((old) => old.name !== prop.name),
      structuredClone(prop)
    ];
  }
  return freshBlockIds(root);
}
function extractComponent(selection, name, fieldTypes) {
  const definition = readComponentDefinition({ name, props: [] });
  const fields = /* @__PURE__ */ new Map();
  const props = [];
  const reference = (field) => {
    const old = fields.get(field);
    if (old) return old;
    const type = fieldTypes[field];
    if (!type)
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_choose_declared_type", { field }));
    const name2 = `value${fields.size + 1}`;
    fields.set(field, name2);
    definition.props.push({
      name: name2,
      type,
      required: true,
      default: null,
      choices: []
    });
    props.push({ name: name2, kind: "field", value: field });
    return name2;
  };
  const visit = (node, callerScope) => {
    if (node.kind === "opaque")
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_an_authored_component_cannot_capture_executable_"));
    if (node.kind === "text") {
      if (!node.field || !callerScope) return structuredClone(node);
      if (["number", "toggle"].includes(fieldTypes[node.field]))
        throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_a_component_text_reference_needs_a_string_prop_k"));
      const { field, ...text } = node;
      return { ...text, prop: reference(field) };
    }
    if (callerScope && node.when)
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_move_this_caller_record_condition_to_the_selecte"));
    const childScope = callerScope && !node.repeat;
    return {
      ...structuredClone(node),
      props: node.props.map(
        (prop) => callerScope && prop.kind === "field" ? { ...prop, kind: "prop", value: reference(String(prop.value)) } : structuredClone(prop)
      ),
      children: node.children.map((child) => visit(child, childScope)),
      ...node.slots ? {
        slots: Object.fromEntries(
          Object.entries(node.slots).map(([key, content]) => [
            key,
            content.map((child) => visit(child, childScope))
          ])
        )
      } : {},
      ...node.repeat ? {
        repeat: {
          ...structuredClone(node.repeat),
          empty: (node.repeat.empty ?? []).map(
            (child) => visit(child, callerScope)
          )
        }
      } : {}
    };
  };
  const { repeat, when, component: _, ...plain } = selection;
  const gates = plain.props.filter((prop) => GATES.has(prop.name));
  const body = visit(
    { ...plain, props: plain.props.filter((prop) => !GATES.has(prop.name)) },
    true
  );
  body.component = definition;
  const instance = {
    kind: "block",
    name,
    isComponent: true,
    dynamic: false,
    id: selection.id,
    props: [...props, ...structuredClone(gates)],
    children: [],
    ...repeat ? { repeat: structuredClone(repeat) } : {},
    ...when ? { when: structuredClone(when) } : {}
  };
  return { body: freshBlockIds(body), instance };
}
function makeComponentProp(root, path, attribute, prop) {
  if (!root.component)
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_open_an_authored_component_to_declare_a_prop"));
  if (root.component.props.some((old) => old.name === prop.name))
    throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_this_prop_name_is_already_declared"));
  const target = getAt([root], path);
  if (!target) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_select_a_literal_value"));
  let fallback;
  let replacement;
  if (attribute === null) {
    if (target.kind !== "text" || target.field || target.prop)
      throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_select_literal_text"));
    fallback = target.value;
    replacement = { ...target, prop: prop.name };
  } else {
    if (!isJsonBlock(target)) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_select_a_literal_property"));
    const value = target.props.find((value2) => value2.name === attribute);
    if (!value) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_select_a_literal_property"));
    fallback = literal(value);
    replacement = {
      ...target,
      props: target.props.map(
        (value2) => value2.name === attribute ? { ...value2, kind: "prop", value: prop.name } : value2
      )
    };
  }
  const definition = readComponentDefinition({
    ...root.component,
    props: [...root.component.props, { ...prop, default: fallback }]
  });
  const [next] = updateAt([root], path, () => replacement);
  if (!isJsonBlock(next)) throw new NoticeError(notice("splicewire-beam-ux::messages.authoring_a_component_requires_a_block_root"));
  return { ...next, component: definition };
}

// src/canvas/ComponentTools.tsx
import { Fragment as Fragment7, jsx as jsx14, jsxs as jsxs8 } from "react/jsx-runtime";
var PROP_TYPE_LABEL = Object.fromEntries([
  ["text", "splicewire-beam-ux::messages.canvas_prop_type_text"],
  ["number", "splicewire-beam-ux::messages.canvas_prop_type_number"],
  ["toggle", "splicewire-beam-ux::messages.canvas_prop_type_toggle"],
  ["choice", "splicewire-beam-ux::messages.canvas_prop_type_choice"],
  ["link", "splicewire-beam-ux::messages.canvas_prop_type_link"],
  ["image", "splicewire-beam-ux::messages.canvas_prop_type_image"]
]);
function ComponentTools({
  doc,
  paths,
  readOnly,
  onChange
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const port = config.componentAuthoring;
  const path = paths.length === 1 ? paths[0] : null;
  const selected = path ? getAt(doc, path) : null;
  const entry = authoredEntry(
    config,
    selected && isJsonBlock(selected) ? selected.name : null
  );
  const [name, setName] = useState7("");
  const [propName, setPropName] = useState7("");
  const [property, setProperty] = useState7("");
  const [type, setType] = useState7("text");
  const [choices, setChoices] = useState7("");
  const [error, setError] = useState7(null);
  const [busy, setBusy] = useState7(false);
  const check = port?.client.componentCapabilities;
  const [admission, setAdmission] = useState7(null);
  useEffect4(() => {
    let live = true;
    if (entry && check)
      void check(entry.id).then(
        (value) => {
          if (live) setAdmission({ id: entry.id, check, value });
        },
        () => {
          if (live) setAdmission(null);
        }
      );
    return () => {
      live = false;
    };
  }, [entry?.id, check, port?.entryId]);
  const canEdit = !!entry && admission?.id === entry.id && admission.check === check && admission.value.canEdit;
  const run = (operation) => {
    try {
      operation();
      setError(null);
    } catch (reason) {
      setError([noticeOf(reason, String(reason))]);
    }
  };
  const make = async () => {
    if (!port?.client.createComponent || !paths.length || busy || readOnly)
      return;
    let created = null;
    setBusy(true);
    setError(null);
    try {
      let snapshot = doc;
      let selectedPath = paths[0];
      if (paths.length > 1) {
        snapshot = wrapBlocks(doc, paths, "flex", config.profile);
        selectedPath = paths.slice().sort(
          (a, b) => Number(a.split(".").at(-1)) - Number(b.split(".").at(-1))
        )[0];
      }
      const node = getAt(snapshot, selectedPath);
      if (!node || !isJsonBlock(node))
        throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_select_blocks"));
      const offers = collectionOffers(config.profile);
      const offer = recordOffer(
        doc,
        selectedPath,
        offers,
        config.bindingPreview?.recordCollection
      );
      const types = Object.fromEntries(
        (offer ? bindingFields(offer.schema) : []).map((field) => [
          field.path,
          field.type === "boolean" ? "toggle" : field.type === "number" || field.type === "integer" ? "number" : "text"
        ])
      );
      const extracted = extractComponent(node, name, types);
      const result = await port.client.createComponent(port.entryId, {
        title: name,
        body: [extracted.body]
      });
      created = result.id;
      await port.refresh();
      onChange(
        updateAt(snapshot, selectedPath, () => extracted.instance),
        doc
      );
      setName("");
    } catch (reason) {
      setError([
        noticeOf(reason, String(reason)),
        ...created ? [" ", notice("splicewire-beam-ux::messages.canvas_component_retained", { id: created })] : []
      ]);
    } finally {
      setBusy(false);
    }
  };
  const duplicate = async (entry2) => {
    if (!port?.client.duplicateComponent || busy || readOnly) return;
    setBusy(true);
    setError(null);
    try {
      const result = await port.client.duplicateComponent(entry2.id);
      await port.refresh();
      setError([notice("splicewire-beam-ux::messages.canvas_component_copy_created", { id: result.id })]);
    } catch (reason) {
      setError([noticeOf(reason, String(reason))]);
    } finally {
      setBusy(false);
    }
  };
  const root = doc.length === 1 && isJsonBlock(doc[0]) && doc[0].component ? doc[0] : null;
  return /* @__PURE__ */ jsxs8("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_component_authoring"), children: [
    error && /* @__PURE__ */ jsx14("p", { role: "status", children: error.map((part) => say(m, part)).join("") }),
    port?.client.createComponent && paths.length > 0 && /* @__PURE__ */ jsxs8(Fragment7, { children: [
      /* @__PURE__ */ jsxs8("label", { children: [
        m.t("splicewire-beam-ux::messages.canvas_component_name"),
        /* @__PURE__ */ jsx14(
          "input",
          {
            "aria-label": m.t("splicewire-beam-ux::messages.canvas_component_name"),
            value: name,
            disabled: readOnly || busy,
            onChange: (event) => setName(event.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsx14(
        "button",
        {
          type: "button",
          disabled: readOnly || busy || !name,
          onClick: () => void make(),
          children: m.t("splicewire-beam-ux::messages.canvas_make_component")
        }
      )
    ] }),
    entry && path && selected && isJsonBlock(selected) && /* @__PURE__ */ jsxs8(Fragment7, { children: [
      /* @__PURE__ */ jsx14(
        "button",
        {
          type: "button",
          disabled: readOnly || busy,
          onClick: () => run(
            () => onChange(
              updateAt(doc, path, () => detachComponent(selected, entry)),
              doc
            )
          ),
          children: m.t("splicewire-beam-ux::messages.canvas_detach_component")
        }
      ),
      canEdit && port?.client.duplicateComponent && /* @__PURE__ */ jsx14(
        "button",
        {
          type: "button",
          disabled: readOnly || busy,
          onClick: () => void duplicate(entry),
          children: m.t("splicewire-beam-ux::messages.canvas_duplicate_component")
        }
      )
    ] }),
    root && path && selected && isJsonBlock(selected) && /* @__PURE__ */ jsxs8("fieldset", { disabled: readOnly || busy, children: [
      /* @__PURE__ */ jsx14("legend", { children: m.t("splicewire-beam-ux::messages.canvas_make_prop_legend") }),
      /* @__PURE__ */ jsxs8("label", { children: [
        m.t("splicewire-beam-ux::messages.canvas_prop_name"),
        /* @__PURE__ */ jsx14(
          "input",
          {
            "aria-label": m.t("splicewire-beam-ux::messages.canvas_prop_name"),
            value: propName,
            onChange: (event) => setPropName(event.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxs8("label", { children: [
        m.t("splicewire-beam-ux::messages.canvas_prop_type"),
        /* @__PURE__ */ jsx14(
          "select",
          {
            "aria-label": m.t("splicewire-beam-ux::messages.canvas_prop_type"),
            value: type,
            onChange: (event) => setType(event.target.value),
            children: ["text", "number", "toggle", "choice", "link", "image"].map(
              (value) => /* @__PURE__ */ jsx14("option", { value, children: m.t(PROP_TYPE_LABEL[value]) }, value)
            )
          }
        )
      ] }),
      type === "choice" && /* @__PURE__ */ jsxs8("label", { children: [
        m.t("splicewire-beam-ux::messages.canvas_choices"),
        /* @__PURE__ */ jsx14(
          "input",
          {
            "aria-label": m.t("splicewire-beam-ux::messages.canvas_choices"),
            value: choices,
            onChange: (event) => setChoices(event.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxs8("label", { children: [
        m.t("splicewire-beam-ux::messages.canvas_literal_value"),
        /* @__PURE__ */ jsxs8(
          "select",
          {
            "aria-label": m.t("splicewire-beam-ux::messages.canvas_literal_value"),
            value: property,
            onChange: (event) => setProperty(event.target.value),
            children: [
              /* @__PURE__ */ jsx14("option", { value: "", children: m.t("splicewire-beam-ux::messages.canvas_first_literal_text") }),
              selected.props.filter(
                (prop) => ["string", "number", "boolean"].includes(prop.kind)
              ).map((prop) => /* @__PURE__ */ jsx14("option", { value: prop.name, children: prop.name }, prop.name))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx14(
        "button",
        {
          type: "button",
          disabled: !propName,
          onClick: () => run(() => {
            const text = selected.children.findIndex(
              (node) => node.kind === "text" && !node.field && !node.prop
            );
            if (!property && text < 0)
              throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_select_literal"));
            onChange(
              [
                makeComponentProp(
                  root,
                  property ? path : `${path}.${text}`,
                  property || null,
                  {
                    name: propName,
                    type,
                    required: false,
                    default: null,
                    choices: type === "choice" ? choices.split(",").map((value) => value.trim()).filter(Boolean) : []
                  }
                )
              ],
              doc
            );
          }),
          children: m.t("splicewire-beam-ux::messages.canvas_make_prop")
        }
      )
    ] })
  ] });
}

// src/canvas/CanvasRecordPicker.tsx
import { Fragment as Fragment8, jsx as jsx15, jsxs as jsxs9 } from "react/jsx-runtime";
function CanvasRecordPicker({ preview }) {
  const m = useBeamUxMessages();
  const { data } = preview;
  return /* @__PURE__ */ jsx15("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_live_record_preview"), children: preview.unavailable ? /* @__PURE__ */ jsx15("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_live_preview_unavailable") }) : preview.loading ? /* @__PURE__ */ jsx15("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_reading_live_records") }) : preview.error ? /* @__PURE__ */ jsx15("p", { role: "alert", children: say(m, preview.error) }) : data?.recordPage ? /* @__PURE__ */ jsxs9(Fragment8, { children: [
    /* @__PURE__ */ jsxs9("label", { children: [
      m.t("splicewire-beam-ux::messages.canvas_preview_record"),
      /* @__PURE__ */ jsxs9("select", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_preview_record"), value: data.selectedValue ?? "", onChange: (event) => preview.select(event.target.value), children: [
        !data.choices.length && /* @__PURE__ */ jsx15("option", { value: "", children: m.t("splicewire-beam-ux::messages.canvas_no_readable_records") }),
        data.choices.map((choice) => /* @__PURE__ */ jsx15("option", { value: choice.value, children: choice.label }, choice.value))
      ] })
    ] }),
    data.hasMore && /* @__PURE__ */ jsx15("p", { children: m.t("splicewire-beam-ux::messages.canvas_first_page_only") })
  ] }) : /* @__PURE__ */ jsx15("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_live_bindings_hint") }) });
}

// src/canvas/css.ts
var DEFAULT_CANVAS_THEME = {
  accent: "#14803f",
  // --beam-green
  accentHover: "#0f5f2e",
  // --beam-green-deep
  editAccent: "#35d07a",
  // --beam-signal (inline-edit outline)
  canvas: "#ffffff",
  // --beam-paper-raised
  ink: "#2e2c26",
  // --beam-ink
  panelBg: "#11201a",
  // --beam-rail
  rootBg: "#0d1a14",
  // --beam-rail-deep
  panelFg: "#eaf6ee",
  // --beam-rail-active
  muted: "#83998c",
  // --beam-rail-fg (60% over the rail), as an opaque colour
  fontBody: "system-ui, sans-serif",
  fontMono: "ui-monospace, monospace"
};
var theme = (t) => ({ ...DEFAULT_CANVAS_THEME, ...t });
var selectionCss = (path, accent, isComponent = false) => `[data-bd-path="${path}"]{outline:${isComponent ? `2px dotted ${accent}` : "none"} !important;outline-offset:5px;box-shadow:0 0 0 1px #fff,0 0 0 3px ${accent} !important}`;
var dropIndicatorCss = (path, edge, accent) => `[data-bd-path="${path}"]{box-shadow:inset 0 ${edge === "before" ? "2px" : "-2px"} 0 0 ${accent},inset 0 ${edge === "before" ? "4px" : "-4px"} 0 0 #fff !important;outline:none !important}`;
function veCss(t) {
  const c = theme(t);
  return `
.ve-root{position:fixed;inset:0;z-index:2147483100;display:flex;flex-direction:column;background:${c.rootBg};font-family:${c.fontBody}}
.ve-bar{display:flex;align-items:center;gap:16px;height:40px;flex:none;padding:0 16px;background:${c.panelBg};color:${c.panelFg};border-bottom:1px solid rgba(255,255,255,.08);font-family:${c.fontBody};font-size:11px;letter-spacing:.06em}
.ve-brand{display:flex;align-items:center;gap:8px;color:#fff}
.ve-mark{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:23%;background:${c.accent};color:inherit;font:600 10px/1 ${c.fontBody};letter-spacing:0}
.ve-hint{color:${c.muted}}
.ve-spacer{flex:1}
.ve-toggle{background:none;border:1px solid rgba(255,255,255,.14);border-radius:8px;color:${c.panelFg};cursor:pointer;font:inherit;font-size:11px;padding:5px 11px}
.ve-toggle:disabled{opacity:.35;cursor:not-allowed}
.ve-toggle.on{color:#fff;background:${c.accent}28;border-color:${c.accent}66}
.ve-toggle.ve-save{color:#fff;background:${c.accent};border-color:${c.accent}}
.ve-toggle.ve-save:hover{background:${c.accentHover}}
.ve-body{flex:1;min-height:0;display:flex}
.ve-palette{width:190px;flex:none;background:${c.panelBg};color:${c.panelFg};border-right:1px solid rgba(255,255,255,.08);padding:14px 12px;display:flex;flex-direction:column;gap:7px;overflow:auto}
.ve-pal-item{text-align:left;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;color:${c.panelFg};cursor:pointer;font:inherit;font-size:12px;padding:8px 11px}
.ve-pal-item:hover{color:#fff;background:${c.accent}24;border-color:${c.accent}66}
.ve-pal-note{margin-top:6px;color:${c.muted};font-size:10px;line-height:1.4}
.ve-canvas-layout{display:grid;grid-template-columns:minmax(140px,220px) minmax(0,1fr);gap:12px}
@container beam-canvas (max-width:480px){.ve-canvas-layout{grid-template-columns:minmax(0,1fr)}}
.ve-command-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px;background:${c.panelBg};color:${c.panelFg};font-family:${c.fontBody};font-size:12px;border-radius:8px;margin-bottom:12px}
.ve-command-button{display:inline-flex;align-items:center;padding:6px 10px;border:1px solid ${c.muted};border-radius:6px;background:transparent;color:inherit;font:inherit;line-height:1.4;cursor:pointer}
.ve-command-button:hover:not(:disabled){border-color:${c.accent}}
.ve-command-button:focus-visible{outline:2px solid ${c.accent};outline-offset:2px}
.ve-command-button:disabled{opacity:.45;cursor:not-allowed}
.ve-canvas-widget{width:100%;min-width:0}
.ve-outline{font-family:${c.fontBody};font-size:12px;color:${c.ink}}
.ve-outline h3{font-weight:600;margin:0 0 8px}
.ve-outline p{margin:0 0 12px}
.ve-outline-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}
.ve-outline-row button{padding:4px 7px;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.ve-outline-row button:disabled{opacity:.45;cursor:not-allowed}
.ve-outline-row[aria-selected="true"]{outline:2px solid ${c.accent};outline-offset:2px;border-radius:5px}
.ve-canvas{flex:1;overflow:auto;background:${c.canvas};color:${c.ink}}
.ve-canvas [data-bd-path]:hover{outline:1.5px dashed ${c.accent}80;outline-offset:1px}
.ve-canvas [data-bd-component]:hover{outline:1.5px dotted ${c.accent};outline-offset:1px}
.ve-canvas [contenteditable="true"]{outline:2px solid ${c.editAccent} !important;cursor:text}
.ve-canvas .ve-island{position:relative}
.ve-canvas .ve-opaque{position:relative}
.ve-opaque-src{margin:0;padding:10px 12px;background:rgba(0,0,0,.05);border:1px dashed rgba(0,0,0,.18);border-radius:8px;font-family:${c.fontMono};font-size:11px;white-space:pre-wrap;color:color-mix(in srgb, ${c.ink} 70%, ${c.canvas});overflow:auto}
.ve-mdx-block{position:relative}
.ve-mdx-handle{display:inline-flex;align-items:center;gap:6px;cursor:pointer;font:600 10px ${c.fontBody};letter-spacing:.1em;text-transform:uppercase;color:color-mix(in srgb, ${c.ink} 70%, ${c.canvas});background:rgba(0,0,0,.05);border:1px solid rgba(0,0,0,.14);border-radius:6px;padding:3px 9px;margin-bottom:8px;user-select:none}
.ve-mdx-handle:hover{color:${c.accentHover};border-color:${c.accent}80}
.beam-content-ref{border:1px solid rgba(0,0,0,.14);border-radius:10px;overflow:hidden;margin:12px 0;background:#fff}
.beam-content-ref-bar{display:flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(0,0,0,.04);border-bottom:1px solid rgba(0,0,0,.1)}
.beam-content-ref-tag{font:600 10px ${c.fontBody};letter-spacing:.1em;text-transform:uppercase;color:color-mix(in srgb, ${c.ink} 70%, ${c.canvas})}
.beam-content-ref-pick{margin-left:auto;font:11px ${c.fontBody};color:${c.ink};background:${c.canvas};border:1px solid rgba(0,0,0,.16);border-radius:6px;padding:3px 6px;max-width:220px}
.beam-content-ref-body{padding:12px 14px;color:${c.ink}}
/* mdxeditor popups (link dialog, selects) must sit ABOVE the fixed editor panels. */
.mdxeditor-popup-container{z-index:2147483600 !important}
.ve-canvas .ve-island::before,.pe-canvas .ve-island::before{content:"\u25C6 component";position:absolute;top:0;left:0;z-index:5;background:${c.panelBg};color:${c.muted};font:10px ${c.fontBody};letter-spacing:.1em;padding:2px 6px;border-radius:0 0 6px 0;opacity:0;pointer-events:none}
.ve-canvas .ve-island:hover::before,.pe-canvas .ve-island:hover::before{opacity:.9}
.ve-canvas .ve-gated::before,.pe-canvas .ve-gated::before{content:"sealed"}
.ve-canvas .ve-gated::after,.pe-canvas .ve-gated::after{content:"";position:absolute;inset:0;z-index:4;outline:1.5px dashed #E0A030;outline-offset:-1px;pointer-events:none}
.ve-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:2px;padding:10px 16px;border-bottom:1px solid rgba(255,255,255,.08);font-family:${c.fontBody};font-size:11px}
.ve-crumb-seg{display:inline-flex;align-items:center;gap:2px}
.ve-crumb-sep{color:${c.muted};margin:0 2px}
.ve-crumb{background:none;border:none;color:${c.muted};cursor:pointer;font:inherit;padding:2px 4px;border-radius:4px}
.ve-crumb:hover:not(:disabled){color:#fff;background:rgba(255,255,255,.08)}
.ve-crumb:disabled{color:${c.panelFg};cursor:default}
.ve-menu{position:fixed;z-index:2147483500;background:${c.panelBg};border:1px solid rgba(255,255,255,.14);border-radius:8px;box-shadow:0 12px 32px -10px rgba(0,0,0,.6);padding:4px;min-width:150px;font-family:${c.fontBody};font-size:12px}
.ve-menu-item{display:block;width:100%;text-align:left;background:none;border:none;color:${c.panelFg};cursor:pointer;padding:7px 10px;border-radius:5px;font:inherit;white-space:nowrap}
.ve-menu-item:not(:disabled):hover{background:${c.accent}28;color:#fff}
.ve-menu-item.danger:not(:disabled):hover{background:#e0433033;color:#ff8a7a}
.ve-menu-item:disabled{opacity:.35;cursor:not-allowed}
.ve-insp-h{font-family:${c.fontBody};font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:${c.muted}}
.ve-src{margin-top:auto;border-top:1px solid rgba(255,255,255,.08);padding:12px 16px}
.ve-src pre{margin:6px 0 0;font-family:${c.fontMono};font-size:10px;line-height:1.5;color:${c.muted};white-space:pre-wrap;max-height:180px;overflow:auto}
${inspectorCss(c)}
`;
}
var inspectorPalette = (c) => {
  const tokens = {
    background: c.panelBg,
    foreground: c.panelFg,
    card: c.panelBg,
    "card-foreground": c.panelFg,
    muted: "rgba(255,255,255,.06)",
    "muted-foreground": c.muted,
    accent: "rgba(255,255,255,.08)",
    "accent-foreground": c.panelFg,
    secondary: "rgba(255,255,255,.08)",
    "secondary-foreground": c.panelFg,
    border: "rgba(255,255,255,.14)",
    input: "rgba(255,255,255,.18)",
    ring: c.accent
  };
  const vars = Object.entries(tokens).map(([name, value]) => `--${name}:${value};--color-${name}:${value}`).join(";");
  return `[data-frame-region="inspector"]{${vars};color:${c.panelFg}}`;
};
var inspectorCss = (c) => `
${inspectorPalette(c)}
[data-frame-region="inspector"]{padding:16px}
[data-frame-region="inspector"][data-frame-inspector-empty]{padding:0}
.ve-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.ve-chip{display:inline-flex;align-items:center;gap:6px;height:28px;background:var(--muted);border:1px solid var(--border);border-radius:6px;padding:0 4px 0 10px;font-size:13px;color:var(--foreground)}
.ve-chip button{background:none;border:none;color:var(--muted-foreground);cursor:pointer;font-size:15px;line-height:1;padding:0 4px}
.ve-chip button:hover{color:var(--foreground)}
.ve-chip-in{background:transparent;border:1px dashed var(--border);border-radius:6px;color:var(--foreground);font:inherit;font-size:13px;height:28px;padding:0 10px;width:104px}
.ve-chip-in:focus{outline:none;border-style:solid;border-color:var(--ring)}
.ve-kv{display:flex;gap:6px;align-items:center;margin-bottom:6px}
.ve-kv input{flex:1;min-width:0;height:36px;background:transparent;border:1px solid var(--border);border-radius:8px;color:var(--foreground);font-size:13px;padding:0 12px}
.ve-kv input:focus{outline:none;border-color:var(--ring)}
.ve-kv input[readonly]{color:var(--muted-foreground);background:var(--muted)}
.ve-kv button{background:none;border:none;color:var(--muted-foreground);cursor:pointer;font-size:15px;padding:0 6px}
.ve-kv button:hover{color:var(--foreground)}
.ve-add{align-self:flex-start;background:none;border:1px dashed var(--border);border-radius:8px;color:var(--muted-foreground);cursor:pointer;font:inherit;font-size:13px;height:32px;padding:0 12px}
.ve-add:hover{color:var(--foreground);border-color:var(--ring)}
`;
function peCss(t) {
  const c = theme(t);
  return `
.pe-canvas{position:relative;box-sizing:border-box;min-width:0;padding-top:40px}
.pe-canvas [data-bd-path]:hover{outline:1.5px dashed ${c.accent}80;outline-offset:1px}
.pe-canvas [data-bd-component]:hover{outline:1.5px dotted ${c.accent};outline-offset:1px}
.pe-canvas [contenteditable="true"]{outline:2px solid ${c.editAccent} !important;cursor:text}
.pe-canvas .ve-island{position:relative}
.pe-bar{box-sizing:border-box;position:fixed;top:0;left:0;right:0;z-index:2147483201;display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;background:${c.panelBg};color:${c.panelFg};border-bottom:1px solid rgba(255,255,255,.1);font-family:${c.fontBody};font-size:11px}
/* Keep the summary in the 40px bar; expanding fields must not change its flex-item height.
   The bar stacks above the floating panels so this dropdown remains clickable over Insert. */
.pe-modal{position:fixed;inset:0;z-index:2147483202;display:grid;place-items:center;background:rgba(0,0,0,.45);padding:14px;box-sizing:border-box}
.pe-modal-content{box-sizing:border-box;width:min(440px,100%);max-height:calc(100dvh - 28px);overflow:auto;padding:20px;border-radius:8px;background:${c.panelBg};color:${c.panelFg};font-family:${c.fontBody}}
.pe-page-settings{flex:none}
.pe-page-settings summary{cursor:pointer}
.pe-page-settings-fields{position:fixed;top:40px;left:14px;box-sizing:border-box;width:min(360px,calc(100vw - 28px));max-height:calc(100dvh - 54px);overflow:auto;display:grid;gap:10px;padding:14px;background:${c.panelBg};color:${c.panelFg};border:1px solid rgba(255,255,255,.16);border-radius:0 0 8px 8px;box-shadow:0 12px 30px rgba(0,0,0,.3);font-size:12px}
.pe-page-settings-fields p{margin:0;line-height:1.4}
.pe-page-settings-fields label{display:grid;gap:4px}
.pe-page-settings-fields input,.pe-page-settings-fields select{box-sizing:border-box;width:100%;min-width:0;padding:6px 8px;border:1px solid rgba(255,255,255,.24);border-radius:4px;background:${c.rootBg};color:${c.panelFg};font:inherit}
.pe-brand{display:flex;align-items:center;gap:8px;color:#fff}
.pe-mark{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:23%;background:${c.accent};color:inherit;font:600 10px/1 ${c.fontBody};letter-spacing:0}
.pe-btn{background:none;border:1px solid rgba(255,255,255,.16);border-radius:8px;color:${c.panelFg};cursor:pointer;font:inherit;font-size:11px;padding:5px 12px}
.pe-btn:hover{color:#fff;border-color:${c.accent}80}
.pe-btn:disabled{opacity:.35;cursor:not-allowed}
.pe-btn.primary{background:${c.accent};border-color:${c.accent};color:#fff}
.pe-panel{position:fixed;top:40px;bottom:14px;width:300px;z-index:2147483200;background:${c.panelBg};border:1px solid rgba(255,255,255,.1);border-top:none;overflow:auto;box-shadow:0 24px 60px -18px rgba(0,0,0,.6)}
.pe-panel::after{content:"";display:block;flex:none;position:sticky;bottom:0;height:28px;margin-top:auto;pointer-events:none;background:linear-gradient(to bottom,transparent,${c.panelBg})}
.pe-left{left:0;width:200px;padding:14px 12px;display:flex;flex-direction:column;gap:7px;border-left:none;border-radius:0 0 12px 0}
.pe-right{right:0;border-right:none;border-radius:0 0 0 12px}
.pe-comp-badge{margin:-6px 16px 6px;font-family:${c.fontBody};font-size:10px;letter-spacing:.08em;color:${c.editAccent}}
.pe-draft{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;border:1px solid ${c.editAccent};color:${c.editAccent};font-size:10px;letter-spacing:.06em;text-transform:uppercase}
.pe-versions{right:0;width:320px;padding:14px 14px 20px;border-right:none;border-radius:0 0 0 12px;display:flex;flex-direction:column;gap:10px}
.pe-versions h3{margin:0;font-family:${c.fontBody};font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:${c.panelFg}}
.pe-version{display:flex;align-items:baseline;gap:8px;padding:8px 0;border-top:1px solid rgba(255,255,255,.08);font-family:${c.fontBody};font-size:11px;color:${c.panelFg}}
.pe-version-text{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
.pe-version-ref{color:#fff;min-width:0;overflow-wrap:anywhere}
.pe-version-label{min-width:0;opacity:.75;overflow-wrap:anywhere}
.pe-version>.pe-btn{flex:none}
.pe-version-tag{flex:none;white-space:nowrap;font-size:9px;letter-spacing:.06em;text-transform:uppercase;padding:2px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.2)}
.pe-version-tag.published{border-color:${c.accent};color:${c.editAccent}}
.pe-version-tag.head{border-color:${c.editAccent};color:${c.editAccent}}
.pe-confirm{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid ${c.editAccent};border-radius:10px;font-family:${c.fontBody};font-size:11px;color:${c.panelFg}}
.pe-confirm-actions{display:flex;gap:8px}
${inspectorCss(c)}
`;
}

// src/canvas/insert.ts
function insertRelativeTo(doc, selectedPath, make) {
  const target = selectedPath && getAt(doc, selectedPath) ? selectedPath : "0";
  const node = getAt(doc, target);
  if (doc.length === 0) {
    return insertInto(doc, "", 0, freshBlockIds(make()));
  }
  if (!node || !isJsonBlock(node)) return doc;
  if (isLeafText(node) || target !== "0") {
    return insertInto(doc, parentOf(target) || "", indexOf(target) + 1, freshBlockIds(make()));
  }
  return insertInto(doc, target, node.children.length, freshBlockIds(make()));
}

// src/canvas/templates.ts
var named = (labelKey, make) => ({ label: englishBeamUxMessages.t(labelKey), labelKey, make });
var block = (name, props = {}, text) => ({
  kind: "block",
  name,
  isComponent: false,
  props: [
    ...props.className !== void 0 ? [{ name: "className", kind: "string", value: props.className }] : [],
    ...props.style !== void 0 ? [{ name: "style", kind: "string", value: props.style }] : []
  ],
  children: text !== void 0 ? [{ kind: "text", value: text }] : [],
  dynamic: false
});
var mdxBlock = () => ({
  kind: "block",
  name: "Mdx",
  isComponent: true,
  props: [],
  children: [],
  dynamic: false
});
var DEFAULT_BLOCK_TEMPLATES = [
  named("splicewire-beam-ux::messages.canvas_template_section", (m = englishBeamUxMessages) => block("section", { className: "section", style: "padding:40px" }, m.t("splicewire-beam-ux::messages.canvas_template_new_section"))),
  named("splicewire-beam-ux::messages.canvas_template_heading", (m = englishBeamUxMessages) => block("h2", { className: "heading", style: "font-size:32px" }, m.t("splicewire-beam-ux::messages.canvas_template_new_heading"))),
  named("splicewire-beam-ux::messages.canvas_template_text", (m = englishBeamUxMessages) => block("p", { className: "body" }, m.t("splicewire-beam-ux::messages.canvas_template_new_paragraph"))),
  // Rich MDX content — renders the injected MdxView/MdxEdit island.
  named("splicewire-beam-ux::messages.canvas_template_content", mdxBlock),
  named("splicewire-beam-ux::messages.canvas_template_button", (m = englishBeamUxMessages) => block("button", { className: "btn", style: "padding:12px 20px;cursor:pointer" }, m.t("splicewire-beam-ux::messages.canvas_template_new_button"))),
  named("splicewire-beam-ux::messages.canvas_template_row", () => block("div", { className: "row", style: "display:flex;gap:12px" })),
  named("splicewire-beam-ux::messages.canvas_template_divider", () => block("hr", { style: "border:none;border-top:1px solid rgba(0,0,0,.12);margin:24px 0" }))
];
var DEFAULT_CLASS_SUGGESTIONS = [
  "flex",
  "grid",
  "block",
  "hidden",
  "items-center",
  "justify-between",
  "gap-4",
  "p-4",
  "p-8",
  "px-6",
  "py-3",
  "mt-4",
  "mb-6",
  "text-center",
  "text-lg",
  "text-2xl",
  "font-semibold",
  "rounded-lg",
  "rounded-xl",
  "shadow",
  "w-full",
  "max-w-2xl"
];
var DEFAULT_VAR_SUGGESTIONS = [
  "var(--fg)",
  "var(--bg)",
  "var(--surface)",
  "var(--accent)",
  "var(--muted)",
  "var(--border)"
];

// src/canvas/CanvasWidget.tsx
import { jsx as jsx16, jsxs as jsxs10 } from "react/jsx-runtime";
var TEMPLATE_DATA_KEY = "application/x-beam-ux-template";
var EMPTY_DOC = [];
function siblingPath(path, delta) {
  const parent = parentOf(path);
  const idx = indexOf(path) + delta;
  if (idx < 0) return null;
  return parent === "" ? String(idx) : `${parent}.${idx}`;
}
function samePropList(a, b) {
  if (a.length !== b.length) return false;
  const key = (props) => props.map((p) => JSON.stringify([p.name, p.kind, p.value])).sort().join("\0");
  return key(a) === key(b);
}
function countNodes(nodes) {
  let n = 0;
  for (const node of nodes) {
    n += 1;
    if (isJsonBlock(node)) n += countNodes([...node.children, ...Object.values(node.slots ?? {}).flat()]);
  }
  return n;
}
function CanvasWidget({
  value,
  formData,
  onChange,
  editShellMount: mount,
  readonly: readOnly = false,
  theme: theme2,
  hideBreadcrumb = false
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const selection = useCanvasSelection();
  const [commandError, setCommandError] = useState8(null);
  const { selection: styleSelection } = useStyleSelection();
  const doc = value ?? formData ?? EMPTY_DOC;
  const preview = useCanvasBindings(config.bindingPreview, doc);
  const runtime = config.bindingPreview ? { ...config, bindings: preview.data?.bindings ?? config.bindings, record: preview.data?.record ?? void 0 } : config;
  const allTemplates = useMemo(() => (config.blockTemplates ?? DEFAULT_BLOCK_TEMPLATES).filter((template) => config.MdxEdit !== void 0 || template.make().name !== "Mdx"), [config.blockTemplates, config.MdxEdit]);
  const accent = theme2?.accent ?? DEFAULT_CANVAS_THEME.accent;
  const [editing, setEditing] = useState8(null);
  const firstClickPath = useRef3(null);
  const [dragPath, setDragPath] = useState8(null);
  const [dropTarget, setDropTarget] = useState8(null);
  const [menu, setMenu] = useState8(null);
  const sel = mount?.selectedNodeId ?? null;
  if (config.profile) assertDocRegistry(doc, config.registry);
  const templates = useMemo(() => config.profile ? profileTemplates(allTemplates, config.profile, doc, sel, config.registry) : allTemplates, [allTemplates, config.profile, config.registry, doc, sel]);
  const setSel = (path, add = false) => {
    selection.setPaths(path ? add ? selection.paths.includes(path) ? selection.paths.filter((p) => p !== path) : [...selection.paths, path] : [path] : []);
    mount?.selectNode(path);
  };
  const emit = (next) => {
    if (readOnly || next === doc) return;
    onChange?.(next);
    mount?.markDirty(true);
  };
  const docRef = useRef3(doc);
  docRef.current = doc;
  const readOnlyRef = useRef3(readOnly);
  readOnlyRef.current = readOnly;
  const alive = useRef3(true);
  useEffect5(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const emitFromRef = (next) => {
    if (readOnly || next === docRef.current) return;
    onChange?.(next);
    mount?.markDirty(true);
  };
  useEffect5(() => {
    selection.register({ doc, readOnly, editBinding: (path, change) => {
      if (readOnlyRef.current) return;
      const node = getAt(docRef.current, path);
      if (!node || !isJsonBlock(node) || isEditGated(config, node)) return;
      const next = change(node);
      if (next !== node) emitFromRef(updateAt(docRef.current, path, () => next));
    }, editStyle: (paths, layer, property, value2) => {
      if (readOnly) return;
      emitFromRef(editStyles(docRef.current, paths, layer, property, value2, config.styleRegistry ?? DEFAULT_STYLE_REGISTRY));
    } });
    return () => selection.register(null);
  }, [doc, readOnly, config.styleRegistry, config.can, selection.register]);
  useEffect5(() => {
    if (sel && !selection.paths.includes(sel)) selection.setPaths([sel]);
    if (!sel && selection.paths.length) selection.setPaths([]);
  }, [sel]);
  const command = (run) => {
    if (readOnlyRef.current) return;
    try {
      emitFromRef(run());
      setSel(null);
      setCommandError(null);
    } catch (error) {
      setCommandError(noticeOf(error, String(error)));
    }
  };
  const copy2 = async (cut = false) => {
    if (cut && readOnly) return;
    try {
      if (!navigator.clipboard?.writeText) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_clipboard_unavailable"));
      const snapshot = docRef.current, paths = [...selection.paths];
      await navigator.clipboard.writeText(clipboardText(snapshot, paths));
      if (!alive.current) return;
      if (cut) {
        if (readOnlyRef.current) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cut_read_only"));
        if (docRef.current !== snapshot) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_cut_doc_changed"));
        command(() => removeBlocks(docRef.current, paths));
      }
      setCommandError(null);
    } catch (error) {
      setCommandError(noticeOf(error, String(error)));
    }
  };
  const paste = async () => {
    if (readOnly) return;
    try {
      if (!navigator.clipboard?.readText) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_clipboard_unavailable"));
      const snapshot = docRef.current, target = sel ?? "";
      const nodes = parseClipboard(await navigator.clipboard.readText());
      if (!alive.current) return;
      if (readOnlyRef.current) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_editor_read_only"));
      if (docRef.current !== snapshot) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_paste_doc_changed"));
      const parent = target ? getAt(docRef.current, target) : null;
      if (parent && isJsonBlock(parent) && (isEditGated(config, parent) || isIsland(config, parent.name))) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_paste_editable_container"));
      command(() => pasteBlocks(docRef.current, target, nodes, config.profile, config.styleRegistry));
    } catch (error) {
      setCommandError(noticeOf(error, String(error)));
    }
  };
  useEffect5(() => {
    if (!mount) return;
    return mount.registerNodeAccess({
      getNode: (nodeId) => {
        const node = getAt(docRef.current, nodeId);
        if (!node || !isJsonBlock(node)) return null;
        const { schema, attrs } = blockStyleFields(node, config.profile ? profileAttrs(node, config.profile) : attrsSchemaFor(node, config.entitlementKeys ?? [], m), config.styleRegistry, m);
        return { type: node.name ?? "fragment", attrsSchema: schema, attrs };
      },
      setNodeAttrs: (nodeId, attrs) => {
        const node = getAt(docRef.current, nodeId);
        if (!node || !isJsonBlock(node)) return;
        const { bdStyle, ...props } = attrs;
        const changed = config.profile ? setProfileAttrs(node, props, config.profile) : setAttrs(node, props);
        const next = bdStyle === void 0 ? changed : applyBlockStyle(changed, bdStyle);
        if (samePropList(node.props, next.props) && JSON.stringify(node.style ?? { layers: [] }) === JSON.stringify(next.style ?? { layers: [] })) return;
        emitFromRef(updateAt(docRef.current, nodeId, () => next));
      }
    });
  }, [doc, config.entitlementKeys, config.profile]);
  useEffect5(() => {
    if (!mount) return;
    mount.publishCandidates(templates.map((t) => ({ nodeType: t.label, label: t.labelKey ? m.t(t.labelKey) : t.label })));
    return mount.registerInsertHandler((candidate) => {
      const nodeType = candidate?.nodeType;
      const template = templates.find((t) => t.label === nodeType);
      if (template) emitFromRef(insertRelativeTo(docRef.current, sel, template.make));
    });
  }, [doc, sel, templates]);
  useEffect5(() => {
    if (!mount) return;
    return mount.registerFlush(async () => {
      const active = document.activeElement;
      const editing2 = active?.isContentEditable || active?.getAttribute("contenteditable") === "true";
      if (active && editing2 && active.closest("[data-bd-path]")) active.blur();
    });
  }, [mount]);
  useEffect5(() => {
    mount?.publishConformance({
      nodes: countNodes(doc),
      requiredTotal: 0,
      requiredFilled: 0,
      grammarValid: true,
      incompleteNodeIds: []
    });
  }, [doc]);
  const onCanvasClick = (e) => {
    if (e.target.closest("[data-prose-edit]")) return;
    const el = e.target.closest("[data-bd-path]");
    const path = el ? el.getAttribute("data-bd-path") : null;
    if (e.detail === 1) firstClickPath.current = { path };
    if (editing && path === editing) return;
    e.preventDefault();
    setSel(path, e.ctrlKey || e.metaKey || e.shiftKey);
    setEditing(null);
  };
  const onCanvasDbl = (e) => {
    if (e.target.closest("[data-prose-edit]")) return;
    const p = firstClickPath.current ? firstClickPath.current.path : e.target.closest("[data-bd-path]")?.getAttribute("data-bd-path");
    firstClickPath.current = null;
    const node = p ? getAt(doc, p) : null;
    if (!readOnly && p && node && isJsonBlock(node) && config.profile && proseRole(node.name, config.profile)) setEditing(p);
  };
  const onCanvasContextMenu = (e) => {
    const p = e.target.closest("[data-bd-path]")?.getAttribute("data-bd-path");
    if (!p) return;
    e.preventDefault();
    setSel(p);
    setMenu({ x: e.clientX, y: e.clientY, path: p });
  };
  const dnd = {
    onDragStart: (path) => setDragPath(path),
    onDragOverNode: (path, edge) => setDropTarget({ path, edge }),
    onDrop: (dataTransfer) => {
      const templateNodeType = dataTransfer?.getData(TEMPLATE_DATA_KEY);
      if (dropTarget && templateNodeType) {
        const offered = config.profile ? profileTemplatesAtParent(allTemplates, config.profile, doc, parentOf(dropTarget.path), config.registry) : allTemplates;
        const template = offered.find((t) => t.label === templateNodeType);
        if (template) {
          const index = indexOf(dropTarget.path) + (dropTarget.edge === "after" ? 1 : 0);
          emit(insertInto(doc, parentOf(dropTarget.path), index, freshBlockIds(template.make(m))));
        }
      } else if (dropTarget && dragPath) {
        const move = dropTarget.edge === "before" ? moveBefore : moveAfter;
        emit(move(doc, dragPath, dropTarget.path));
      }
      setDragPath(null);
      setDropTarget(null);
    },
    onDragEnd: () => {
      setDragPath(null);
      setDropTarget(null);
    }
  };
  const contextMenuActions = (path) => {
    const prev = siblingPath(path, -1);
    const next = siblingPath(path, 1);
    return [
      { label: m.t("splicewire-beam-ux::messages.canvas_menu_duplicate"), onSelect: () => command(() => {
        const node = getAt(docRef.current, path), parent = parentOf(path) ? getAt(docRef.current, parentOf(path)) : null;
        if (!node) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_selection_gone"));
        assertPasteProfile([node], config.profile, parent, config.styleRegistry);
        return duplicateAt(docRef.current, path);
      }) },
      {
        label: m.t("splicewire-beam-ux::messages.canvas_menu_move_up"),
        disabled: !prev || !getAt(doc, prev),
        onSelect: () => {
          if (prev) emit(moveBefore(doc, path, prev));
        }
      },
      {
        label: m.t("splicewire-beam-ux::messages.canvas_menu_move_down"),
        disabled: !next || !getAt(doc, next),
        onSelect: () => {
          if (next) emit(moveAfter(doc, path, next));
        }
      },
      {
        label: m.t("splicewire-beam-ux::messages.canvas_menu_insert"),
        children: (config.profile ? profileTemplates(allTemplates, config.profile, doc, path, config.registry) : allTemplates).map((t) => ({
          label: t.labelKey ? m.t(t.labelKey) : t.label,
          onSelect: () => emit(insertRelativeTo(doc, path, () => t.make(m)))
        }))
      },
      {
        label: m.t("splicewire-beam-ux::messages.canvas_menu_delete"),
        danger: true,
        disabled: path === "0",
        onSelect: () => {
          if (path === "0") return;
          emit(removeAt(doc, path));
          if (sel === path) setSel(null);
        }
      }
    ];
  };
  return /* @__PURE__ */ jsx16(CanvasRuntimeProvider, { config: runtime, children: /* @__PURE__ */ jsxs10("div", { className: "ve-canvas-widget", onDoubleClick: onCanvasDbl, onClickCapture: (event) => {
    if (event.detail === 1 && !event.target.closest(".ve-canvas")) firstClickPath.current = null;
  }, onKeyDown: (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.target.closest('input,textarea,[contenteditable="true"]')) return;
    const key = event.key.toLowerCase();
    if (["c", "x", "v"].includes(key)) {
      event.preventDefault();
      if (key === "v") void paste();
      else void copy2(key === "x");
    }
  }, style: { containerType: "inline-size", containerName: "beam-canvas", width: styleSelection.breakpoint ? (config.styleRegistry ?? DEFAULT_STYLE_REGISTRY).breakpoints[styleSelection.breakpoint] : void 0, maxWidth: "100%" }, children: [
    /* @__PURE__ */ jsx16("style", { "data-beam-block-style": "", "data-beam-canvas-preview": "", children: compileEntryStyles(stylesIn(doc), config.styleRegistry, { container: "beam-canvas", state: styleSelection.state }).css }),
    /* @__PURE__ */ jsxs10("div", { className: "ve-command-bar", role: "toolbar", "aria-label": m.t("splicewire-beam-ux::messages.canvas_block_commands"), children: [
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: !selection.paths.length, onClick: () => void copy2(), children: m.t("splicewire-beam-ux::messages.canvas_copy_blocks") }),
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: readOnly || !selection.paths.length, onClick: () => void copy2(true), children: m.t("splicewire-beam-ux::messages.canvas_cut_blocks") }),
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: readOnly, onClick: () => void paste(), children: m.t("splicewire-beam-ux::messages.canvas_paste_into", { target: sel ?? m.t("splicewire-beam-ux::messages.canvas_binding_document") }) }),
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: readOnly || !selection.paths.length, onClick: () => command(() => wrapBlocks(docRef.current, selection.paths, "flex", config.profile)), children: m.t("splicewire-beam-ux::messages.canvas_wrap_flex") }),
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: readOnly || !selection.paths.length, onClick: () => command(() => wrapBlocks(docRef.current, selection.paths, "grid", config.profile)), children: m.t("splicewire-beam-ux::messages.canvas_wrap_grid") }),
      /* @__PURE__ */ jsx16("button", { className: "ve-command-button", type: "button", disabled: readOnly || selection.paths.length !== 1, onClick: () => command(() => unwrapBlock(docRef.current, selection.paths[0], config.profile)), children: m.t("splicewire-beam-ux::messages.canvas_unwrap") }),
      /* @__PURE__ */ jsx16("span", { children: m.t("splicewire-beam-ux::messages.canvas_blocks_selected_bar", { count: selection.paths.length }) })
    ] }),
    /* @__PURE__ */ jsx16(ComponentTools, { doc, paths: selection.paths, readOnly, onChange: (next, expected) => {
      if (readOnlyRef.current || docRef.current !== expected) throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_session_changed_component_op"));
      emitFromRef(next);
      setSel(null);
    } }),
    config.bindingPreview && /* @__PURE__ */ jsx16(CanvasRecordPicker, { preview }),
    /* @__PURE__ */ jsx16(CanvasBindingWarnings, { doc, profile: config.profile, pagePublic: preview.data?.pagePublic ?? config.bindingPreview?.pagePublic, recordCollection: config.bindingPreview?.recordCollection }),
    commandError && /* @__PURE__ */ jsx16("p", { role: "alert", children: say(m, commandError) }),
    /* @__PURE__ */ jsxs10("div", { className: "ve-canvas-layout", children: [
      /* @__PURE__ */ jsx16(CanvasOutline, { doc, onSelect: setSel, onHide: (path, hidden) => command(() => editStyles(docRef.current, [path], { breakpoint: styleSelection.breakpoint, state: null }, "display", hidden ? "none" : null, config.styleRegistry ?? DEFAULT_STYLE_REGISTRY)) }),
      /* @__PURE__ */ jsxs10("div", { style: { minWidth: 0 }, children: [
        selection.paths.filter((path) => path !== sel).map((path) => {
          const node = getAt(doc, path);
          return /* @__PURE__ */ jsx16("style", { dangerouslySetInnerHTML: { __html: selectionCss(path, accent, !!node && isJsonBlock(node) && node.isComponent) } }, path);
        }),
        sel && (() => {
          const selNode = getAt(doc, sel);
          const selIsComponent = !!selNode && isJsonBlock(selNode) && selNode.isComponent;
          return /* @__PURE__ */ jsx16("style", { dangerouslySetInnerHTML: { __html: selectionCss(sel, accent, selIsComponent) } });
        })(),
        dropTarget && /* @__PURE__ */ jsx16(
          "style",
          {
            dangerouslySetInnerHTML: {
              __html: dropIndicatorCss(dropTarget.path, dropTarget.edge, accent)
            }
          }
        ),
        !hideBreadcrumb && sel && /* @__PURE__ */ jsx16(Breadcrumb, { doc, path: sel, onSelect: setSel }),
        /* @__PURE__ */ jsx16(
          "div",
          {
            className: "ve-canvas",
            onClickCapture: onCanvasClick,
            onContextMenu: onCanvasContextMenu,
            children: /* @__PURE__ */ jsx16(
              CanvasSiblings,
              {
                nodes: doc,
                parent: "",
                editing,
                onEditProse: (parent, start, end, body) => {
                  const replace = (children) => [...children.slice(0, start), ...body, ...children.slice(end)];
                  emit(parent ? updateAt(doc, parent, (node) => isJsonBlock(node) ? { ...node, children: replace(node.children) } : node) : replace(doc));
                },
                onEditMd: (p, md) => emit(updateAt(doc, p, (node) => isJsonBlock(node) ? setProp(node, "md", md, "string") : node)),
                dnd
              }
            )
          }
        ),
        menu && /* @__PURE__ */ jsx16(
          ContextMenu,
          {
            state: menu,
            onClose: () => setMenu(null),
            actions: contextMenuActions(menu.path)
          }
        )
      ] })
    ] })
  ] }) });
}

// src/canvas/CanvasPalette.tsx
import { Fragment as Fragment9, jsx as jsx17, jsxs as jsxs11 } from "react/jsx-runtime";
function CanvasPalette() {
  const m = useBeamUxMessages();
  const mount = useEditShellMount();
  const candidates = mount.candidates;
  if (candidates.length === 0) {
    return /* @__PURE__ */ jsx17("div", { className: "ve-pal-note", children: m.t("splicewire-beam-ux::messages.canvas_nothing_insertable") });
  }
  return /* @__PURE__ */ jsxs11(Fragment9, { children: [
    /* @__PURE__ */ jsx17("div", { className: "ve-insp-h", children: m.t("splicewire-beam-ux::messages.canvas_insert_block") }),
    candidates.map((c) => /* @__PURE__ */ jsxs11(
      "button",
      {
        type: "button",
        className: "ve-pal-item",
        draggable: true,
        onDragStart: (e) => e.dataTransfer.setData(TEMPLATE_DATA_KEY, c.nodeType),
        onClick: () => mount.insert(c),
        children: [
          "+ ",
          c.label
        ]
      },
      c.nodeType
    )),
    /* @__PURE__ */ jsx17("div", { className: "ve-pal-note", children: m.t("splicewire-beam-ux::messages.canvas_palette_hint") })
  ] });
}

// src/canvas/BlockInspector.tsx
import { useEffect as useEffect8, useId, useRef as useRef5, useState as useState13 } from "react";
import { useEditShellMount as useEditShellMount2 } from "@schemastud/frame/editor";
import { SchemaForm as SchemaForm2 } from "@schemastud/seam";

// src/editor/MediaPicker.tsx
import { useEffect as useEffect6, useRef as useRef4, useState as useState9 } from "react";
import { jsx as jsx18, jsxs as jsxs12 } from "react/jsx-runtime";
function MediaPicker({ label, library, onChoose }) {
  const m = useBeamUxMessages();
  const [open, setOpen] = useState9(false);
  const [items, setItems] = useState9(null);
  const [busy, setBusy] = useState9(false);
  const [error, setError] = useState9(null);
  const sequence = useRef4(0);
  const choose = useRef4(onChoose);
  choose.current = onChoose;
  const trigger = useRef4(null);
  useEffect6(() => () => {
    sequence.current++;
  }, []);
  const close = () => {
    sequence.current++;
    setOpen(false);
    setBusy(false);
    trigger.current?.focus();
  };
  const load = async () => {
    const request = ++sequence.current;
    setOpen(true);
    setBusy(true);
    setItems(null);
    setError(null);
    try {
      const result = await library.list();
      if (request === sequence.current) setItems(result.items);
    } catch (reason) {
      if (request === sequence.current) setError(noticeOf(reason, notice("splicewire-beam-ux::messages.editor_images_load_failed")));
    } finally {
      if (request === sequence.current) setBusy(false);
    }
  };
  const upload = async (file) => {
    const request = ++sequence.current;
    setBusy(true);
    setError(null);
    try {
      const image = await library.upload(file);
      if (request === sequence.current) {
        choose.current(image.url);
        close();
      }
    } catch (reason) {
      if (request === sequence.current) setError(noticeOf(reason, notice("splicewire-beam-ux::messages.editor_image_upload_failed")));
    } finally {
      if (request === sequence.current) setBusy(false);
    }
  };
  return /* @__PURE__ */ jsxs12("div", { children: [
    /* @__PURE__ */ jsx18("button", { ref: trigger, type: "button", "aria-expanded": open, onClick: () => {
      if (open) close();
      else void load();
    }, children: m.t("splicewire-beam-ux::messages.editor_choose_image", { label }) }),
    open && /* @__PURE__ */ jsxs12("fieldset", { "aria-label": m.t("splicewire-beam-ux::messages.editor_image_library", { label }), style: { maxHeight: 280, overflow: "auto" }, children: [
      /* @__PURE__ */ jsx18("legend", { children: m.t("splicewire-beam-ux::messages.editor_image_library", { label }) }),
      busy && /* @__PURE__ */ jsx18("p", { role: "status", children: m.t("splicewire-beam-ux::messages.editor_loading_images") }),
      error && /* @__PURE__ */ jsx18("p", { role: "alert", children: say(m, error) }),
      items !== null && items.length === 0 && /* @__PURE__ */ jsx18("p", { children: m.t("splicewire-beam-ux::messages.editor_no_images") }),
      items?.map((image) => /* @__PURE__ */ jsxs12("button", { type: "button", disabled: busy, onClick: () => {
        choose.current(image.url);
        close();
      }, children: [
        /* @__PURE__ */ jsx18("img", { src: image.url, alt: "", width: 64, height: 48, style: { objectFit: "contain" } }),
        m.t("splicewire-beam-ux::messages.editor_use_image", { name: image.name })
      ] }, image.id)),
      /* @__PURE__ */ jsxs12("label", { children: [
        m.t("splicewire-beam-ux::messages.editor_upload_image", { label }),
        /* @__PURE__ */ jsx18(
          "input",
          {
            type: "file",
            disabled: busy,
            accept: "image/jpeg,image/png,image/gif,image/webp,image/avif",
            onChange: (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void upload(file);
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsx18("p", { children: m.t("splicewire-beam-ux::messages.editor_image_formats") }),
      /* @__PURE__ */ jsx18("button", { type: "button", onClick: close, children: m.t("splicewire-beam-ux::messages.editor_cancel_image") })
    ] })
  ] });
}

// src/canvas/BindingInspector.tsx
import { useState as useState11 } from "react";

// src/canvas/RepeatRecordSelection.tsx
import { useEffect as useEffect7, useState as useState10 } from "react";
import { SchemaForm } from "@schemastud/seam";

// src/canvas/repeat-choice-read.ts
var object3 = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function repeatChoiceRead(doc, path, offer) {
  const node = getAt(doc, path);
  if (!node || !isJsonBlock(node) || !node.repeat?.collection || !node.id) return null;
  let parent = path;
  while (parent.includes(".")) {
    parent = parent.slice(0, parent.lastIndexOf("."));
    const ancestor = getAt(doc, parent);
    if (ancestor && isJsonBlock(ancestor) && ancestor.repeat) return null;
  }
  const fields = bindingFields(offer.schema).filter((field) => field.path.startsWith("fields.") && field.type === "string");
  const properties = object3(offer.schema.properties) ? offer.schema.properties : {};
  const fieldSchema = object3(properties.fields) ? properties.fields : {};
  const metadata = object3(fieldSchema["x-beam-collection"]) ? fieldSchema["x-beam-collection"] : {};
  const named2 = typeof metadata.nameField === "string" ? `fields.${metadata.nameField}` : null;
  const label = fields.find((field) => field.path === named2) ?? fields.find((field) => ["fields.title", "fields.name"].includes(field.path)) ?? fields[0];
  if (!label) return null;
  assertFieldPath(label.path);
  const body = updateAt(doc, path, (current) => {
    if (!isJsonBlock(current) || !current.repeat) return current;
    const saved = current.repeat.query ?? {};
    const { ids: _, ...query } = saved;
    return {
      ...current,
      repeat: { ...current.repeat, query: { ...query, limit: 100 } },
      // Conditions are declared scalar projection slots on every block, including void/sealed
      // nodes. id is always set; this request-only projection leaves authored content untouched.
      when: { any: [{ field: "id", operator: "is set" }, { field: label.path, operator: "is set" }] }
    };
  });
  return { body, id: node.id, label: label.path };
}
function recordChoiceValue(record, path) {
  return path.split(".").reduce((value, key) => value && typeof value === "object" ? Reflect.get(value, key) : void 0, record);
}

// src/canvas/RepeatRecordSelection.tsx
import { Fragment as Fragment10, jsx as jsx19, jsxs as jsxs13 } from "react/jsx-runtime";
function RepeatRecordSelection({ doc, path, offer, query, disabled, onChange }) {
  const m = useBeamUxMessages();
  const { bindingPreview: port } = useCanvas();
  const projection = repeatChoiceRead(doc, path, offer);
  const body = projection ? JSON.stringify(projection.body) : "";
  const [result, setResult] = useState10(null);
  const current = result && result.port === port && result.body === body ? result : null;
  const selected = query.ids ?? [];
  const handpicked = query.ids != null;
  useEffect7(() => {
    if (disabled || !handpicked || !projection || !port?.resolve) return;
    let live = true;
    const controller = new AbortController();
    void port.resolve(port.entryId, projection.body, null, { signal: controller.signal }).then((data) => {
      if (!live) return;
      const rows = data.bindings[projection.id];
      if (!rows) {
        setResult({ port, body, choices: [], more: false, error: notice("splicewire-beam-ux::messages.canvas_repeat_not_returned") });
        return;
      }
      const choices2 = (rows?.records ?? []).flatMap((record) => {
        const id = record.id;
        const label = recordChoiceValue(record, projection.label);
        return typeof id === "string" && /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(id) ? [{ value: id, label: typeof label === "string" && label.trim() ? label : notice("splicewire-beam-ux::messages.canvas_unnamed_record", { id: id.slice(-6) }) }] : [];
      });
      setResult({ port, body, choices: choices2, more: rows?.hasMore ?? false });
    }, () => {
      if (live) setResult({ port, body, choices: [], more: false, error: notice("splicewire-beam-ux::messages.canvas_record_choices_failed") });
    });
    return () => {
      live = false;
      controller.abort();
    };
  }, [port, body, disabled, handpicked]);
  const available = !!projection && !!port?.resolve;
  const choices = [...current?.choices ?? [], ...selected.filter((id) => !current?.choices.some((choice) => choice.value === id)).map((id, index) => ({ value: id, label: notice("splicewire-beam-ux::messages.canvas_previously_selected", { number: index + 1 }) }))];
  const schema = { type: "object", properties: { ids: {
    type: "array",
    title: m.t("splicewire-beam-ux::messages.canvas_choose_records"),
    uniqueItems: true,
    maxItems: 100,
    items: { type: "string", oneOf: choices.map((choice) => ({ const: choice.value, title: say(m, choice.label) })) }
  } } };
  return /* @__PURE__ */ jsxs13("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_handpicked_records"), children: [
    /* @__PURE__ */ jsxs13("label", { children: [
      m.t("splicewire-beam-ux::messages.canvas_record_selection"),
      /* @__PURE__ */ jsxs13("select", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_record_selection"), disabled, value: handpicked ? "handpicked" : "matching", onChange: (event) => {
        if (disabled) return;
        if (event.target.value === "handpicked") {
          if (projection) onChange({ ...query, ids: [] });
        } else {
          const { ids: _, ...next } = query;
          onChange(next);
        }
      }, children: [
        /* @__PURE__ */ jsx19("option", { value: "matching", children: m.t("splicewire-beam-ux::messages.canvas_all_matching_records") }),
        /* @__PURE__ */ jsx19("option", { value: "handpicked", disabled: !projection, children: m.t("splicewire-beam-ux::messages.canvas_handpicked_records") })
      ] })
    ] }),
    handpicked && /* @__PURE__ */ jsxs13(Fragment10, { children: [
      disabled ? /* @__PURE__ */ jsx19("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_selection_read_only") }) : !available ? /* @__PURE__ */ jsx19("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_record_choices_unavailable") }) : current?.error ? /* @__PURE__ */ jsx19("p", { role: "alert", children: say(m, current.error) }) : !current ? /* @__PURE__ */ jsx19("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_reading_record_choices") }) : !current.choices.length ? /* @__PURE__ */ jsx19("p", { role: "status", children: m.t("splicewire-beam-ux::messages.canvas_no_matching_records") }) : null,
      /* @__PURE__ */ jsx19("p", { children: m.t("splicewire-beam-ux::messages.canvas_selected_count", { count: selected.length }) }),
      !!choices.length && /* @__PURE__ */ jsx19(
        SchemaForm,
        {
          schema,
          formData: { ids: selected },
          disabled: disabled || !current || !!current.error || !available,
          uiSchema: { ids: { "ui:widget": "checkboxes" }, "ui:submitButtonOptions": { norender: true } },
          onChange: (event) => {
            if (!disabled && current && !current.error && available) onChange({ ...query, ids: event.formData?.ids ?? [] });
          }
        }
      ),
      current?.more && /* @__PURE__ */ jsx19("p", { children: m.t("splicewire-beam-ux::messages.canvas_first_100_only") })
    ] })
  ] });
}

// src/canvas/BindingInspector.tsx
import { Fragment as Fragment11, jsx as jsx20, jsxs as jsxs14 } from "react/jsx-runtime";
var OPERATORS = ["is set", "is empty", "equals", "does not equal", "greater than", "less than", "contains"];
var OPERATOR_LABEL = { "is set": "splicewire-beam-ux::messages.binding_operator_is_set", "is empty": "splicewire-beam-ux::messages.binding_operator_is_empty", "equals": "splicewire-beam-ux::messages.binding_operator_equals", "does not equal": "splicewire-beam-ux::messages.binding_operator_does_not_equal", "greater than": "splicewire-beam-ux::messages.binding_operator_greater_than", "less than": "splicewire-beam-ux::messages.binding_operator_less_than", "contains": "splicewire-beam-ux::messages.binding_operator_contains" };
function BindingInspector({ path }) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const { commands } = useCanvasSelection();
  const [error, setError] = useState11(null);
  const [mode, setMode] = useState11("all");
  const node = commands ? getAt(commands.doc, path) : null;
  if (!node || !isJsonBlock(node) || !commands?.editBinding) return null;
  const offers = collectionOffers(config.profile);
  const events = eventOffers(config.profile);
  const offer = recordOffer(commands.doc, path, offers, config.bindingPreview?.recordCollection);
  const fields = offer ? bindingFields(offer.schema) : [];
  const rich = (field) => ["markdown", "mdx", "blockdoc", "jsondoc"].includes(field.format ?? "");
  const plainFields = fields.filter((field) => !rich(field));
  const repeatOffer = offers.find((item) => item.name === node.repeat?.collection);
  const disabled = commands.readOnly;
  const edit = (change) => {
    try {
      commands.editBinding?.(path, change);
      setError(null);
    } catch (e) {
      setError(noticeOf(e, String(e)));
    }
  };
  const rules = node.when?.all ?? node.when?.any ?? [];
  const join = node.when?.any ? "any" : node.when?.all ? "all" : mode;
  const setRules = (next, mode2 = join) => edit((block2) => condition(block2, next.length ? { [mode2]: next } : void 0));
  const modifyRule = (index, rule) => setRules(rules.map((old, i) => i === index ? rule : old));
  const query = node.repeat?.query ?? { limit: 25 };
  const repeatFields = repeatOffer ? bindingFields(repeatOffer.schema) : [];
  const sortFields = repeatFields.filter((field) => field.sortName);
  const filterFields = repeatFields.filter((field) => field.filterName);
  const filterName = (path2) => filterFields.find((field) => field.path === path2)?.filterName ?? "";
  const sortName = (path2) => sortFields.find((field) => field.path === path2)?.sortName ?? "";
  const sort = query.sort ?? "";
  const filter = Object.entries(query.filter ?? {})[0];
  const queryChange = (next) => edit((block2) => {
    if (!block2.repeat) return block2;
    const repeat = { ...block2.repeat, query: next };
    assertRepeat(repeat);
    return { ...block2, repeat };
  });
  const clickEventName = (name) => edit((block2) => {
    if (!name) {
      const { clickEvent: _, ...rest } = block2;
      return rest;
    }
    return { ...block2, clickEvent: { name, ...block2.clickEvent?.label !== void 0 ? { label: block2.clickEvent.label } : {} } };
  });
  const clickEventLabel = (label) => edit((block2) => {
    if (!block2.clickEvent) return block2;
    const { label: _, ...clickEvent } = block2.clickEvent;
    return { ...block2, clickEvent: label ? { ...clickEvent, label } : clickEvent };
  });
  const fieldSelect = (label, value, change, list = fields) => /* @__PURE__ */ jsxs14("label", { children: [
    label,
    /* @__PURE__ */ jsxs14("select", { "aria-label": label, value, disabled: disabled || !list.length, onChange: (event) => change(event.target.value), children: [
      /* @__PURE__ */ jsx20("option", { value: "", children: m.t("splicewire-beam-ux::messages.binding_none") }),
      list.map((field) => /* @__PURE__ */ jsxs14("option", { value: field.path, children: [
        field.label,
        " (",
        field.path,
        ")"
      ] }, field.path))
    ] })
  ] });
  const properties = config.profile?.nodes.find((item) => item.name === node.name)?.attrsSchema?.properties ?? {};
  return /* @__PURE__ */ jsxs14("section", { "aria-label": m.t("splicewire-beam-ux::messages.binding_data_binding"), children: [
    /* @__PURE__ */ jsx20("h3", { children: m.t("splicewire-beam-ux::messages.binding_data_binding") }),
    error && /* @__PURE__ */ jsx20("p", { role: "alert", children: say(m, error) }),
    /* @__PURE__ */ jsxs14("fieldset", { disabled, children: [
      /* @__PURE__ */ jsx20("legend", { children: m.t("splicewire-beam-ux::messages.binding_repeat_records") }),
      /* @__PURE__ */ jsxs14("label", { children: [
        m.t("splicewire-beam-ux::messages.binding_collection"),
        /* @__PURE__ */ jsxs14("select", { "aria-label": m.t("splicewire-beam-ux::messages.binding_collection"), value: node.repeat?.collection ?? "", onChange: (event) => edit((block2) => repeatCollection(block2, event.target.value)), children: [
          /* @__PURE__ */ jsx20("option", { value: "", children: m.t("splicewire-beam-ux::messages.binding_no_repeat") }),
          offers.map((item) => /* @__PURE__ */ jsx20("option", { value: item.name, children: item.name }, item.name))
        ] })
      ] }),
      node.repeat?.relation && /* @__PURE__ */ jsx20("p", { children: m.t("splicewire-beam-ux::messages.binding_nested_relation") }),
      node.repeat?.collection && /* @__PURE__ */ jsxs14(Fragment11, { children: [
        repeatOffer && /* @__PURE__ */ jsx20(RepeatRecordSelection, { doc: commands.doc, path, offer: repeatOffer, query, disabled, onChange: queryChange }),
        /* @__PURE__ */ jsxs14("label", { children: [
          m.t("splicewire-beam-ux::messages.binding_record_limit"),
          /* @__PURE__ */ jsx20("input", { "aria-label": m.t("splicewire-beam-ux::messages.binding_record_limit"), type: "number", min: 1, max: 100, value: query.limit ?? 25, onChange: (event) => queryChange({ ...query, limit: Number(event.target.value) }) })
        ] }),
        fieldSelect(m.t("splicewire-beam-ux::messages.binding_sort_field"), sort.replace(/^-/, "") ? sortFields.find((field) => field.sortName === sort.replace(/^-/, ""))?.path ?? "" : "", (field) => queryChange({ ...query, sort: field ? `${sort.startsWith("-") ? "-" : ""}${sortName(field)}` : null }), sortFields),
        /* @__PURE__ */ jsxs14("label", { children: [
          m.t("splicewire-beam-ux::messages.binding_sort_order"),
          /* @__PURE__ */ jsxs14("select", { "aria-label": m.t("splicewire-beam-ux::messages.binding_sort_order"), value: sort.startsWith("-") ? "descending" : "ascending", onChange: (event) => queryChange({ ...query, sort: sort ? `${event.target.value === "descending" ? "-" : ""}${sort.replace(/^-/, "")}` : null }), children: [
            /* @__PURE__ */ jsx20("option", { value: "ascending", children: m.t("splicewire-beam-ux::messages.binding_ascending") }),
            /* @__PURE__ */ jsx20("option", { value: "descending", children: m.t("splicewire-beam-ux::messages.binding_descending") })
          ] })
        ] }),
        fieldSelect(m.t("splicewire-beam-ux::messages.binding_filter_field"), filter ? filterFields.find((field) => field.filterName === filter[0])?.path ?? "" : "", (field) => queryChange({ ...query, filter: field ? { [filterName(field)]: scalarValue(repeatFields.find((item) => item.path === field)?.type === "boolean" ? "false" : repeatFields.find((item) => item.path === field)?.type === "number" || repeatFields.find((item) => item.path === field)?.type === "integer" ? "0" : "", repeatFields.find((item) => item.path === field)) } : null }), filterFields),
        filter && /* @__PURE__ */ jsxs14("label", { children: [
          m.t("splicewire-beam-ux::messages.binding_filter_value"),
          /* @__PURE__ */ jsx20("input", { "aria-label": m.t("splicewire-beam-ux::messages.binding_filter_value"), defaultValue: String(filter[1] ?? ""), onBlur: (event) => {
            try {
              queryChange({ ...query, filter: { [filter[0]]: scalarValue(event.target.value, filterFields.find((field) => field.filterName === filter[0])) } });
            } catch (e) {
              setError(noticeOf(e, String(e)));
            }
          } }, filter[0])
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs14("fieldset", { disabled, children: [
      /* @__PURE__ */ jsx20("legend", { children: m.t("splicewire-beam-ux::messages.binding_click_event_legend") }),
      /* @__PURE__ */ jsxs14("label", { children: [
        m.t("splicewire-beam-ux::messages.binding_click_event"),
        /* @__PURE__ */ jsxs14("select", { "aria-label": m.t("splicewire-beam-ux::messages.binding_click_event"), value: node.clickEvent?.name ?? "", onChange: (event) => clickEventName(event.target.value), children: [
          /* @__PURE__ */ jsx20("option", { value: "", children: m.t("splicewire-beam-ux::messages.binding_no_click_event") }),
          node.clickEvent && !events.some((event) => event.name === node.clickEvent?.name) && /* @__PURE__ */ jsx20("option", { value: node.clickEvent.name, children: m.t("splicewire-beam-ux::messages.binding_not_in_profile", { name: node.clickEvent.name }) }),
          events.map((event) => /* @__PURE__ */ jsxs14("option", { value: event.name, children: [
            event.name,
            " (",
            event.source,
            ")"
          ] }, event.name))
        ] })
      ] }),
      /* @__PURE__ */ jsxs14("label", { children: [
        m.t("splicewire-beam-ux::messages.binding_click_event_label"),
        /* @__PURE__ */ jsx20("input", { "aria-label": m.t("splicewire-beam-ux::messages.binding_click_event_label"), value: node.clickEvent?.label ?? "", disabled: !node.clickEvent, onChange: (event) => clickEventLabel(event.target.value) })
      ] })
    ] }),
    !fields.length && /* @__PURE__ */ jsx20("p", { children: m.t("splicewire-beam-ux::messages.binding_no_fields") }),
    !node.isComponent && !VOID_TAGS.has(node.name ?? "") && fieldSelect(m.t("splicewire-beam-ux::messages.binding_text_field"), node.children.find((child) => child.kind === "text")?.field ?? "", (field) => edit((block2) => bindText(block2, field)), plainFields),
    !authoredEntry(config, node.name) && Object.keys(properties).filter((name) => name !== "className" && !/^on/i.test(name) && !["dangerouslySetInnerHTML", "srcDoc"].includes(name)).map((name) => fieldSelect(m.t("splicewire-beam-ux::messages.binding_bind_prop", { name }), String(node.props.find((prop) => prop.name === name && prop.kind === "field")?.value ?? ""), (field) => edit((block2) => ({ ...block2, props: [...block2.props.filter((prop) => prop.name !== name), ...field ? [{ kind: "field", name, value: field }] : []] })), fields.filter((field) => !rich(field) || node.name === "RichMarkdown" && name === "content" && field.format === "markdown"))),
    /* @__PURE__ */ jsxs14("fieldset", { disabled: disabled || !fields.length, children: [
      /* @__PURE__ */ jsx20("legend", { children: m.t("splicewire-beam-ux::messages.binding_display_condition") }),
      /* @__PURE__ */ jsxs14("label", { children: [
        m.t("splicewire-beam-ux::messages.binding_match"),
        /* @__PURE__ */ jsxs14("select", { "aria-label": m.t("splicewire-beam-ux::messages.binding_condition_match"), value: join, onChange: (event) => {
          const next = event.target.value === "any" ? "any" : "all";
          setMode(next);
          if (rules.length) setRules(rules, next);
        }, children: [
          /* @__PURE__ */ jsx20("option", { value: "all", children: m.t("splicewire-beam-ux::messages.binding_all_rules") }),
          /* @__PURE__ */ jsx20("option", { value: "any", children: m.t("splicewire-beam-ux::messages.binding_any_rule") })
        ] })
      ] }),
      rules.map((rule, index) => /* @__PURE__ */ jsxs14("div", { children: [
        fieldSelect(m.t("splicewire-beam-ux::messages.binding_rule_field", { number: index + 1 }), rule.field, (field) => modifyRule(index, { field, operator: "is set" })),
        /* @__PURE__ */ jsxs14("label", { children: [
          m.t("splicewire-beam-ux::messages.binding_rule_operator", { number: index + 1 }),
          /* @__PURE__ */ jsx20("select", { "aria-label": m.t("splicewire-beam-ux::messages.binding_rule_operator", { number: index + 1 }), value: rule.operator, onChange: (event) => {
            const operator = OPERATORS.find((op) => op === event.target.value);
            if (operator) modifyRule(index, { ...rule, operator });
          }, children: OPERATORS.filter((op) => operatorAllowed(op, fields.find((field) => field.path === rule.field))).map((operator) => /* @__PURE__ */ jsx20("option", { value: operator, children: m.t(OPERATOR_LABEL[operator]) }, operator)) })
        ] }),
        !["is set", "is empty"].includes(rule.operator) && /* @__PURE__ */ jsxs14("label", { children: [
          m.t("splicewire-beam-ux::messages.binding_rule_value", { number: index + 1 }),
          /* @__PURE__ */ jsx20("input", { "aria-label": m.t("splicewire-beam-ux::messages.binding_rule_value", { number: index + 1 }), defaultValue: String(rule.value ?? ""), onBlur: (event) => {
            try {
              modifyRule(index, { ...rule, value: scalarValue(event.target.value, fields.find((field) => field.path === rule.field)) });
            } catch (e) {
              setError(noticeOf(e, String(e)));
            }
          } }, `${rule.field}:${rule.operator}`)
        ] }),
        /* @__PURE__ */ jsx20("button", { type: "button", onClick: () => setRules(rules.filter((_, i) => i !== index)), children: m.t("splicewire-beam-ux::messages.binding_remove_rule", { number: index + 1 }) })
      ] }, index)),
      /* @__PURE__ */ jsx20("button", { type: "button", onClick: () => fields[0] && setRules([...rules, { field: fields[0].path, operator: "is set" }]), children: m.t("splicewire-beam-ux::messages.binding_add_rule") })
    ] })
  ] });
}
function operatorAllowed(operator, field) {
  if (["is set", "is empty", "equals", "does not equal"].includes(operator)) return true;
  if (operator === "contains") return field?.type === "string";
  return field?.type === "number" || field?.type === "integer" || ["date", "date-time"].includes(field?.format ?? "");
}

// src/canvas/ComponentProps.tsx
import { useState as useState12 } from "react";
import { jsx as jsx21, jsxs as jsxs15 } from "react/jsx-runtime";
function ComponentProps({
  path,
  entry
}) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const { commands } = useCanvasSelection();
  const [error, setError] = useState12(null);
  const node = commands ? getAt(commands.doc, path) : null;
  if (!node || !isJsonBlock(node) || !commands?.editBinding) return null;
  const offer = recordOffer(
    commands.doc,
    path,
    collectionOffers(config.profile),
    config.bindingPreview?.recordCollection
  );
  const fields = offer ? bindingFields(offer.schema) : [];
  const edit = (prop, value) => {
    if (commands.readOnly) return;
    try {
      if (!value && prop.required && prop.default === null)
        throw new NoticeError(notice("splicewire-beam-ux::messages.canvas_prop_required_value", { name: prop.name }));
      commands.editBinding(path, (block2) => ({
        ...block2,
        props: [
          ...block2.props.filter((old) => old.name !== prop.name),
          ...value ? [value] : []
        ]
      }));
      setError(null);
    } catch (reason) {
      setError(noticeOf(reason, String(reason)));
    }
  };
  const literal2 = (prop, value) => {
    if (prop.type === "choice" && !prop.choices.includes(String(value))) {
      setError(notice("splicewire-beam-ux::messages.canvas_prop_needs_choice", { name: prop.name }));
      return;
    }
    let next = value;
    if (prop.type === "number") {
      if (typeof value !== "string" || !value.trim() || !Number.isFinite(Number(value))) {
        setError(notice("splicewire-beam-ux::messages.canvas_prop_needs_number", { name: prop.name }));
        return;
      }
      next = Number(value);
    }
    edit(prop, {
      name: prop.name,
      kind: typeof next === "number" ? "number" : typeof next === "boolean" ? "boolean" : "string",
      value: next
    });
  };
  return /* @__PURE__ */ jsxs15("section", { "aria-label": m.t("splicewire-beam-ux::messages.canvas_props"), children: [
    /* @__PURE__ */ jsx21("h3", { children: m.t("splicewire-beam-ux::messages.canvas_props") }),
    error && /* @__PURE__ */ jsx21("p", { role: "alert", children: say(m, error) }),
    entry.definition.props.map((prop) => {
      const current = node.props.find((value2) => value2.name === prop.name);
      const value = current?.kind === "field" ? "" : current?.value ?? prop.default ?? "";
      const missing = !current && prop.required && prop.default === null;
      const compatible = fields.filter(
        (field) => prop.type === "number" ? ["number", "integer"].includes(field.type) : prop.type === "toggle" ? field.type === "boolean" : field.type === "string"
      );
      return /* @__PURE__ */ jsxs15("fieldset", { disabled: commands.readOnly, children: [
        /* @__PURE__ */ jsxs15("legend", { children: [
          prop.name,
          prop.required ? ` ${m.t("splicewire-beam-ux::messages.canvas_prop_required_tag")}` : ""
        ] }),
        missing && /* @__PURE__ */ jsx21("p", { role: "alert", children: m.t("splicewire-beam-ux::messages.canvas_prop_required", { name: prop.name }) }),
        prop.type === "toggle" ? /* @__PURE__ */ jsxs15("label", { children: [
          prop.name,
          /* @__PURE__ */ jsx21(
            "input",
            {
              "aria-label": m.t("splicewire-beam-ux::messages.canvas_prop_label", { name: prop.name }),
              type: "checkbox",
              checked: value === true,
              onChange: (event) => literal2(prop, event.target.checked)
            }
          )
        ] }) : prop.type === "choice" ? /* @__PURE__ */ jsxs15("label", { children: [
          prop.name,
          /* @__PURE__ */ jsxs15(
            "select",
            {
              "aria-label": m.t("splicewire-beam-ux::messages.canvas_prop_label", { name: prop.name }),
              value: String(value),
              onChange: (event) => literal2(prop, event.target.value),
              children: [
                /* @__PURE__ */ jsx21("option", { value: "", children: m.t("splicewire-beam-ux::messages.canvas_choose_value") }),
                prop.choices.map((choice) => /* @__PURE__ */ jsx21("option", { children: choice }, choice))
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxs15("label", { children: [
          prop.name,
          /* @__PURE__ */ jsx21(
            "input",
            {
              "aria-label": m.t("splicewire-beam-ux::messages.canvas_prop_label", { name: prop.name }),
              defaultValue: String(value),
              type: prop.type === "number" ? "number" : "text",
              onBlur: (event) => {
                if (event.target.value !== String(value))
                  literal2(prop, event.target.value);
              }
            },
            `${path}:${prop.name}:${current?.kind}:${String(
              current?.value
            )}`
          )
        ] }),
        /* @__PURE__ */ jsxs15("label", { children: [
          m.t("splicewire-beam-ux::messages.canvas_bind_prop", { name: prop.name }),
          /* @__PURE__ */ jsxs15(
            "select",
            {
              "aria-label": m.t("splicewire-beam-ux::messages.canvas_bind_prop_label", { name: prop.name }),
              value: current?.kind === "field" ? String(current.value) : "",
              onChange: (event) => edit(
                prop,
                event.target.value ? {
                  name: prop.name,
                  kind: "field",
                  value: event.target.value
                } : void 0
              ),
              children: [
                /* @__PURE__ */ jsx21("option", { value: "", children: m.t("splicewire-beam-ux::messages.canvas_literal_default") }),
                compatible.map((field) => /* @__PURE__ */ jsxs15("option", { value: field.path, children: [
                  field.label,
                  " (",
                  field.path,
                  ")"
                ] }, field.path))
              ]
            }
          )
        ] }),
        current?.kind === "prop" && /* @__PURE__ */ jsx21("p", { children: m.t("splicewire-beam-ux::messages.canvas_from_enclosing_prop", { name: String(current.value) }) }),
        /* @__PURE__ */ jsx21("button", { type: "button", onClick: () => edit(prop, void 0), children: m.t("splicewire-beam-ux::messages.canvas_unset_prop", { name: prop.name }) })
      ] }, prop.name);
    }),
    !entry.definition.props.length && /* @__PURE__ */ jsx21("p", { children: m.t("splicewire-beam-ux::messages.canvas_no_props") })
  ] });
}

// src/canvas/BlockInspector.tsx
import { Fragment as Fragment12, jsx as jsx22, jsxs as jsxs16 } from "react/jsx-runtime";
var PANELS = {
  Size: ["width", "height", "min-width", "max-width", "min-height", "max-height", "aspect-ratio", "object-fit"],
  Layout: ["display", "position", "top", "right", "bottom", "left", "z-index", "padding", "margin", "gap", "flex-direction", "justify-content", "align-items", "grid-template-columns"],
  Text: ["font-family", "font-size", "font-weight", "line-height", "letter-spacing", "text-align", "text-decoration", "color"],
  Appearance: ["background-color", "background-image", "border", "border-color", "border-radius", "opacity"],
  Effects: ["box-shadow", "text-shadow", "filter", "transform", "transition"]
};
var PANEL_LABEL = { Size: "splicewire-beam-ux::messages.inspect_panel_size", Layout: "splicewire-beam-ux::messages.inspect_panel_layout", Text: "splicewire-beam-ux::messages.inspect_panel_text", Appearance: "splicewire-beam-ux::messages.inspect_panel_appearance", Effects: "splicewire-beam-ux::messages.inspect_panel_effects" };
function BlockInspector() {
  const m = useBeamUxMessages();
  const mount = useEditShellMount2();
  const config = useCanvas();
  const canvasSelection = useCanvasSelection();
  const { selection, select } = useStyleSelection();
  const registry = config.styleRegistry ?? DEFAULT_STYLE_REGISTRY;
  const [error, setError] = useState13(null);
  const [rendered, setRendered] = useState13({});
  const [rawProperty, setRawProperty] = useState13("");
  const [rawValue, setRawValue] = useState13("");
  const [gradientStart, setGradientStart] = useState13("#ffffff");
  const [gradientEnd, setGradientEnd] = useState13("#000000");
  const [openPanels, setOpenPanels] = useState13({});
  const drafts = useRef5(/* @__PURE__ */ new Map());
  const tokenId = useId();
  const id = mount.selectedNodeId;
  const node = id !== null ? mount.getNode(id) : null;
  const attrs = node?.attrs ?? {};
  const component = authoredEntry(config, node?.type);
  const style = attrs.bdStyle ?? { layers: [] };
  const selected = canvasSelection.commands && canvasSelection.paths.includes(id ?? "") ? canvasSelection.paths : [...id ? [id] : []];
  const styles = selected.map((path) => {
    const block2 = canvasSelection.commands ? getAt(canvasSelection.commands.doc, path) : null;
    return block2 && isJsonBlock(block2) ? blockStyleFields(block2, { schema: {}, attrs: {} }).attrs.bdStyle : style;
  });
  const tokens = config.varSuggestions ?? DEFAULT_VAR_SUGGESTIONS;
  useEffect8(() => {
    const element = [...document.querySelectorAll("[data-bd-path]")].find((el) => el.dataset.bdPath === id);
    if (!element) {
      setRendered({});
      return;
    }
    const computed = getComputedStyle(element);
    const properties2 = [...Object.values(PANELS).flat(), ...tokens.map((token) => /^var\((--[^,)]+)/.exec(token)?.[1]).filter((v) => !!v)];
    setRendered(Object.fromEntries(properties2.map((property) => [property, computed.getPropertyValue(property).trim()])));
  }, [id, JSON.stringify(attrs), tokens.join("|")]);
  if (!node || id === null) return /* @__PURE__ */ jsx22("div", { "data-frame-region": "inspector", "data-frame-inspector-empty": "", children: m.t("splicewire-beam-ux::messages.inspect_select_block") });
  const write = (property, value) => {
    try {
      if (canvasSelection.commands) canvasSelection.commands.editStyle(selected, selection, property, value);
      else {
        const next = validatedEdit(style, selection, property, value, registry);
        mount.setNodeAttrs(id, { ...attrs, bdStyle: next });
      }
      setError(null);
    } catch (e) {
      setError(noticeOf(e, String(e)));
    }
  };
  const own = (property) => {
    if (styles.length > 1 && new Set(styles.map((s) => effectiveDeclaration(s, property, selection, registry)?.value ?? "")).size > 1) return "";
    let value = "";
    for (const layer of style.layers) if ((layer.breakpoint ?? null) === selection.breakpoint && (layer.state ?? null) === selection.state && Object.hasOwn(layer.declarations, property)) value = layer.declarations[property];
    return value;
  };
  const resolve = (value) => value.replace(/var\((--[a-zA-Z0-9-]+)\)/g, (expression, key) => rendered[key] || expression);
  const properties = { ...node.attrsSchema?.properties ?? {} };
  delete properties.bdStyle;
  delete properties.className;
  const props = Object.fromEntries(Object.entries(attrs).filter(([key]) => Object.hasOwn(properties, key)));
  const forwardsRoot = (name) => !/^[A-Z]/.test(name) || config.profile?.nodes.some((entry) => entry.name === name && "x-forwards-root-style" in entry && entry["x-forwards-root-style"] === true) === true;
  const rootStyles = forwardsRoot(node.type) && selected.every((path) => {
    const n = canvasSelection.commands ? getAt(canvasSelection.commands.doc, path) : null;
    return !n || !isJsonBlock(n) || forwardsRoot(n.name ?? "");
  });
  const foreground = resolve(effectiveDeclaration(style, "color", selection, registry)?.value || rendered.color || "");
  const background = resolve(effectiveDeclaration(style, "background-color", selection, registry)?.value || rendered["background-color"] || "");
  const ratio = contrastRatio(foreground, background);
  const shade = readableShade(foreground, background);
  const field = (property) => {
    const inherited = effectiveDeclaration(style, property, selection, registry);
    const value = own(property);
    const mixed = styles.length > 1 && new Set(styles.map((s) => effectiveDeclaration(s, property, selection, registry)?.value ?? "")).size > 1;
    const draftKey = `${id}:${selection.breakpoint}:${selection.state}:${property}:${value}`;
    return /* @__PURE__ */ jsxs16("div", { style: { marginBlock: 8 }, children: [
      /* @__PURE__ */ jsxs16("label", { children: [
        m.t("splicewire-beam-ux::messages.inspect_property_token", { property }),
        /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_property_token", { property }), value: tokens.includes(value) ? value : "", onChange: (event) => {
          if (event.target.value) write(property, event.target.value);
        }, children: [
          /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_custom_value") }),
          tokens.map((token) => /* @__PURE__ */ jsxs16("option", { value: token, children: [
            token,
            " ",
            resolve(token) !== token ? `(${resolve(token)})` : ""
          ] }, token))
        ] })
      ] }),
      /* @__PURE__ */ jsxs16("label", { children: [
        property,
        /* @__PURE__ */ jsx22(
          "input",
          {
            "aria-label": property,
            list: tokenId,
            defaultValue: drafts.current.get(draftKey) ?? value,
            onChange: (event) => {
              drafts.current.set(draftKey, event.target.value);
            },
            placeholder: mixed ? m.t("splicewire-beam-ux::messages.inspect_mixed_values") : inherited?.value || rendered[property] || m.t("splicewire-beam-ux::messages.inspect_unset"),
            onBlur: (event) => {
              drafts.current.delete(draftKey);
              if (event.target.value !== value) write(property, event.target.value || null);
            }
          },
          draftKey
        )
      ] }),
      mixed && /* @__PURE__ */ jsx22("small", { children: m.t("splicewire-beam-ux::messages.inspect_property_mixed", { property }) }),
      /* @__PURE__ */ jsx22("small", { children: inherited ? `${inherited.layer}: ${resolve(inherited.value)}` : rendered[property] ? m.t("splicewire-beam-ux::messages.inspect_rendered_inherited", { value: rendered[property] }) : m.t("splicewire-beam-ux::messages.inspect_no_value") }),
      (property === "color" || property.endsWith("-color")) && /* @__PURE__ */ jsx22(ColourControls, { property, value: value || inherited?.value || rendered[property] || "#000000", onChange: (value2) => write(property, value2), onError: setError }),
      /* @__PURE__ */ jsxs16("div", { children: [
        /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => write(property, null), children: m.t("splicewire-beam-ux::messages.inspect_unset_property", { property }) }),
        /* @__PURE__ */ jsx22("button", { type: "button", onClick: (event) => {
          const input = event.currentTarget.closest("div")?.parentElement?.querySelector("input");
          input?.focus();
        }, children: m.t("splicewire-beam-ux::messages.inspect_edit_as_text", { property }) }),
        /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => {
          void navigator.clipboard?.writeText(`${property}: ${value || inherited?.value || rendered[property] || ""};`).catch(() => setError(notice("splicewire-beam-ux::messages.inspect_copy_failed")));
        }, children: m.t("splicewire-beam-ux::messages.inspect_copy_property", { property }) })
      ] })
    ] }, property);
  };
  const panel = (key, summary, body) => /* @__PURE__ */ jsxs16(
    "details",
    {
      open: openPanels[key] === true,
      onToggle: (event) => {
        const now = event.currentTarget.open;
        setOpenPanels((current) => current[key] === true === now ? current : { ...current, [key]: now });
      },
      children: [
        /* @__PURE__ */ jsx22("summary", { onClick: (event) => {
          event.preventDefault();
          setOpenPanels((current) => ({ ...current, [key]: current[key] !== true }));
        }, children: summary }),
        openPanels[key] === true && body()
      ]
    },
    key
  );
  return /* @__PURE__ */ jsxs16("div", { "data-frame-region": "inspector", "data-node-type": node.type, style: { padding: 12, overflow: "auto" }, children: [
    error && /* @__PURE__ */ jsx22("p", { role: "alert", children: say(m, error) }),
    selected.length <= 1 && /* @__PURE__ */ jsx22(BindingInspector, { path: id }, id),
    selected.length > 1 && /* @__PURE__ */ jsx22("p", { children: m.choice("splicewire-beam-ux::messages.inspect_blocks_selected", selected.length) }),
    effectiveDeclaration(style, "display", { breakpoint: selection.breakpoint, state: null }, registry)?.value === "none" && /* @__PURE__ */ jsx22("p", { children: m.t("splicewire-beam-ux::messages.inspect_hidden_at", { width: selection.breakpoint ? `${selection.breakpoint}+` : m.t("splicewire-beam-ux::messages.inspect_all_widths") }) }),
    selected.length <= 1 && component && /* @__PURE__ */ jsx22(ComponentProps, { path: id, entry: component }, id),
    selected.length <= 1 && !component && /* @__PURE__ */ jsxs16("section", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_element_properties"), children: [
      /* @__PURE__ */ jsx22("h3", { children: m.t("splicewire-beam-ux::messages.inspect_type_properties", { type: node.type }) }),
      /* @__PURE__ */ jsx22(
        SchemaForm2,
        {
          schema: { ...node.attrsSchema, properties },
          formData: props,
          uiSchema: { "ui:submitButtonOptions": { norender: true } },
          onChange: (event) => mount.setNodeAttrs(id, { ...event.formData, ...Object.hasOwn(attrs, "className") ? { className: attrs.className } : {}, bdStyle: style })
        },
        id
      )
    ] }),
    selected.length <= 1 && config.mediaLibrary && Object.entries(properties).filter(
      ([name, schema]) => node.type === "img" && name === "src" || schema?.["x-component-prop-type"] === "image"
    ).map(([name]) => /* @__PURE__ */ jsx22(
      MediaPicker,
      {
        label: name,
        library: config.mediaLibrary,
        onChoose: (url) => {
          const current = mount.getNode(id);
          if (current) mount.setNodeAttrs(id, { ...current.attrs, [name]: url });
        }
      },
      `${id}:${name}`
    )),
    !rootStyles ? /* @__PURE__ */ jsx22("p", { children: m.t("splicewire-beam-ux::messages.inspect_no_root_style") }) : /* @__PURE__ */ jsxs16(Fragment12, { children: [
      /* @__PURE__ */ jsxs16("label", { children: [
        m.t("splicewire-beam-ux::messages.inspect_breakpoint"),
        /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_breakpoint"), value: selection.breakpoint ?? "", onChange: (event) => select({ ...selection, breakpoint: event.target.value || null }), children: [
          /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_base") }),
          Object.entries(registry.breakpoints).map(([name, width2]) => /* @__PURE__ */ jsxs16("option", { value: name, children: [
            name,
            " (",
            width2,
            ")"
          ] }, name))
        ] })
      ] }),
      /* @__PURE__ */ jsxs16("label", { children: [
        m.t("splicewire-beam-ux::messages.inspect_state"),
        /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_state"), value: selection.state ?? "", onChange: (event) => select({ ...selection, state: event.target.value || null }), children: [
          /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_default") }),
          Object.keys(registry.states).map((name) => /* @__PURE__ */ jsx22("option", { children: name }, name))
        ] })
      ] }),
      /* @__PURE__ */ jsx22("p", { children: m.t("splicewire-beam-ux::messages.inspect_preview_explainer") }),
      /* @__PURE__ */ jsx22("datalist", { id: tokenId, children: tokens.map((token) => /* @__PURE__ */ jsx22("option", { value: token, children: resolve(token) }, token)) }),
      Object.entries(PANELS).map(([name, fields]) => panel(name, PANEL_LABEL[name] ? m.t(PANEL_LABEL[name]) : name, () => fields.map(field))),
      panel("gradient", m.t("splicewire-beam-ux::messages.inspect_gradient_stops"), () => /* @__PURE__ */ jsxs16(Fragment12, { children: [
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_start_colour_token"),
          /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_start_colour_token"), value: tokens.includes(gradientStart) ? gradientStart : "", onChange: (event) => {
            if (event.target.value) setGradientStart(event.target.value);
          }, children: [
            /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_custom_colour") }),
            tokens.map((token) => /* @__PURE__ */ jsx22("option", { value: token, children: token }, token))
          ] })
        ] }),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_start_colour"),
          /* @__PURE__ */ jsx22("input", { type: tokens.includes(gradientStart) ? "text" : "color", value: gradientStart, onChange: (event) => setGradientStart(event.target.value) })
        ] }),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_end_colour_token"),
          /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_end_colour_token"), value: tokens.includes(gradientEnd) ? gradientEnd : "", onChange: (event) => {
            if (event.target.value) setGradientEnd(event.target.value);
          }, children: [
            /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_custom_colour") }),
            tokens.map((token) => /* @__PURE__ */ jsx22("option", { value: token, children: token }, token))
          ] })
        ] }),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_end_colour"),
          /* @__PURE__ */ jsx22("input", { type: tokens.includes(gradientEnd) ? "text" : "color", value: gradientEnd, onChange: (event) => setGradientEnd(event.target.value) })
        ] }),
        /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => write("background-image", `linear-gradient(${gradientStart}, ${gradientEnd})`), children: m.t("splicewire-beam-ux::messages.inspect_apply_gradient") })
      ] })),
      panel("advanced", m.t("splicewire-beam-ux::messages.inspect_advanced"), () => /* @__PURE__ */ jsxs16(Fragment12, { children: [
        [...new Set(style.layers.flatMap((layer) => Object.keys(layer.declarations)))].filter((property) => !Object.values(PANELS).flat().includes(property)).map(field),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_css_property"),
          /* @__PURE__ */ jsx22("input", { value: rawProperty, onChange: (event) => setRawProperty(event.target.value) })
        ] }),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_css_value_token"),
          /* @__PURE__ */ jsxs16("select", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_css_value_token"), value: tokens.includes(rawValue) ? rawValue : "", onChange: (event) => {
            if (event.target.value) setRawValue(event.target.value);
          }, children: [
            /* @__PURE__ */ jsx22("option", { value: "", children: m.t("splicewire-beam-ux::messages.inspect_custom_value") }),
            tokens.map((token) => /* @__PURE__ */ jsx22("option", { value: token, children: token }, token))
          ] })
        ] }),
        /* @__PURE__ */ jsxs16("label", { children: [
          m.t("splicewire-beam-ux::messages.inspect_css_value"),
          /* @__PURE__ */ jsx22("input", { list: tokenId, value: rawValue, onChange: (event) => setRawValue(event.target.value) })
        ] }),
        /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => write(rawProperty, rawValue), children: m.t("splicewire-beam-ux::messages.inspect_set_declaration") })
      ] })),
      /* @__PURE__ */ jsxs16("section", { "aria-label": m.t("splicewire-beam-ux::messages.inspect_text_contrast"), children: [
        /* @__PURE__ */ jsx22("h3", { children: m.t("splicewire-beam-ux::messages.inspect_text_contrast") }),
        /* @__PURE__ */ jsx22("p", { children: ratio === null ? m.t("splicewire-beam-ux::messages.inspect_contrast_unknown") : m.t(ratio >= 4.5 ? "splicewire-beam-ux::messages.inspect_contrast_meets" : "splicewire-beam-ux::messages.inspect_contrast_below", { ratio: ratio.toFixed(2) }) }),
        shade && ratio !== null && ratio < 4.5 && /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => write("color", shade), children: m.t("splicewire-beam-ux::messages.inspect_use_readable_shade", { shade }) })
      ] })
    ] })
  ] });
}
function ColourControls({ property, value, onChange, onError }) {
  const m = useBeamUxMessages();
  const parsed = colourInput(value);
  const alpha = parsed?.alpha ?? 1;
  const hex = parsed?.hex ?? "#000000";
  const change = (colour, opacity) => onChange(opacity === 1 ? colour : `rgb(${[1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16)).join(" ")} / ${opacity})`);
  const EyeDropper = globalThis.EyeDropper;
  return /* @__PURE__ */ jsxs16("div", { children: [
    !parsed && /* @__PURE__ */ jsx22("small", { children: m.t("splicewire-beam-ux::messages.inspect_colour_format_unsupported") }),
    /* @__PURE__ */ jsxs16("label", { children: [
      m.t("splicewire-beam-ux::messages.inspect_property_colour", { property }),
      /* @__PURE__ */ jsx22("input", { type: "color", "aria-label": m.t("splicewire-beam-ux::messages.inspect_property_colour", { property }), value: hex, disabled: !parsed, onChange: (event) => change(event.target.value, alpha) })
    ] }),
    /* @__PURE__ */ jsxs16("label", { children: [
      m.t("splicewire-beam-ux::messages.inspect_property_alpha", { property }),
      /* @__PURE__ */ jsx22("input", { type: "number", "aria-label": m.t("splicewire-beam-ux::messages.inspect_property_alpha", { property }), min: "0", max: "1", step: "0.05", value: alpha, disabled: !parsed, onChange: (event) => {
        const next = Number(event.target.value);
        if (Number.isFinite(next) && next >= 0 && next <= 1) {
          change(hex, next);
        }
      } })
    ] }),
    EyeDropper ? /* @__PURE__ */ jsx22("button", { type: "button", onClick: () => {
      void new EyeDropper().open().then((result) => change(result.sRGBHex, alpha)).catch((error) => {
        if (error?.name !== "AbortError") onError(notice("splicewire-beam-ux::messages.inspect_sample_failed"));
      });
    }, children: m.t("splicewire-beam-ux::messages.inspect_pick_from_screen", { property }) }) : /* @__PURE__ */ jsx22("small", { children: m.t("splicewire-beam-ux::messages.inspect_eyedropper_unavailable") })
  ] });
}
function colourInput(value) {
  const hex = /^#([a-f\d]{3}|[a-f\d]{6}|[a-f\d]{8})$/i.exec(value.trim());
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return { hex: "#" + full.slice(0, 6), alpha: full.length === 8 ? parseInt(full.slice(6), 16) / 255 : 1 };
  }
  const match = /^rgba?\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i.exec(value.trim());
  if (!match) return null;
  const channels = match.slice(1, 4).map(Number);
  const alpha = match[4] === void 0 ? 1 : Number(match[4]);
  if (channels.some((c) => c > 255) || !Number.isFinite(alpha) || alpha < 0 || alpha > 1) return null;
  return { hex: "#" + channels.map((c) => c.toString(16).padStart(2, "0")).join(""), alpha };
}

// src/canvas/NodeActionControl.tsx
import { useEffect as useEffect9, useRef as useRef6, useState as useState14 } from "react";
import { useEditShellMount as useEditShellMount3 } from "@schemastud/frame/editor";

// src/canvas/node-action.ts
function candidateOf(decision) {
  if (decision.decision !== "kept" || decision.verdict?.hardFail) return null;
  const node = decision.revision?.after?.truth;
  return node && typeof node === "object" && "kind" in node ? node : null;
}
function pathSegments(path) {
  if (path === "") return [];
  const parts = path.split(".");
  const segments = [Number(parts[0])];
  for (let i = 1; i < parts.length; i++) {
    if (parts[i] === "slots") {
      segments.push("slots", parts[i + 1], Number(parts[i + 2]));
      i += 2;
    } else {
      segments.push("children", Number(parts[i]));
    }
  }
  return segments;
}
function idOf(node) {
  return node && node.kind === "block" && typeof node.id === "string" && node.id !== "" ? node.id : void 0;
}
function pathOfId(doc, id) {
  const walk = (nodes, prefix) => {
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const path = prefix === "" ? String(i) : `${prefix}.${i}`;
      if (node.kind !== "block") continue;
      if (node.id === id) return path;
      const inChildren = walk(node.children, path);
      if (inChildren) return inChildren;
      for (const [name, slot] of Object.entries(node.slots ?? {})) {
        const inSlot = walk(slot, `${path}.slots.${name}`);
        if (inSlot) return inSlot;
      }
    }
    return null;
  };
  return walk(doc, "");
}
function refusalOf(decision) {
  if (candidateOf(decision)) return null;
  const reasons = decision.verdict?.reasons ?? [];
  return reasons.length > 0 ? reasons.join(" ") : notice("splicewire-beam-ux::messages.node_action_refused");
}

// src/canvas/NodeActionControl.tsx
import { jsx as jsx23, jsxs as jsxs17 } from "react/jsx-runtime";
function textOf(node) {
  if (isJsonText(node)) return node.value;
  if (isJsonBlock(node)) return node.children.map(textOf).join("");
  return "";
}
function NodeActionControl({ slug, entry: entryId, doc, path, refine, onApply }) {
  const m = useBeamUxMessages();
  const entry = entryId ?? slug;
  const [instruction, setInstruction] = useState14("");
  const [busy, setBusy] = useState14(false);
  const [offer, setOffer] = useState14(null);
  const [refusal, setRefusal] = useState14(null);
  const generation = useRef6(0);
  useEffect9(() => {
    generation.current += 1;
    setInstruction("");
    setOffer(null);
    setRefusal(null);
    setBusy(false);
    return () => {
      generation.current += 1;
    };
  }, [entry, path]);
  const node = getAt(doc, path);
  if (!node) return null;
  const shown = offer && offer.entry === entry && offer.path === path ? offer : null;
  const ask = async (mode) => {
    const current = getAt(doc, path);
    if (!current) return;
    const asked = generation.current;
    const live = () => generation.current === asked;
    setBusy(true);
    setOffer(null);
    setRefusal(null);
    try {
      const id = idOf(current);
      const decision = await refine(slug, {
        path: pathSegments(path),
        ...id ? { nodeId: id } : {},
        mode,
        ...mode === "refine" ? { instruction: instruction.trim() } : {},
        body: doc
      });
      if (!live()) return;
      const candidate = candidateOf(decision);
      if (!candidate) setRefusal(refusalOf(decision));
      else if (id && idOf(candidate) !== id) setRefusal(notice("splicewire-beam-ux::messages.node_action_id_dropped"));
      else setOffer({ entry, path, id, node: candidate, reference: decision.revision.reference, sent: current });
    } catch (failure) {
      if (live()) setRefusal(failure instanceof Error ? failure.message : String(failure));
    } finally {
      if (live()) setBusy(false);
    }
  };
  const accept = () => {
    const offer2 = shown;
    if (!offer2) return;
    const target = offer2.id ? pathOfId(doc, offer2.id) : offer2.path;
    const now = target ? getAt(doc, target) : null;
    if (!target || !now || JSON.stringify(now) !== JSON.stringify(offer2.sent)) {
      setOffer(null);
      setRefusal(notice("splicewire-beam-ux::messages.node_action_changed"));
      return;
    }
    onApply(updateAt(doc, target, () => offer2.node));
    setOffer(null);
    setInstruction("");
  };
  return /* @__PURE__ */ jsxs17("section", { "aria-label": m.t("splicewire-beam-ux::messages.node_action_region"), "data-node-action": "", children: [
    /* @__PURE__ */ jsxs17("label", { children: [
      m.t("splicewire-beam-ux::messages.node_action_instruction"),
      /* @__PURE__ */ jsx23("textarea", { value: instruction, onChange: (event) => setInstruction(event.target.value), rows: 2, disabled: busy })
    ] }),
    /* @__PURE__ */ jsxs17("div", { children: [
      /* @__PURE__ */ jsx23("button", { type: "button", disabled: busy || instruction.trim() === "", onClick: () => void ask("refine"), children: m.t("splicewire-beam-ux::messages.node_action_refine") }),
      /* @__PURE__ */ jsx23("button", { type: "button", disabled: busy, onClick: () => void ask("regenerate"), children: m.t("splicewire-beam-ux::messages.node_action_regenerate") })
    ] }),
    busy ? /* @__PURE__ */ jsx23("p", { role: "status", children: m.t("splicewire-beam-ux::messages.node_action_making") }) : null,
    refusal ? /* @__PURE__ */ jsx23("p", { role: "alert", "data-node-action-refusal": "", children: say(m, refusal) }) : null,
    shown ? /* @__PURE__ */ jsxs17("div", { role: "group", "aria-label": m.t("splicewire-beam-ux::messages.node_action_candidate"), "data-node-action-candidate": shown.reference, children: [
      /* @__PURE__ */ jsx23("p", { "data-node-action-preview": "", children: textOf(shown.node) }),
      /* @__PURE__ */ jsx23("button", { type: "button", onClick: accept, children: m.t("splicewire-beam-ux::messages.node_action_accept") }),
      /* @__PURE__ */ jsx23("button", { type: "button", onClick: () => setOffer(null), children: m.t("splicewire-beam-ux::messages.node_action_discard") })
    ] }) : null
  ] });
}
function SelectedNodeAction({ refine, ...rest }) {
  const selected = useEditShellMount3().selectedNodeId;
  if (!refine || !selected) return null;
  return /* @__PURE__ */ jsx23(NodeActionControl, { ...rest, path: selected, refine });
}

// src/canvas/monogram.ts
function monogram(name) {
  return name.match(/[\p{L}\p{N}]/u)?.[0].toUpperCase() ?? "";
}

// src/canvas/widgetRegistry.ts
import { createWidgetRegistry } from "@schemastud/seam";

// src/canvas/widgets.tsx
import { useState as useState15 } from "react";
import { jsx as jsx24, jsxs as jsxs18 } from "react/jsx-runtime";
function ClassChipsWidget({ id, value, disabled, readonly, onChange }) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const suggestions = config.classSuggestions ?? DEFAULT_CLASS_SUGGESTIONS;
  const classes = String(value ?? "").split(/\s+/).filter(Boolean);
  const [draft, setDraft] = useState15("");
  const locked = Boolean(disabled || readonly);
  return /* @__PURE__ */ jsxs18("div", { id, className: "ve-chips", "data-widget": "class-chips", children: [
    classes.map((c) => /* @__PURE__ */ jsxs18("span", { className: "ve-chip", children: [
      c,
      !locked && /* @__PURE__ */ jsx24(
        "button",
        {
          type: "button",
          onClick: () => onChange(classes.filter((x) => x !== c).join(" ")),
          children: "\xD7"
        }
      )
    ] }, c)),
    !locked && /* @__PURE__ */ jsx24(
      "input",
      {
        className: "ve-chip-in",
        list: `${id}-suggest`,
        value: draft,
        placeholder: m.t("splicewire-beam-ux::messages.canvas_add_class"),
        onChange: (e) => setDraft(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && draft.trim()) {
            e.preventDefault();
            onChange([...classes, draft.trim()].join(" "));
            setDraft("");
          }
        }
      }
    ),
    /* @__PURE__ */ jsx24("datalist", { id: `${id}-suggest`, children: suggestions.map((c) => /* @__PURE__ */ jsx24("option", { value: c }, c)) })
  ] });
}
function StyleRowsWidget({ id, value, disabled, readonly, onChange }) {
  const m = useBeamUxMessages();
  const config = useCanvas();
  const suggestions = config.varSuggestions ?? DEFAULT_VAR_SUGGESTIONS;
  const rows = styleRows(String(value ?? ""));
  const locked = Boolean(disabled || readonly);
  return /* @__PURE__ */ jsxs18("div", { id, "data-widget": "style-rows", children: [
    rows.map((r, i) => /* @__PURE__ */ jsxs18("div", { className: "ve-kv", children: [
      /* @__PURE__ */ jsx24(
        "input",
        {
          value: r.k,
          disabled: locked,
          onChange: (e) => onChange(joinStyle(rows.map((x, j) => j === i ? { ...x, k: e.target.value } : x))),
          placeholder: m.t("splicewire-beam-ux::messages.canvas_style_prop")
        }
      ),
      /* @__PURE__ */ jsx24(
        "input",
        {
          list: `${id}-suggest`,
          value: r.v,
          disabled: locked,
          onChange: (e) => onChange(joinStyle(rows.map((x, j) => j === i ? { ...x, v: e.target.value } : x))),
          placeholder: m.t("splicewire-beam-ux::messages.canvas_style_value")
        }
      ),
      !locked && /* @__PURE__ */ jsx24("button", { type: "button", onClick: () => onChange(joinStyle(rows.filter((_, j) => j !== i))), children: "\xD7" })
    ] }, i)),
    /* @__PURE__ */ jsx24("datalist", { id: `${id}-suggest`, children: suggestions.map((v) => /* @__PURE__ */ jsx24("option", { value: v }, v)) }),
    !locked && /* @__PURE__ */ jsx24(
      "button",
      {
        type: "button",
        className: "ve-add",
        onClick: () => onChange(joinStyle([...rows, { k: "color", v: "var(--fg)" }])),
        children: m.t("splicewire-beam-ux::messages.canvas_add_declaration")
      }
    )
  ] });
}

// src/canvas/widgetRegistry.ts
var CANVAS_WIDGET_NAME = "beam-ux-canvas";
function createCanvasWidgetRegistry(canvasWidget = CanvasWidget) {
  const registry = createWidgetRegistry();
  registry.registerWidget("class-chips", ClassChipsWidget);
  registry.registerWidget("style-rows", StyleRowsWidget);
  registry.registerWidget(CANVAS_WIDGET_NAME, canvasWidget);
  return registry;
}

// src/canvas/VisualEditor.tsx
import { Fragment as Fragment13, jsx as jsx25, jsxs as jsxs19 } from "react/jsx-runtime";
var INERT_SCHEMA = { type: "array", items: { type: "object" } };
function VisualEditor({
  value,
  onChange,
  onSave,
  theme: theme2,
  brand,
  onUndo,
  onRedo,
  canUndo = false,
  canRedo = false,
  nodeAction
}) {
  const onChangeRef = useRef7(onChange);
  onChangeRef.current = onChange;
  const themeRef = useRef7(theme2);
  themeRef.current = theme2;
  const registry = useMemo2(
    () => createCanvasWidgetRegistry((props) => /* @__PURE__ */ jsx25(CanvasWidget, { ...props, onChange: (doc) => onChangeRef.current(doc), theme: themeRef.current })),
    []
  );
  return /* @__PURE__ */ jsxs19(Fragment13, { children: [
    /* @__PURE__ */ jsx25("style", { dangerouslySetInnerHTML: { __html: veCss(theme2) } }),
    /* @__PURE__ */ jsx25(
      FiveRegionEditShell,
      {
        schema: INERT_SCHEMA,
        record: value,
        widget: CANVAS_WIDGET_NAME,
        registry,
        autosave: true,
        topBar: /* @__PURE__ */ jsx25(
          TopBarExtras,
          {
            brand,
            onSave,
            onUndo,
            onRedo,
            canUndo,
            canRedo
          }
        ),
        palette: /* @__PURE__ */ jsx25(CanvasPalette, {}),
        inspector: /* @__PURE__ */ jsxs19(Fragment13, { children: [
          /* @__PURE__ */ jsx25(BlockInspector, {}),
          /* @__PURE__ */ jsx25(SelectedNodeAction, { slug: nodeAction?.slug ?? "", entry: nodeAction?.entry, doc: value, refine: nodeAction?.refine, onApply: onChange })
        ] })
      }
    )
  ] });
}
function TopBarExtras({
  brand,
  onSave,
  onUndo,
  onRedo,
  canUndo,
  canRedo
}) {
  const m = useBeamUxMessages();
  const mount = useEditShellMount4();
  const label = brand ?? m.t("splicewire-beam-ux::messages.visual_editor_brand");
  const save = async () => {
    if (!onSave) return;
    mount.markSaving(true);
    try {
      await mount.flush();
      await onSave();
      mount.markDirty(false);
    } finally {
      mount.markSaving(false);
    }
  };
  return /* @__PURE__ */ jsxs19(Fragment13, { children: [
    /* @__PURE__ */ jsxs19("span", { className: "ve-brand", children: [
      monogram(label) && /* @__PURE__ */ jsx25("span", { className: "ve-mark", "aria-hidden": "true", children: monogram(label) }),
      label
    ] }),
    /* @__PURE__ */ jsx25("span", { className: "ve-hint", children: m.t("splicewire-beam-ux::messages.canvas_editor_hint") }),
    /* @__PURE__ */ jsx25("span", { className: "ve-spacer" }),
    (onUndo || onRedo) && /* @__PURE__ */ jsxs19(Fragment13, { children: [
      /* @__PURE__ */ jsxs19("button", { type: "button", className: "ve-toggle", onClick: onUndo, disabled: !canUndo, title: m.t("splicewire-beam-ux::messages.canvas_undo"), children: [
        "\u21B6 ",
        m.t("splicewire-beam-ux::messages.canvas_undo")
      ] }),
      /* @__PURE__ */ jsxs19("button", { type: "button", className: "ve-toggle", onClick: onRedo, disabled: !canRedo, title: m.t("splicewire-beam-ux::messages.canvas_redo"), children: [
        "\u21B7 ",
        m.t("splicewire-beam-ux::messages.canvas_redo")
      ] })
    ] }),
    onSave && /* @__PURE__ */ jsx25("button", { type: "button", className: "ve-toggle ve-save", onClick: save, children: m.t("splicewire-beam-ux::messages.canvas_save") })
  ] });
}

// src/canvas/CanvasClearance.tsx
import { useLayoutEffect, useRef as useRef8, useState as useState16 } from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
function canvasClearance(left, right, leftPanelRight, rightPanelLeft) {
  const width2 = Math.max(0, right - left);
  const l = leftPanelRight === null || leftPanelRight <= left ? 0 : Math.min(width2, leftPanelRight - left + 12);
  const r = rightPanelLeft === null || rightPanelLeft >= right ? 0 : Math.min(width2, right - rightPanelLeft + 12);
  const budget = Math.max(0, width2 - 240), scale = l + r > budget && l + r > 0 ? budget / (l + r) : 1;
  return { marginLeft: l * scale, marginRight: r * scale };
}
function CanvasClearance({ children, panels }) {
  const ref = useRef8(null);
  const [space, setSpace] = useState16({ marginLeft: 0, marginRight: 0 });
  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const update = () => {
      const box = parent.getBoundingClientRect(), style = getComputedStyle(parent);
      const left = box.left + parent.clientLeft + (parseFloat(style.paddingLeft) || 0);
      const right = box.left + parent.clientLeft + parent.clientWidth - (parseFloat(style.paddingRight) || 0);
      const lp = parent.querySelector(".pe-left"), rp = parent.querySelector(".pe-versions,.pe-right");
      const next = canvasClearance(left, right, lp?.getBoundingClientRect().right ?? null, rp?.getBoundingClientRect().left ?? null);
      setSpace((old) => old.marginLeft === next.marginLeft && old.marginRight === next.marginRight ? old : next);
    };
    update();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(parent);
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [panels]);
  return /* @__PURE__ */ jsx26("div", { ref, className: "pe-canvas", style: space, children });
}

// src/editor/SourceMode.tsx
import { useState as useState17 } from "react";
import { Fragment as Fragment14, jsx as jsx27, jsxs as jsxs20 } from "react/jsx-runtime";
function SourceMode({ local, conversion, allowed, language = "tsx", children }) {
  const m = useBeamUxMessages();
  const [busy, setBusy] = useState17(false);
  const [error, setError] = useState17(null);
  const run = async (fn) => {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(noticeOf(e, String(e)));
    } finally {
      setBusy(false);
    }
  };
  const source = local.session?.source;
  if (!allowed || !conversion) {
    if (source) return /* @__PURE__ */ jsxs20("div", { role: "alert", children: [
      m.t("splicewire-beam-ux::messages.editor_source_unavailable"),
      /* @__PURE__ */ jsx27("button", { onClick: local.discardSource, children: m.t("splicewire-beam-ux::messages.editor_discard_pending_source") })
    ] });
    return /* @__PURE__ */ jsx27(Fragment14, { children });
  }
  return /* @__PURE__ */ jsxs20(Fragment14, { children: [
    error && /* @__PURE__ */ jsx27("div", { role: "alert", children: say(m, error) }),
    !source ? /* @__PURE__ */ jsxs20(Fragment14, { children: [
      /* @__PURE__ */ jsx27("button", { disabled: busy || !local.session, onClick: () => void run(async () => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        await local.flushed();
        const body = local.session.body;
        const printed = await conversion.print(body);
        local.beginSource(printed.source, body);
      }), children: m.t("splicewire-beam-ux::messages.editor_source_mode") }),
      children
    ] }) : /* @__PURE__ */ jsxs20("section", { "aria-label": m.t("splicewire-beam-ux::messages.editor_source_mode"), children: [
      /* @__PURE__ */ jsx27("textarea", { "aria-label": m.t("splicewire-beam-ux::messages.editor_language_source", { language: language.toUpperCase() }), value: source.text, disabled: busy, onChange: (event) => local.editSource(event.target.value) }),
      /* @__PURE__ */ jsx27("button", { disabled: busy, onClick: () => void run(async () => {
        const parsed = await conversion.read(source.text, source.body);
        local.applySource(parsed.body);
      }), children: m.t("splicewire-beam-ux::messages.editor_apply_source") }),
      /* @__PURE__ */ jsx27("button", { disabled: busy, onClick: local.discardSource, children: m.t("splicewire-beam-ux::messages.editor_discard_source") })
    ] })
  ] });
}

// src/editor/PageSettings.tsx
import { useId as useId2 } from "react";
import { jsx as jsx28, jsxs as jsxs21 } from "react/jsx-runtime";
function PageSettings({ value, onChange, pageFields = null, fileLanguages = [], mediaLibrary, redirects = null }) {
  const m = useBeamUxMessages();
  const labelId = useId2();
  const fields = [
    ["title", "splicewire-beam-ux::messages.settings_field_title"],
    ["parentId", "splicewire-beam-ux::messages.settings_field_parent_id"],
    ["segment", "splicewire-beam-ux::messages.settings_field_segment"],
    ["navGroup", "splicewire-beam-ux::messages.settings_field_nav_group"],
    ["layout", "splicewire-beam-ux::messages.settings_field_layout"],
    ["template", "splicewire-beam-ux::messages.settings_field_template"],
    ["description", "splicewire-beam-ux::messages.settings_field_description"],
    ["socialImage", "splicewire-beam-ux::messages.settings_field_social_image"],
    ["publishedDate", "splicewire-beam-ux::messages.settings_field_published_date"]
  ];
  return /* @__PURE__ */ jsxs21("details", { className: "pe-page-settings", children: [
    /* @__PURE__ */ jsx28("summary", { children: m.t("splicewire-beam-ux::messages.settings_heading") }),
    /* @__PURE__ */ jsxs21("div", { className: "pe-page-settings-fields", role: "region", "aria-label": m.t("splicewire-beam-ux::messages.settings_fields_label"), children: [
      /* @__PURE__ */ jsx28("p", { children: m.t("splicewire-beam-ux::messages.settings_saved_with_draft") }),
      fields.map(([key, label]) => /* @__PURE__ */ jsxs21("label", { children: [
        m.t(label),
        /* @__PURE__ */ jsx28(
          "input",
          {
            type: key === "publishedDate" ? "date" : "text",
            value: value[key] ?? "",
            onChange: (event) => onChange({ ...value, [key]: event.target.value || (key === "title" ? "" : null) })
          }
        )
      ] }, key)),
      mediaLibrary && /* @__PURE__ */ jsx28(MediaPicker, { label: m.t("splicewire-beam-ux::messages.settings_field_social_image"), library: mediaLibrary, onChoose: (url) => onChange({ ...value, socialImage: url }) }),
      /* @__PURE__ */ jsxs21("label", { children: [
        m.t("splicewire-beam-ux::messages.settings_nav_order"),
        /* @__PURE__ */ jsx28("input", { type: "number", value: value.navOrder ?? "", onChange: (event) => onChange({ ...value, navOrder: event.target.value === "" ? null : Number(event.target.value) }) })
      ] }),
      /* @__PURE__ */ jsxs21("label", { children: [
        /* @__PURE__ */ jsx28("span", { id: `${labelId}-page-type`, children: m.t("splicewire-beam-ux::messages.settings_page_type") }),
        /* @__PURE__ */ jsx28("select", { "aria-labelledby": `${labelId}-page-type`, value: value.pageType ?? "WebPage", onChange: (event) => onChange({ ...value, pageType: event.target.value }), children: ["WebPage", "Article", "CollectionPage", "ProfilePage"].map((type) => /* @__PURE__ */ jsx28("option", { children: type }, type)) })
      ] }),
      (fileLanguages ?? []).length > 1 && /* @__PURE__ */ jsxs21("label", { children: [
        /* @__PURE__ */ jsx28("span", { id: `${labelId}-file-language`, children: m.t("splicewire-beam-ux::messages.settings_file_language") }),
        /* @__PURE__ */ jsx28(
          "select",
          {
            "aria-labelledby": `${labelId}-file-language`,
            value: value.fileLanguage ?? "",
            onChange: (event) => onChange({ ...value, fileLanguage: event.target.value }),
            children: (fileLanguages ?? []).map((language) => /* @__PURE__ */ jsx28("option", { value: language, children: language.toUpperCase() }, language))
          }
        )
      ] }),
      pageFields && pageFields.names.length > 0 && /* @__PURE__ */ jsxs21("label", { children: [
        /* @__PURE__ */ jsx28("span", { id: `${labelId}-child-fields`, children: m.t("splicewire-beam-ux::messages.settings_child_fields") }),
        /* @__PURE__ */ jsxs21(
          "select",
          {
            "aria-labelledby": `${labelId}-child-fields`,
            value: value.childFields ?? "",
            onChange: (event) => onChange({ ...value, childFields: event.target.value || null }),
            children: [
              /* @__PURE__ */ jsx28("option", { value: "", children: m.t("splicewire-beam-ux::messages.settings_none") }),
              pageFields.names.map((name) => /* @__PURE__ */ jsx28("option", { children: name }, name))
            ]
          }
        )
      ] }),
      pageFields?.schema && /* @__PURE__ */ jsx28(PageFieldInputs, { schema: pageFields.schema, value: value.fields ?? {}, onChange: (fields2) => onChange({ ...value, fields: fields2 }) }),
      /* @__PURE__ */ jsx28(UnclaimedKeys, { value: value.unclaimed ?? {}, onChange: (unclaimed) => onChange({ ...value, unclaimed }) }),
      redirects && /* @__PURE__ */ jsx28(RedirectsToPage, { redirects })
    ] })
  ] });
}
function PageFieldInputs({ schema, value, onChange }) {
  const m = useBeamUxMessages();
  const set = (name, next) => {
    const rest = { ...value };
    delete rest[name];
    onChange(next === null ? rest : { ...rest, [name]: next });
  };
  return /* @__PURE__ */ jsxs21("fieldset", { "aria-label": m.t("splicewire-beam-ux::messages.settings_page_fields"), children: [
    /* @__PURE__ */ jsx28("legend", { children: m.t("splicewire-beam-ux::messages.settings_page_fields") }),
    Object.entries(schema.properties ?? {}).map(([name, field]) => {
      const type = [field.type ?? "string"].flat().find((candidate) => candidate !== "null") ?? "string";
      const label = field.title ?? name;
      if (type === "boolean") {
        return /* @__PURE__ */ jsxs21("label", { children: [
          label,
          /* @__PURE__ */ jsx28("input", { type: "checkbox", checked: value[name] === true, onChange: (event) => set(name, event.target.checked) })
        ] }, name);
      }
      const numeric = type === "integer" || type === "number";
      return /* @__PURE__ */ jsxs21("label", { children: [
        label,
        /* @__PURE__ */ jsx28(
          "input",
          {
            type: numeric ? "number" : "text",
            value: value[name] === void 0 ? "" : String(value[name]),
            onChange: (event) => set(name, event.target.value === "" ? null : numeric ? Number(event.target.value) : event.target.value)
          }
        )
      ] }, name);
    })
  ] });
}
var ORIGINS = { author: "splicewire-beam-ux::messages.settings_origin_author", release: "splicewire-beam-ux::messages.settings_origin_release", takedown: "splicewire-beam-ux::messages.settings_origin_takedown", record: "splicewire-beam-ux::messages.settings_origin_record" };
function RedirectsToPage({ redirects }) {
  const m = useBeamUxMessages();
  return /* @__PURE__ */ jsxs21("fieldset", { "aria-label": m.t("splicewire-beam-ux::messages.settings_redirects"), children: [
    /* @__PURE__ */ jsx28("legend", { children: m.t("splicewire-beam-ux::messages.settings_redirects") }),
    redirects.length === 0 ? /* @__PURE__ */ jsx28("p", { children: m.t("splicewire-beam-ux::messages.settings_no_redirects") }) : /* @__PURE__ */ jsx28("ul", { children: redirects.map((redirect) => /* @__PURE__ */ jsx28("li", { children: [redirect.match === "prefix" ? m.t("splicewire-beam-ux::messages.settings_redirect_prefix", { path: redirect.path }) : redirect.path, redirect.permanent ? null : m.t("splicewire-beam-ux::messages.settings_temporary"), ORIGINS[redirect.origin] ? m.t(ORIGINS[redirect.origin]) : null].filter(Boolean).join(" \xB7 ") }, `${redirect.path} ${redirect.match}`)) })
  ] });
}
function UnclaimedKeys({ value, onChange }) {
  const m = useBeamUxMessages();
  const keys = Object.keys(value).sort();
  if (keys.length === 0) return null;
  return /* @__PURE__ */ jsxs21("fieldset", { "aria-label": m.t("splicewire-beam-ux::messages.settings_kept_keys"), children: [
    /* @__PURE__ */ jsx28("legend", { children: m.t("splicewire-beam-ux::messages.settings_kept_keys") }),
    /* @__PURE__ */ jsx28("p", { children: m.t("splicewire-beam-ux::messages.settings_kept_keys_explainer") }),
    /* @__PURE__ */ jsx28("dl", { children: keys.map((key) => /* @__PURE__ */ jsxs21("div", { children: [
      /* @__PURE__ */ jsx28("dt", { children: key }),
      /* @__PURE__ */ jsx28("dd", { children: value[key] }),
      /* @__PURE__ */ jsx28("button", { type: "button", onClick: () => onChange(Object.fromEntries(Object.entries(value).filter(([kept]) => kept !== key))), children: m.t("splicewire-beam-ux::messages.settings_remove_key", { key }) })
    ] }, key)) })
  ] });
}

// src/canvas/PageEditor.tsx
import {
  useEffect as useEffect11,
  useMemo as useMemo3,
  useRef as useRef10,
  useState as useState19
} from "react";
import {
  EditShellMountProvider,
  useEditShellMountController
} from "@schemastud/frame/editor";
import { WidgetRegistryContext } from "@schemastud/seam";

// src/editor/publication-state.ts
var isUnauthored = (state) => state.headVersion === null && state.publishedVersion === null && state.versions.length === 0;
var canMountPublication = (state, authoredComponent = false) => isUnauthored(state) || !!state.headVersion && !!state.publishedVersion || authoredComponent && state.publishedVersion === null && !!state.headVersion && state.versions.some((version) => version.id === state.headVersion);
function isAuthoredComponentEnvelope(envelope) {
  if (!envelope || typeof envelope !== "object") return false;
  const read = envelope;
  if (read.type !== "component" || !Array.isArray(read.body) || read.body.length !== 1) return false;
  const root = read.body[0];
  return !!root && root.kind === "block" && !!root.component && typeof root.component.name === "string" && Array.isArray(root.component.props);
}

// src/editor/use-local-session.ts
import { useEffect as useEffect10, useRef as useRef9, useState as useState18 } from "react";

// src/editor/local-session.ts
var copy = (value) => JSON.parse(JSON.stringify(value));
var equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var sameOwner = (a, b) => a.entry === b.entry && a.user === b.user;
var sessionKey = (identity) => JSON.stringify([identity.entry, identity.user, identity.base]);
var LocalSession = class _LocalSession {
  state;
  constructor(identity, body, pageSettings = null) {
    if (!identity.entry || !identity.user || identity.base !== null && (typeof identity.base !== "string" || !identity.base)) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_requires_identity"));
    this.state = { format: 1, identity: copy(identity), history: [copy(body)], cursor: 0, savedBody: copy(body), settingsHistory: [copy(pageSettings)], savedSettings: copy(pageSettings) };
  }
  static resume(identity, snapshot, initialSettings = null) {
    if (snapshot?.source && (typeof snapshot.source.text !== "string" || typeof snapshot.source.printed !== "string" || !Array.isArray(snapshot.source.body))) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_invalid_source"));
    if (!snapshot || snapshot.format !== 1 || !snapshot.identity || sessionKey(identity) !== sessionKey(snapshot.identity)) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_identity_differs"));
    if (!Array.isArray(snapshot.history) || !snapshot.history.length || !snapshot.history.every(Array.isArray) || !Array.isArray(snapshot.savedBody) || !Number.isInteger(snapshot.cursor) || snapshot.cursor < 0 || snapshot.cursor >= snapshot.history.length) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_invalid"));
    if (snapshot.settingsHistory !== void 0 && (!Array.isArray(snapshot.settingsHistory) || snapshot.settingsHistory.length !== snapshot.history.length || snapshot.settingsHistory.some((value) => value !== null && (typeof value !== "object" || Array.isArray(value))))) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_invalid_settings"));
    const session = new _LocalSession(identity, []);
    session.state = copy(snapshot);
    if (!session.state.settingsHistory) {
      session.state.settingsHistory = session.state.history.map(() => copy(initialSettings));
      session.state.savedSettings = copy(initialSettings);
    }
    return session;
  }
  /** Called only after the author chooses Restore unsaved changes; never a silent merge. */
  static restoreUnsaved(identity, serverBody, snapshot, serverSettings = null) {
    if (!sameOwner(identity, snapshot.identity)) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_identity_differs"));
    const session = _LocalSession.resume(snapshot.identity, snapshot, serverSettings);
    session.state.identity = copy(identity);
    session.state.savedBody = copy(serverBody);
    session.state.savedSettings = copy(serverSettings);
    return session;
  }
  get identity() {
    return copy(this.state.identity);
  }
  get body() {
    return copy(this.state.history[this.state.cursor]);
  }
  get pageSettings() {
    return copy(this.state.settingsHistory?.[this.state.cursor] ?? null);
  }
  get dirty() {
    return !!this.state.source || !equal(this.body, this.state.savedBody) || !equal(this.pageSettings, this.state.savedSettings ?? null);
  }
  get source() {
    return this.state.source ? copy(this.state.source) : null;
  }
  beginSource(text, printedBody = this.body) {
    if (!equal(printedBody, this.body)) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_changed_printing"));
    if (!this.state.source) this.state.source = { text, printed: text, body: copy(printedBody) };
  }
  editSource(text) {
    if (!this.state.source) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_source_not_open"));
    this.state.source.text = text;
  }
  applySource(body) {
    if (!this.state.source) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_source_not_open"));
    delete this.state.source;
    this.change(body);
  }
  discardSource() {
    delete this.state.source;
  }
  get canUndo() {
    return this.state.cursor > 0;
  }
  get canRedo() {
    return this.state.cursor + 1 < this.state.history.length;
  }
  change(body, pageSettings = this.pageSettings) {
    if (this.state.source) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_source_before_blocks"));
    if (equal(body, this.body) && equal(pageSettings, this.pageSettings)) return;
    this.state.settingsHistory ??= this.state.history.map(() => null);
    this.state.settingsHistory.splice(this.state.cursor + 1);
    this.state.settingsHistory.push(copy(pageSettings));
    this.state.history.splice(this.state.cursor + 1);
    this.state.history.push(copy(body));
    this.state.cursor++;
  }
  undo() {
    if (!this.state.source && this.canUndo) this.state.cursor--;
  }
  redo() {
    if (!this.state.source && this.canRedo) this.state.cursor++;
  }
  /** Save advances the server base, but deliberately preserves undo/redo and the session. */
  saved(base, savedBody = this.body, savedSettings = this.pageSettings) {
    if (this.state.source) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_source_before_save"));
    if (!base) throw new NoticeError(notice("splicewire-beam-ux::messages.editor_session_saved_requires_base"));
    this.state.identity.base = base;
    this.state.savedBody = copy(savedBody);
    this.state.savedSettings = copy(savedSettings);
  }
  snapshot() {
    return copy(this.state);
  }
};
var IndexedDbSessions = class {
  database;
  constructor(factory = indexedDB) {
    this.database = new Promise((resolve, reject) => {
      const request = factory.open("beam-editor-local-sessions", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("sessions");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new NoticeError(notice("splicewire-beam-ux::messages.editor_session_storage_blocked")));
    });
  }
  async read(identity) {
    const rows = await this.forEntry(identity.entry, identity.user);
    return rows.find((row) => row.identity.base === identity.base);
  }
  async forEntry(entry, user) {
    const database = await this.database;
    return new Promise((resolve, reject) => {
      const transaction = database.transaction("sessions", "readonly");
      const request = transaction.objectStore("sessions").getAll();
      request.onsuccess = () => resolve(request.result.filter((row) => row.identity?.entry === entry && row.identity?.user === user));
      request.onerror = () => reject(request.error);
    });
  }
  /** Atomic replacement when Save changes the base; the old key cannot remain as a false conflict. */
  async write(snapshot, previousIdentity) {
    LocalSession.resume(snapshot.identity, snapshot);
    const database = await this.database;
    await new Promise((resolve, reject) => {
      const transaction = database.transaction("sessions", "readwrite");
      const store = transaction.objectStore("sessions");
      if (previousIdentity) {
        if (!sameOwner(previousIdentity, snapshot.identity)) {
          transaction.abort();
          reject(new NoticeError(notice("splicewire-beam-ux::messages.editor_session_identity_differs")));
          return;
        }
        store.delete(sessionKey(previousIdentity));
      }
      store.put(copy(snapshot), sessionKey(snapshot.identity));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error ?? new NoticeError(notice("splicewire-beam-ux::messages.editor_session_write_aborted")));
    });
  }
  async discard(identity) {
    const database = await this.database;
    await new Promise((resolve, reject) => {
      const transaction = database.transaction("sessions", "readwrite");
      transaction.objectStore("sessions").delete(sessionKey(identity));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }
  async close() {
    (await this.database).close();
  }
};

// src/editor/use-local-session.ts
function useLocalSession(entry, user, base, body, enabled, pageSettings = null) {
  const [session, setSession] = useState18(null);
  const [pending, setPending] = useState18(null);
  const [error, setError] = useState18(null);
  const [, render] = useState18(0);
  const store = useRef9(null);
  const serial = useRef9(Promise.resolve());
  const persisted = useRef9(void 0);
  const server = useRef9({ body, base, pageSettings });
  server.current = { body, base, pageSettings };
  useEffect10(() => {
    if (!enabled || base === void 0) return;
    if (!user) {
      setError(notice("splicewire-beam-ux::messages.editor_session_requires_user"));
      return;
    }
    let live = true;
    const identity = { entry, user, base };
    const database = new IndexedDbSessions();
    store.current = database;
    database.forEntry(entry, user).then((rows) => {
      if (!live) return;
      const exact = rows.find((row) => row.identity.base === base);
      if (exact) {
        const resumed = LocalSession.resume(identity, exact, pageSettings);
        persisted.current = identity;
        setSession(resumed);
      } else if (rows.length) {
        setPending(rows[rows.length - 1]);
      } else setSession(new LocalSession(identity, body, pageSettings));
    }).catch((reason) => live && setError(reason instanceof NoticeError ? ["Error: ", reason.notice] : String(reason)));
    return () => {
      live = false;
      void serial.current.finally(() => database.close());
    };
  }, [entry, user, enabled]);
  const persist = (next) => {
    const snapshot = next.snapshot();
    const previous = persisted.current;
    persisted.current = snapshot.identity;
    serial.current = serial.current.then(() => store.current.write(snapshot, previous));
    void serial.current.catch((reason) => setError(reason instanceof NoticeError ? ["Error: ", reason.notice] : String(reason)));
    render((value) => value + 1);
  };
  const recover = async (restore) => {
    if (!pending || !user || server.current.base === void 0) return;
    const identity = { entry, user, base: server.current.base };
    const next = restore ? LocalSession.restoreUnsaved(identity, server.current.body, pending, server.current.pageSettings) : new LocalSession(identity, server.current.body, server.current.pageSettings);
    persisted.current = pending.identity;
    setSession(next);
    setPending(null);
    persist(next);
  };
  return {
    session,
    pending,
    error,
    recover,
    beginSource(text, printedBody) {
      if (session) {
        session.beginSource(text, printedBody);
        persist(session);
      }
    },
    editSource(text) {
      if (session) {
        session.editSource(text);
        persist(session);
      }
    },
    applySource(body2) {
      if (session) {
        session.applySource(body2);
        persist(session);
      }
    },
    discardSource() {
      if (session) {
        session.discardSource();
        persist(session);
      }
    },
    change(next, settings) {
      if (session) {
        session.change(next, settings);
        persist(session);
      }
    },
    undo() {
      if (session) {
        session.undo();
        persist(session);
      }
    },
    redo() {
      if (session) {
        session.redo();
        persist(session);
      }
    },
    saved(nextBase, savedBody, settings) {
      if (session) {
        session.saved(nextBase, savedBody, settings);
        persist(session);
      }
    },
    reset(nextBase, nextBody, settings = null) {
      if (!user) return;
      const next = new LocalSession({ entry, user, base: nextBase }, nextBody, settings);
      setSession(next);
      persist(next);
    },
    async flushed() {
      await serial.current;
    }
  };
}

// src/canvas/PageEditor.tsx
import { Fragment as Fragment15, jsx as jsx29, jsxs as jsxs22 } from "react/jsx-runtime";
var EMPTY_DOC2 = [
  {
    kind: "block",
    name: "div",
    isComponent: false,
    props: [],
    children: [],
    dynamic: false
  }
];
var isDoc = (b) => Array.isArray(b) && b.length > 0 && b.every((n) => !!n && typeof n === "object" && "kind" in n);
var isSelectedNodeComponent = (doc, path) => {
  const node = getAt(doc, path);
  return !!node && isJsonBlock(node) && node.isComponent;
};
function ModalAlert({ label, children }) {
  const ref = useRef10(null);
  useEffect11(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    ref.current?.querySelector("button")?.focus();
    return () => {
      if (previous?.isConnected) previous.focus();
    };
  }, []);
  return /* @__PURE__ */ jsx29(
    "div",
    {
      ref,
      className: "pe-modal",
      role: "alertdialog",
      "aria-label": label,
      "aria-modal": "true",
      onKeyDown: (event) => {
        if (event.key !== "Tab") return;
        const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      },
      children: /* @__PURE__ */ jsx29("div", { className: "pe-modal-content", children })
    }
  );
}
function PageEditor({
  slug,
  format,
  body = null,
  pageSettings = null,
  pageFields = null,
  fileLanguages = null,
  redirects = null,
  transport,
  notify,
  theme: theme2,
  fallbackDoc,
  brand,
  entryId,
  userId,
  reloadToken
}) {
  const m = useBeamUxMessages();
  const editing = useEditMode();
  const initial = isDoc(body) ? body : fallbackDoc?.(slug) ?? EMPTY_DOC2;
  const [doc, setDoc] = useState19(initial);
  const docRef = useRef10(doc);
  docRef.current = doc;
  const editedRef = useRef10(false);
  const onCanvasChange = (next) => {
    docRef.current = next;
    editedRef.current = true;
    local.change(next);
    setDoc(next);
  };
  useEffect11(() => {
    if (reloadToken === void 0) return;
    setDoc(isDoc(body) ? body : fallbackDoc?.(slug) ?? EMPTY_DOC2);
  }, [reloadToken]);
  const mount = useEditShellMountController();
  const registry = useMemo3(() => createCanvasWidgetRegistry(), []);
  const [leftOpen, setLeftOpen] = useState19(true);
  const [rightOpen, setRightOpen] = useState19(false);
  useEffect11(() => {
    if (mount.selectedNodeId) setRightOpen(true);
  }, [mount.selectedNodeId]);
  const publishable = !!(transport.saveDraft && transport.publish && transport.listVersions && transport.restoreVersion);
  const [publication, setPublication] = useState19(
    null
  );
  const [publicationError, setPublicationError] = useState19(null);
  const [conflict, setConflict] = useState19(false);
  const canvasConfig = useCanvas();
  const local = useLocalSession(
    entryId ?? slug,
    userId,
    publication?.headVersion,
    initial,
    editing && !!publication,
    pageSettings ?? null
  );
  useEffect11(() => {
    if (!local.session) return;
    const current = local.session.body;
    docRef.current = current;
    setDoc(current);
    editedRef.current = local.session.dirty;
    mount.markDirty(local.session.dirty);
  }, [
    local.session,
    local.session?.snapshot().cursor,
    JSON.stringify(local.session?.body),
    local.session?.dirty
  ]);
  const onUndo = async () => {
    await mount.flush();
    local.undo();
  };
  const onRedo = async () => {
    await mount.flush();
    local.redo();
  };
  const canUndo = local.session?.canUndo ?? false;
  const canRedo = local.session?.canRedo ?? false;
  const [versionsOpen, setVersionsOpen] = useState19(false);
  const [pendingRestore, setPendingRestore] = useState19(
    null
  );
  const [confirmClear, setConfirmClear] = useState19(false);
  const [publishChoice, setPublishChoice] = useState19(null);
  const [busy, setBusy] = useState19(false);
  const askedForPublication = useRef10(false);
  useEffect11(() => {
    if (!editing || !publishable || askedForPublication.current) return;
    askedForPublication.current = true;
    let live = true;
    transport.listVersions?.(slug).then((state) => {
      if (!live) return;
      if (!canMountPublication(state)) {
        setPublicationError(notice("splicewire-beam-ux::messages.page_no_publication_pin"));
      } else setPublication(state);
    }).catch(
      () => live && setPublicationError(notice("splicewire-beam-ux::messages.page_history_load_failed"))
    );
    return () => {
      live = false;
    };
  }, [editing, publishable, slug]);
  if (!editing) {
    return /* @__PURE__ */ jsx29(TreeRender, { tree: doc });
  }
  const exit = () => window.dispatchEvent(new CustomEvent("beam-ux:exit"));
  const saveDraft = async () => {
    if (local.session?.source) {
      notify?.error(m.t("splicewire-beam-ux::messages.page_source_mode_before_save"));
      return;
    }
    if (!transport.saveDraft || !local.session) return;
    setBusy(true);
    try {
      await mount.flush();
      const sent = docRef.current;
      const sentSettings = local.session.pageSettings;
      const next = sentSettings ? await transport.saveDraft(
        slug,
        sent,
        local.session.identity.base,
        sentSettings
      ) : await transport.saveDraft(slug, sent, local.session.identity.base);
      setPublication(next);
      if (!next.headVersion) throw new Error("Save returned no version.");
      local.saved(next.headVersion, sent, sentSettings);
      mount.markDirty(false);
      editedRef.current = false;
      notify?.success(m.t("splicewire-beam-ux::messages.page_draft_saved"));
      return next;
    } catch (error) {
      if (error?.status === 409) setConflict(true);
      else notify?.error(m.t("splicewire-beam-ux::messages.page_draft_save_failed"));
    } finally {
      setBusy(false);
    }
  };
  const publish = async () => {
    if (!transport.publish || !publication || !local.session) return;
    let ref = local.session.identity.base;
    if (isUnauthored(publication)) {
      const draft = await saveDraft();
      if (!draft?.headVersion) return;
      ref = draft.headVersion;
    }
    if (!ref) return;
    setBusy(true);
    try {
      const next = await transport.publish(slug, ref);
      setPublication(next);
      if (next.compileError) notify?.error(next.compileError);
      else
        notify?.success(
          next.release && next.release.status !== "published" ? m.t("splicewire-beam-ux::messages.page_release_submitted") : m.t("splicewire-beam-ux::messages.page_published")
        );
    } catch {
      notify?.error(m.t("splicewire-beam-ux::messages.page_publish_failed"));
    } finally {
      setBusy(false);
    }
  };
  const publishNow = async () => {
    await mount.flush();
    if ((local.session?.dirty || editedRef.current) && !(publication && isUnauthored(publication))) {
      notify?.error(m.t("splicewire-beam-ux::messages.page_save_before_publish"));
      return;
    }
    return publish();
  };
  const savedRef = local.session?.identity.base ?? null;
  const offersChoice = !!(transport.previewVersion || transport.listReleases && transport.releaseCommand);
  const openPublish = async () => {
    await mount.flush();
    if (!offersChoice || !savedRef || !publication || isUnauthored(publication) || local.session?.dirty || editedRef.current) {
      return publishNow();
    }
    let releases = [];
    if (transport.listReleases && transport.releaseCommand) {
      try {
        releases = (await transport.listReleases()).filter(
          (release) => ["draft", "in_review", "approved", "scheduled"].includes(release.status)
        );
      } catch {
        notify?.error(m.t("splicewire-beam-ux::messages.page_releases_load_failed"));
      }
    }
    setPublishChoice({ releases, releaseId: releases[0]?.id ?? "" });
  };
  const addToRelease = async () => {
    if (!publishChoice?.releaseId || !transport.releaseCommand || !savedRef) return;
    setBusy(true);
    try {
      const updated = await transport.releaseCommand(publishChoice.releaseId, {
        action: "member",
        entryId: entryId ?? publication?.id ?? "",
        ref: savedRef
      });
      setPublishChoice(
        (current) => current && {
          ...current,
          releases: current.releases.map((release) => release.id === updated.id ? updated : release)
        }
      );
      notify?.success(m.t("splicewire-beam-ux::messages.page_added_to_release", { title: updated.title }));
    } catch (failure) {
      notify?.error(failure instanceof Error ? failure.message : m.t("splicewire-beam-ux::messages.page_add_to_release_failed"));
    } finally {
      setBusy(false);
    }
  };
  const chosenRelease = publishChoice?.releases.find((release) => release.id === publishChoice.releaseId);
  const toggleVersions = async () => {
    const opening = !versionsOpen;
    setVersionsOpen(opening);
    setPendingRestore(null);
    if (!opening) return;
    setRightOpen(false);
    setBusy(true);
    try {
      if (transport.listVersions)
        setPublication(await transport.listVersions(slug));
    } catch {
      notify?.error(m.t("splicewire-beam-ux::messages.page_versions_load_failed"));
    } finally {
      setBusy(false);
    }
  };
  const restore = async (version) => {
    await mount.flush();
    if (local.session?.dirty || editedRef.current) {
      notify?.error(
        m.t("splicewire-beam-ux::messages.page_save_before_restore")
      );
      return;
    }
    if (!transport.restoreVersion) return;
    setBusy(true);
    try {
      const next = await transport.restoreVersion(slug, version.id);
      setPublication(next);
      setPendingRestore(null);
      if (transport.loadBody) {
        const restored = await transport.loadBody(slug);
        if (Array.isArray(restored?.body) && next.headVersion) {
          local.reset(next.headVersion, restored.body, restored.pageSettings);
          setDoc(restored.body);
        }
        mount.markDirty(false);
        notify?.success(m.t("splicewire-beam-ux::messages.page_restored", { version: version.readable }));
      } else {
        notify?.success(m.t("splicewire-beam-ux::messages.page_restored_reload", { version: version.readable }));
      }
    } catch {
      notify?.error(m.t("splicewire-beam-ux::messages.page_restore_failed", { version: version.readable }));
    } finally {
      setBusy(false);
    }
  };
  const openPreview = async (version) => {
    if (!transport.previewVersion) return;
    const popup = window.open("about:blank", "_blank");
    if (!popup) {
      notify?.error(m.t("splicewire-beam-ux::messages.page_allow_popups"));
      return;
    }
    popup.opener = null;
    try {
      const preview = await transport.previewVersion(slug, version.id);
      const target = new URL(preview.url, window.location.href);
      if (target.origin !== window.location.origin) {
        throw new Error("Preview URL must stay on this host");
      }
      popup.location.href = target.href;
    } catch {
      popup.close();
      notify?.error(m.t("splicewire-beam-ux::messages.page_open_failed", { version: version.readable }));
    }
  };
  const clearContent = async () => {
    if (local.session?.source) {
      notify?.error(m.t("splicewire-beam-ux::messages.page_source_mode_before_clear"));
      return;
    }
    if (!transport.clearBody) return;
    setBusy(true);
    try {
      const next = await transport.clearBody(slug);
      if (next && typeof next === "object" && "versions" in next) {
        const state = next;
        setPublication(state);
        if (state.headVersion) local.reset(state.headVersion, []);
      }
      setDoc([]);
      mount.markDirty(false);
      setConfirmClear(false);
      notify?.success(m.t("splicewire-beam-ux::messages.page_content_removed"));
    } catch {
      notify?.error(m.t("splicewire-beam-ux::messages.page_remove_failed"));
    } finally {
      setBusy(false);
    }
  };
  if (!publishable || !entryId || !userId)
    return /* @__PURE__ */ jsx29("div", { role: "alert", children: m.t("splicewire-beam-ux::messages.page_requires_transport") });
  if (publicationError || local.error)
    return /* @__PURE__ */ jsx29("div", { role: "alert", children: say(m, publicationError ?? local.error) });
  if (local.pending)
    return /* @__PURE__ */ jsxs22("div", { role: "alertdialog", "aria-label": m.t("splicewire-beam-ux::messages.page_session_base_moved"), children: [
      /* @__PURE__ */ jsx29("p", { children: m.t("splicewire-beam-ux::messages.page_session_base_moved_prompt", { base: local.pending.identity.base }) }),
      /* @__PURE__ */ jsx29("button", { onClick: () => void local.recover(true), children: m.t("splicewire-beam-ux::messages.page_restore_unsaved") }),
      /* @__PURE__ */ jsx29("button", { onClick: () => void local.recover(false), children: m.t("splicewire-beam-ux::messages.page_discard") })
    ] });
  if (!local.session) return /* @__PURE__ */ jsx29("div", { role: "status", children: m.t("splicewire-beam-ux::messages.page_loading_session") });
  const resolveConflict = async (keepOurs) => {
    if (local.session?.source) {
      notify?.error(m.t("splicewire-beam-ux::messages.page_source_before_conflict"));
      return;
    }
    if (!transport.listVersions || !transport.loadBody || !transport.saveDraft)
      return;
    try {
      const current = await transport.listVersions(slug);
      if (!current.headVersion) throw new Error("No current version");
      if (keepOurs) {
        const sent = docRef.current;
        const sentSettings = local.session?.pageSettings ?? null;
        const next = sentSettings ? await transport.saveDraft(
          slug,
          sent,
          current.headVersion,
          sentSettings
        ) : await transport.saveDraft(slug, sent, current.headVersion);
        if (!next.headVersion) throw new Error("No saved version");
        local.saved(next.headVersion, sent, sentSettings);
        setPublication(next);
      } else {
        const envelope = await transport.loadBody(slug);
        if (!Array.isArray(envelope.body)) throw new Error("No current body");
        local.reset(current.headVersion, envelope.body, envelope.pageSettings);
        setPublication(current);
      }
      setConflict(false);
    } catch {
      notify?.error(m.t("splicewire-beam-ux::messages.page_conflict_changed_again"));
    }
  };
  return /* @__PURE__ */ jsx29(WidgetRegistryContext.Provider, { value: registry, children: /* @__PURE__ */ jsxs22(EditShellMountProvider, { value: mount, children: [
    /* @__PURE__ */ jsx29(
      "style",
      {
        dangerouslySetInnerHTML: { __html: veCss(theme2) + peCss(theme2) }
      }
    ),
    conflict && /* @__PURE__ */ jsxs22(ModalAlert, { label: m.t("splicewire-beam-ux::messages.page_save_conflict"), children: [
      /* @__PURE__ */ jsx29("p", { children: m.t("splicewire-beam-ux::messages.page_save_conflict_prompt") }),
      /* @__PURE__ */ jsx29("button", { onClick: () => void resolveConflict(false), children: m.t("splicewire-beam-ux::messages.page_reload_theirs") }),
      /* @__PURE__ */ jsx29("button", { onClick: () => void resolveConflict(true), children: m.t("splicewire-beam-ux::messages.page_save_ours") })
    ] }),
    /* @__PURE__ */ jsx29(
      CanvasClearance,
      {
        panels: `${leftOpen}-${rightOpen}-${versionsOpen}-${confirmClear}`,
        children: /* @__PURE__ */ jsx29(
          SourceMode,
          {
            local,
            allowed: (format == null || format === "tsx") && (!canvasConfig.profile || !("x-admits-code" in canvasConfig.profile) || canvasConfig.profile["x-admits-code"] !== false),
            conversion: transport.printSource && transport.readSource ? {
              print: (body2) => transport.printSource(slug, body2),
              read: (source, body2) => transport.readSource(slug, source, body2)
            } : void 0,
            children: /* @__PURE__ */ jsx29(
              CanvasWidget,
              {
                value: doc,
                onChange: onCanvasChange,
                editShellMount: mount,
                theme: theme2,
                hideBreadcrumb: true
              }
            )
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs22("div", { className: "pe-bar", children: [
      /* @__PURE__ */ jsxs22("span", { className: "pe-brand", children: [
        brand && monogram(brand) && /* @__PURE__ */ jsx29("span", { className: "pe-mark", "aria-hidden": "true", children: monogram(brand) }),
        brand || m.t("splicewire-beam-ux::messages.page_editing_slug", { slug })
      ] }),
      !local.session.source && local.session.pageSettings && /* @__PURE__ */ jsx29(
        PageSettings,
        {
          value: local.session.pageSettings,
          pageFields,
          fileLanguages,
          redirects,
          onChange: (settings) => local.change(local.session.body, settings)
        }
      ),
      /* @__PURE__ */ jsx29("span", { style: { flex: 1 } }),
      /* @__PURE__ */ jsxs22(Fragment15, { children: [
        /* @__PURE__ */ jsxs22(
          "button",
          {
            className: "pe-btn",
            onClick: onUndo,
            disabled: !canUndo,
            title: m.t("splicewire-beam-ux::messages.page_undo"),
            children: [
              "\u21B6 ",
              m.t("splicewire-beam-ux::messages.page_undo")
            ]
          }
        ),
        /* @__PURE__ */ jsxs22(
          "button",
          {
            className: "pe-btn",
            onClick: onRedo,
            disabled: !canRedo,
            title: m.t("splicewire-beam-ux::messages.page_redo"),
            children: [
              "\u21B7 ",
              m.t("splicewire-beam-ux::messages.page_redo")
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx29("button", { className: "pe-btn", onClick: () => setLeftOpen((v) => !v), children: m.t("splicewire-beam-ux::messages.page_insert") }),
      /* @__PURE__ */ jsx29("button", { className: "pe-btn", onClick: () => setRightOpen((v) => !v), children: m.t("splicewire-beam-ux::messages.page_inspector") }),
      publishable && /* @__PURE__ */ jsxs22(Fragment15, { children: [
        publication?.draftPending && /* @__PURE__ */ jsxs22("span", { className: "pe-draft", children: [
          m.t("splicewire-beam-ux::messages.page_draft_pending"),
          publication.publishedReadable ? ` ${m.t("splicewire-beam-ux::messages.page_readers_see", { version: publication.publishedReadable })}` : ""
        ] }),
        /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            onClick: saveDraft,
            disabled: busy,
            title: m.t("splicewire-beam-ux::messages.page_save_draft_title"),
            children: m.t("splicewire-beam-ux::messages.page_save_draft")
          }
        ),
        /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            onClick: toggleVersions,
            disabled: busy,
            children: m.t("splicewire-beam-ux::messages.page_versions")
          }
        )
      ] }),
      transport.clearBody && /* @__PURE__ */ jsx29(
        "button",
        {
          className: "pe-btn",
          onClick: () => setConfirmClear(true),
          disabled: busy,
          children: m.t("splicewire-beam-ux::messages.page_remove_content")
        }
      ),
      /* @__PURE__ */ jsx29(
        "button",
        {
          className: "pe-btn primary",
          onClick: () => void openPublish(),
          disabled: busy,
          title: m.t("splicewire-beam-ux::messages.page_publish_title"),
          children: m.t("splicewire-beam-ux::messages.page_publish")
        }
      ),
      /* @__PURE__ */ jsx29("button", { className: "pe-btn", onClick: exit, children: m.t("splicewire-beam-ux::messages.page_exit") })
    ] }),
    publishChoice && /* @__PURE__ */ jsx29(ModalAlert, { label: m.t("splicewire-beam-ux::messages.page_publish"), children: /* @__PURE__ */ jsxs22("div", { className: "pe-confirm", children: [
      /* @__PURE__ */ jsx29("span", { children: m.t("splicewire-beam-ux::messages.page_publish_choice") }),
      /* @__PURE__ */ jsxs22("div", { className: "pe-confirm-actions", children: [
        /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn primary",
            disabled: busy,
            onClick: () => {
              setPublishChoice(null);
              void publishNow();
            },
            children: m.t("splicewire-beam-ux::messages.page_publish_now")
          }
        ),
        transport.previewVersion && savedRef && /* @__PURE__ */ jsx29("button", { className: "pe-btn", onClick: () => void openPreview({ id: savedRef, readable: m.t("splicewire-beam-ux::messages.page_this_version") }), children: m.t("splicewire-beam-ux::messages.page_preview") })
      ] }),
      publishChoice.releases.length > 0 && /* @__PURE__ */ jsxs22("div", { className: "pe-confirm-actions", children: [
        /* @__PURE__ */ jsxs22("label", { children: [
          m.t("splicewire-beam-ux::messages.page_open_release"),
          " ",
          /* @__PURE__ */ jsx29(
            "select",
            {
              value: publishChoice.releaseId,
              onChange: (event) => setPublishChoice((current) => current && { ...current, releaseId: event.target.value }),
              children: publishChoice.releases.map((release) => /* @__PURE__ */ jsx29("option", { value: release.id, children: release.title }, release.id))
            }
          )
        ] }),
        /* @__PURE__ */ jsx29("button", { className: "pe-btn", disabled: busy || !publishChoice.releaseId, onClick: () => void addToRelease(), children: m.t("splicewire-beam-ux::messages.page_add_to_release") }),
        chosenRelease?.previewHref && /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            onClick: () => window.open(chosenRelease.previewHref, "_blank", "noopener"),
            children: m.t("splicewire-beam-ux::messages.page_preview_release")
          }
        )
      ] }),
      /* @__PURE__ */ jsx29("div", { className: "pe-confirm-actions", children: /* @__PURE__ */ jsx29("button", { className: "pe-btn", onClick: () => setPublishChoice(null), children: m.t("splicewire-beam-ux::messages.page_cancel") }) })
    ] }) }),
    confirmClear && /* @__PURE__ */ jsx29(ModalAlert, { label: m.t("splicewire-beam-ux::messages.page_confirm_remove_content"), children: /* @__PURE__ */ jsxs22("div", { className: "pe-confirm", children: [
      /* @__PURE__ */ jsx29("span", { children: m.t("splicewire-beam-ux::messages.page_clear_prompt") }),
      /* @__PURE__ */ jsxs22("div", { className: "pe-confirm-actions", children: [
        /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn primary",
            onClick: clearContent,
            disabled: busy,
            children: m.t("splicewire-beam-ux::messages.page_confirm_remove")
          }
        ),
        /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            onClick: () => setConfirmClear(false),
            children: m.t("splicewire-beam-ux::messages.page_cancel")
          }
        )
      ] })
    ] }) }),
    leftOpen && /* @__PURE__ */ jsx29("aside", { className: "pe-panel pe-left", children: /* @__PURE__ */ jsx29(CanvasPalette, {}) }),
    publication?.release && transport.releaseCommand && /* @__PURE__ */ jsx29(
      ReleasePanel,
      {
        release: publication.release,
        initialEntryId: entryId ?? publication.id,
        entries: [
          {
            id: publication.id,
            title: slug,
            versions: publication.versions.map((version) => ({
              id: version.id,
              label: version.readable ?? version.id
            }))
          }
        ],
        onCommand: async (command) => {
          const release = await transport.releaseCommand(
            publication.release.id,
            command
          );
          const state = await transport.listVersions(slug);
          setPublication({ ...state, release });
        },
        onRemoveRedirect: transport.removeRedirect
      }
    ),
    publication && publication.versions.length > 0 && transport.listReleases && transport.createRelease && transport.releaseCommand && /* @__PURE__ */ jsx29(
      BuiltReleaseAssembly,
      {
        entryId: entryId ?? publication.id,
        entryTitle: slug,
        versions: publication.versions.map((version) => ({
          id: version.id,
          label: version.readable ?? version.id
        })),
        canTakeDown: publication.publishedVersion !== null,
        listReleases: transport.listReleases,
        createRelease: transport.createRelease,
        releaseCommand: transport.releaseCommand,
        removeRedirect: transport.removeRedirect
      }
    ),
    versionsOpen && /* @__PURE__ */ jsxs22("aside", { className: "pe-panel pe-versions", "aria-label": m.t("splicewire-beam-ux::messages.page_versions"), children: [
      /* @__PURE__ */ jsx29("h3", { children: m.t("splicewire-beam-ux::messages.page_versions") }),
      pendingRestore && /* @__PURE__ */ jsxs22(
        "div",
        {
          className: "pe-confirm",
          role: "alertdialog",
          "aria-label": m.t("splicewire-beam-ux::messages.page_confirm_restore"),
          children: [
            /* @__PURE__ */ jsx29("span", { children: m.t("splicewire-beam-ux::messages.page_restore_prompt", { version: pendingRestore.readable }) }),
            /* @__PURE__ */ jsxs22("div", { className: "pe-confirm-actions", children: [
              /* @__PURE__ */ jsx29(
                "button",
                {
                  className: "pe-btn primary",
                  onClick: () => restore(pendingRestore),
                  disabled: busy,
                  children: m.t("splicewire-beam-ux::messages.page_confirm_restore")
                }
              ),
              /* @__PURE__ */ jsx29(
                "button",
                {
                  className: "pe-btn",
                  onClick: () => setPendingRestore(null),
                  children: m.t("splicewire-beam-ux::messages.page_cancel")
                }
              )
            ] })
          ]
        }
      ),
      publication === null && /* @__PURE__ */ jsx29("div", { className: "pe-version", children: m.t("splicewire-beam-ux::messages.page_loading") }),
      publication !== null && publication.versions.length === 0 && /* @__PURE__ */ jsx29("div", { className: "pe-version", children: m.t("splicewire-beam-ux::messages.page_no_versions") }),
      publication?.versions.map((version) => /* @__PURE__ */ jsxs22("div", { className: "pe-version", children: [
        /* @__PURE__ */ jsxs22("span", { className: "pe-version-text", children: [
          /* @__PURE__ */ jsx29("span", { className: "pe-version-ref", title: version.readable, children: version.readable }),
          /* @__PURE__ */ jsx29(VersionRecordingReferences, { recordings: version.recordings }),
          version.label && /* @__PURE__ */ jsx29("span", { className: "pe-version-label", title: version.label, children: version.label })
        ] }),
        version.isPublished && /* @__PURE__ */ jsx29("span", { className: "pe-version-tag published", children: m.t("splicewire-beam-ux::messages.page_tag_published") }),
        version.isHead && !version.isPublished && /* @__PURE__ */ jsx29("span", { className: "pe-version-tag head", children: m.t("splicewire-beam-ux::messages.page_tag_draft") }),
        transport.previewVersion && /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            "aria-label": m.t("splicewire-beam-ux::messages.page_open_version", { version: version.readable }),
            onClick: () => void openPreview(version),
            disabled: busy,
            children: m.t("splicewire-beam-ux::messages.page_open")
          }
        ),
        !version.isPublished && /* @__PURE__ */ jsx29(
          "button",
          {
            className: "pe-btn",
            "aria-label": m.t("splicewire-beam-ux::messages.page_restore_version", { version: version.readable }),
            onClick: () => setPendingRestore(version),
            disabled: busy,
            children: m.t("splicewire-beam-ux::messages.page_restore")
          }
        )
      ] }, version.id))
    ] }),
    rightOpen && !versionsOpen && /* @__PURE__ */ jsxs22("aside", { className: "pe-panel pe-right", children: [
      mount.selectedNodeId && /* @__PURE__ */ jsxs22(Fragment15, { children: [
        /* @__PURE__ */ jsx29(
          Breadcrumb,
          {
            doc,
            path: mount.selectedNodeId,
            onSelect: mount.selectNode
          }
        ),
        isSelectedNodeComponent(doc, mount.selectedNodeId) && /* @__PURE__ */ jsxs22("div", { className: "pe-comp-badge", children: [
          "\u25C6 ",
          m.t("splicewire-beam-ux::messages.page_component_badge")
        ] })
      ] }),
      /* @__PURE__ */ jsx29(BlockInspector, {}),
      /* @__PURE__ */ jsx29(SelectedNodeAction, { slug, entry: entryId ?? void 0, doc, refine: transport.refineNode, onApply: onCanvasChange })
    ] })
  ] }) });
}

// src/canvas/format.ts
var CANVAS_FORMATS = ["tsx"];
function canvasAccepts(entry) {
  if (typeof entry.bodyKind === "string" && entry.bodyKind !== "") {
    return entry.bodyKind === "blocks";
  }
  return canvasAcceptsFormat(entry.format);
}
function canvasAcceptsFormat(format) {
  return typeof format === "string" && CANVAS_FORMATS.includes(format);
}
function canvasRefusalFor(format, messages = englishBeamUxMessages) {
  return typeof format === "string" && format !== "" ? messages.t("splicewire-beam-ux::messages.canvas_refusal_format", { format }) : messages.t("splicewire-beam-ux::messages.canvas_refusal_unknown_format");
}

export {
  DEFAULT_CANVAS_THEME,
  selectionCss,
  dropIndicatorCss,
  veCss,
  peCss,
  isUnauthored,
  canMountPublication,
  isAuthoredComponentEnvelope,
  PageSettings,
  SourceMode,
  VIEW_GATE_ATTR,
  EDIT_GATE_ATTR,
  RESERVED_ATTRS,
  editGateOf,
  viewGateOf,
  blockToProps,
  islandProps,
  attrsView,
  blockText,
  applyAttrs,
  setAttrs,
  renderNode,
  TreeRender,
  CanvasProvider,
  useCanvas,
  isIsland,
  isEditGated,
  edgeAt,
  CanvasNode,
  Breadcrumb,
  ContextMenu,
  attrsSchemaFor,
  insertRelativeTo,
  DEFAULT_BLOCK_TEMPLATES,
  DEFAULT_CLASS_SUGGESTIONS,
  DEFAULT_VAR_SUGGESTIONS,
  TEMPLATE_DATA_KEY,
  CanvasWidget,
  CanvasPalette,
  candidateOf,
  pathSegments,
  refusalOf,
  NodeActionControl,
  ClassChipsWidget,
  StyleRowsWidget,
  CANVAS_WIDGET_NAME,
  createCanvasWidgetRegistry,
  VisualEditor,
  useLocalSession,
  PageEditor,
  CANVAS_FORMATS,
  canvasAccepts,
  canvasAcceptsFormat,
  canvasRefusalFor
};
//# sourceMappingURL=chunk-NX7RRNM7.js.map