window.__ModuleLoader__.load({
  id: "@bimcc/fyra-plugin-weekly-report",
  factory(require) {
    const React = require('react');
    const exports = {};
    const module = { exports };
    (function(require, module, exports) {
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// plugins/engineering-weekly-report/src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  API_BASE: () => API_BASE,
  LOCALE_NS: () => LOCALE_NS,
  PANEL_ID: () => PANEL_ID,
  PLUGIN_NAME: () => PLUGIN_NAME,
  STORAGE_KEY: () => STORAGE_KEY,
  WeeklyReportSidebarIcon: () => WeeklyReportSidebarIcon,
  WeeklyReportWorkspace: () => WeeklyReportWorkspace,
  createClientPlugin: () => createClientPlugin,
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_react5 = __toESM(require("react"), 1);

// packages/deck-core/src/schema.ts
var DECK_SCHEMA_VERSION = "fyra.deck.v1";
var HEALTH_STATUSES = ["healthy", "attention", "critical"];
var PROVENANCE_MODES = [
  "synced-workbench",
  "workspace-local",
  "template-draft"
];
var DECK_THEMES = [
  "executive-slate",
  "blueprint-blue",
  "warm-paper"
];
var SLIDE_KINDS = [
  "cover",
  "kpi-grid",
  "progress-timeline",
  "risk-matrix",
  "next-week-plan",
  "summary-split"
];
var SLIDE_KIND_META = {
  cover: {
    label: "\u5C01\u9762\u9875",
    shortLabel: "\u5C01\u9762",
    description: "\u6C47\u62A5\u5468\u671F\u3001\u5065\u5EB7\u5B9A\u8C03\u3001\u6838\u5FC3\u8981\u70B9\u4E0E\u6570\u636E\u6765\u6E90\u8BF4\u660E"
  },
  "kpi-grid": {
    label: "\u5065\u5EB7\u5EA6\u4E0E KPI \u6982\u89C8",
    shortLabel: "KPI",
    description: "\u73AF\u5F62\u5065\u5EB7\u8BC4\u5206\u4EEA\u8868\u4E0E 4 \u9879\u6838\u5FC3\u6307\u6807\u8D8B\u52BF\u5361"
  },
  "progress-timeline": {
    label: "\u8FDB\u5EA6\u91CC\u7A0B\u7891\u7518\u7279",
    shortLabel: "\u8FDB\u5EA6",
    description: "\u8BA1\u5212 vs \u5B9E\u9645\u53CC\u8F68\u8FDB\u5EA6\u6761\u3001\u504F\u5DEE\u72B6\u6001\u4E0E\u5DF2\u5B8C\u6210\u91CC\u7A0B\u7891"
  },
  "risk-matrix": {
    label: "\u98CE\u9669\u5206\u7EA7\u77E9\u9635",
    shortLabel: "\u98CE\u9669",
    description: "P0/P1/P2 \u73AF\u5F62\u5206\u5E03\u56FE\u4E0E\u5206\u4E13\u4E1A\u98CE\u9669\u5904\u7F6E\u6E05\u5355"
  },
  "next-week-plan": {
    label: "\u4E0B\u5468\u8BA1\u5212\u4E0E\u534F\u8C03",
    shortLabel: "\u8BA1\u5212",
    description: "\u91CD\u70B9\u63A8\u8FDB\u4E8B\u9879\u6E05\u5355\u4E0E\u9700\u4E0A\u7EA7\u51B3\u7B56/\u8DE8\u90E8\u95E8\u534F\u8C03\u4E8B\u9879"
  },
  "summary-split": {
    label: "\u603B\u7ED3\u4E0E AI \u6D1E\u5BDF",
    shortLabel: "\u603B\u7ED3",
    description: "\u53CC\u680F\u6210\u679C\u590D\u76D8\u3001AI \u54E8\u5175\u6D1E\u5BDF\u4E0E\u884C\u52A8\u5021\u8BAE\u6A2A\u5E45"
  }
};
var DECK_THEME_META = {
  "executive-slate": {
    label: "\u6DF1\u5CA9",
    description: "\u6C89\u7A33\u6DF1\u5CA9\u7070\u9ED1\u5E95\u8272\uFF0C\u9002\u5408\u9AD8\u7BA1\u4F1A\u8BAE\u5BA4\u6295\u5F71",
    mode: "dark"
  },
  "blueprint-blue": {
    label: "\u84DD\u56FE",
    description: "\u5DE5\u7A0B\u84DD\u56FE\u6DF1\u6D77\u84DD\u5E95\u8272\uFF0C\u5951\u5408\u5EFA\u7B51\u4E0E BIM \u4E13\u4E1A\u6C47\u62A5",
    mode: "dark"
  },
  "warm-paper": {
    label: "\u7EB8\u767D",
    description: "\u6E29\u6DA6\u8C61\u7259\u767D\u7EB8\u5F20\u5E95\u8272\uFF0C\u9002\u5408\u6253\u5370 PDF \u4E0E\u660E\u4EAE\u4F1A\u8BAE\u5BA4",
    mode: "light"
  }
};
var HEALTH_STATUS_META = {
  healthy: { label: "\u603B\u4F53\u53EF\u63A7 \xB7 \u8FD0\u884C\u5065\u5EB7", shortLabel: "\u5065\u5EB7" },
  attention: { label: "\u5C40\u90E8\u9884\u8B66 \xB7 \u9700\u91CD\u70B9\u5173\u6CE8", shortLabel: "\u5173\u6CE8" },
  critical: { label: "\u5B58\u5728\u963B\u65AD \xB7 \u9700\u7ACB\u5373\u4ECB\u5165", shortLabel: "\u544A\u8B66" }
};
var PROVENANCE_MODE_META = {
  "synced-workbench": { label: "\u5DF2\u540C\u6B65 FyraBase \u5DE5\u4F5C\u53F0", shortLabel: "\u5DF2\u540C\u6B65\u5DE5\u4F5C\u53F0" },
  "workspace-local": { label: "\u672C\u5730\u5DE5\u4F5C\u533A\u6570\u636E", shortLabel: "\u672C\u5730\u6570\u636E" },
  "template-draft": { label: "\u53EF\u7F16\u8F91\u6A21\u677F\u8349\u7A3F", shortLabel: "\u6A21\u677F\u8349\u7A3F" }
};
var KPI_TRENDS = /* @__PURE__ */ new Set(["up", "down", "flat"]);
var KPI_TONES = /* @__PURE__ */ new Set(["primary", "success", "warning", "danger"]);
var MILESTONE_STATUSES = /* @__PURE__ */ new Set(["done", "on-track", "at-risk", "delayed"]);
var RISK_SEVERITIES = /* @__PURE__ */ new Set(["P0", "P1", "P2"]);
var RISK_STATUSES = /* @__PURE__ */ new Set(["open", "mitigating", "closed"]);
var PLAN_PRIORITIES = /* @__PURE__ */ new Set(["high", "medium", "low"]);
var ESCALATION_URGENCIES = /* @__PURE__ */ new Set(["urgent", "normal"]);
var FORBIDDEN_KEYS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
var idSequence = 0;
function nextId(prefix) {
  idSequence += 1;
  return `${prefix}-${Date.now().toString(36)}-${idSequence.toString(36)}`;
}
function isPlainRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function hasForbiddenKeys(value, activeStack = /* @__PURE__ */ new Set()) {
  if (typeof value !== "object" || value === null) return null;
  if (activeStack.has(value)) return "cyclic";
  activeStack.add(value);
  try {
    if (Array.isArray(value)) {
      for (let i = 0; i < value.length; i += 1) {
        const hit = hasForbiddenKeys(value[i], activeStack);
        if (hit !== null) return `[${i}].${hit}`;
      }
      return null;
    }
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_KEYS.has(key)) return key;
      const hit = hasForbiddenKeys(value[key], activeStack);
      if (hit !== null) return `${key}.${hit}`;
    }
    return null;
  } finally {
    activeStack.delete(value);
  }
}
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function isString(value) {
  return typeof value === "string";
}
function isPercentage(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 100;
}
function clampPercent(value, fallback) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(100, Math.round(value)));
}
function readString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}
function readNonEmptyString(value, fallback) {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}
function readStringArray(value, fallback = []) {
  if (!Array.isArray(value)) return [...fallback];
  return value.filter((item) => typeof item === "string");
}
function deriveHealthStatus(score) {
  if (score >= 80) return "healthy";
  if (score >= 60) return "attention";
  return "critical";
}
function createEmptySlide(type, overrides) {
  let base;
  switch (type) {
    case "cover":
      base = {
        id: nextId("slide-cover"),
        type: "cover",
        title: "\u5DE5\u7A0B\u9879\u76EE\u5468\u5EA6\u6267\u884C\u7B80\u62A5",
        subtitle: "\u805A\u7126\u5173\u952E\u8282\u70B9\u8FDB\u5EA6\u3001\u73B0\u573A\u8D28\u91CF\u5B89\u5168\u4E0E\u4E0B\u5468\u91CD\u70B9\u534F\u540C\u4E8B\u9879",
        notes: "\u5F00\u573A 30 \u79D2\u76F4\u63A5\u7ED9\u51FA\u672C\u5468\u603B\u4F53\u5065\u5EB7\u5EA6\u7ED3\u8BBA\uFF0C\u518D\u5C55\u5F00\u5173\u952E\u91CC\u7A0B\u7891\u4E0E\u9700\u534F\u8C03\u4E8B\u9879\u3002",
        periodBadge: "\u793A\u4F8B\u5468\u671F \xB7 \u53EF\u76F4\u63A5\u7F16\u8F91",
        department: "\u9879\u76EE\u7BA1\u7406\u90E8\uFF08\u53EF\u7F16\u8F91\uFF09",
        presenter: "\u9879\u76EE\u8D1F\u8D23\u4EBA",
        verdictLabel: HEALTH_STATUS_META.healthy.label,
        verdictLevel: "healthy",
        highlights: [
          "\u5173\u952E\u8282\u70B9\u4E0E\u91CC\u7A0B\u7891\u63A8\u8FDB\u60C5\u51B5\u6982\u89C8\uFF08\u70B9\u51FB\u201C\u7F16\u8F91\u201D\u66FF\u6362\u4E3A\u672C\u5468\u771F\u5B9E\u8FDB\u5C55\uFF09",
          "\u73B0\u573A\u5B89\u5168\u4E0E\u8D28\u91CF\u5DE1\u68C0\u95ED\u73AF\u7387\u8FFD\u8E2A",
          "\u9700\u8DE8\u4E13\u4E1A\u6216\u7532\u65B9\u534F\u8C03\u4E8B\u9879\u5DF2\u6309\u4F18\u5148\u7EA7\u5F52\u6863"
        ],
        dataSourceNote: "\u53EF\u7F16\u8F91\u6A21\u677F\u8349\u7A3F \xB7 \u8BF7\u5728\u7F16\u8F91\u5668\u4E2D\u6838\u5BF9\u5E76\u66FF\u6362\u771F\u5B9E\u6570\u636E"
      };
      break;
    case "kpi-grid":
      base = {
        id: nextId("slide-kpi"),
        type: "kpi-grid",
        title: "\u6838\u5FC3\u6307\u6807\u4E0E\u9879\u76EE\u5065\u5EB7\u5EA6",
        subtitle: "\u7EFC\u5408\u6267\u884C\u5065\u5EB7\u5EA6\u4E0E\u5173\u952E\u91CF\u5316\u6307\u6807\u5FEB\u7167",
        notes: "\u4F18\u5148\u8BF4\u660E\u504F\u79BB\u76EE\u6807\u7684\u6307\u6807\u53CA\u539F\u56E0\uFF0C\u907F\u514D\u9010\u5B57\u5FF5\u6570\u5B57\u3002",
        score: 82,
        scoreLabel: "\u9879\u76EE\u7EFC\u5408\u5065\u5EB7\u5EA6",
        summary: "\u5F53\u524D\u4E3A\u53EF\u7F16\u8F91\u57FA\u51C6\u6307\u6807\uFF0C\u5EFA\u8BAE\u540C\u6B65\u5DE5\u4F5C\u53F0\u6216\u5728\u53F3\u4FA7\u9762\u677F\u66F4\u65B0\u672C\u5468\u771F\u5B9E\u5B8C\u6210\u6570\u636E\u3002",
        metrics: [
          {
            id: nextId("kpi"),
            label: "\u5173\u952E\u4EFB\u52A1\u95ED\u73AF\u7387",
            value: "84",
            unit: "%",
            target: "\u76EE\u6807 \u2265 85%",
            delta: "\u57FA\u51C6\u6A21\u677F",
            trend: "up",
            tone: "primary"
          },
          {
            id: nextId("kpi"),
            label: "\u8D28\u91CF\u9A8C\u6536\u4E00\u6B21\u901A\u8FC7",
            value: "96",
            unit: "%",
            target: "\u76EE\u6807 \u2265 95%",
            delta: "\u57FA\u51C6\u6A21\u677F",
            trend: "flat",
            tone: "success"
          },
          {
            id: nextId("kpi"),
            label: "\u5F85\u95ED\u73AF\u9AD8\u4F18\u98CE\u9669",
            value: "2",
            unit: "\u9879",
            target: "\u76EE\u6807 0 \u9879 P0",
            delta: "\u9700\u6301\u7EED\u8DDF\u8E2A",
            trend: "flat",
            tone: "warning"
          },
          {
            id: nextId("kpi"),
            label: "\u672C\u5468\u6838\u5FC3\u4EA4\u4ED8\u7269",
            value: "5",
            unit: "\u4EFD",
            target: "\u8BA1\u5212 6 \u4EFD",
            delta: "\u7F16\u8F91\u66FF\u6362\u4E3A\u5B9E\u7EE9",
            trend: "up",
            tone: "primary"
          }
        ]
      };
      break;
    case "progress-timeline":
      base = {
        id: nextId("slide-progress"),
        type: "progress-timeline",
        title: "\u5173\u952E\u91CC\u7A0B\u7891\u4E0E\u8FDB\u5EA6\u5BF9\u6BD4",
        subtitle: "\u8BA1\u5212\u8FDB\u5EA6 vs \u5B9E\u9645\u8FDB\u5EA6\u53CC\u8F68\u8FFD\u8E2A",
        notes: "\u91CD\u70B9\u89E3\u91CA\u5B58\u5728\u8D1F\u504F\u5DEE\uFF08\u5B9E\u9645\u843D\u540E\u8BA1\u5212\uFF09\u7684\u8282\u70B9\u53CA\u5176\u8D76\u5DE5\u7EA0\u504F\u63AA\u65BD\u3002",
        overallPercent: 68,
        milestones: [
          {
            id: nextId("ms"),
            name: "\u4E3B\u4F53\u7ED3\u6784\u5173\u952E\u6BB5\u65BD\u5DE5\uFF08\u793A\u4F8B\u8282\u70B9\uFF09",
            owner: "\u5DE5\u7A0B\u90E8",
            plannedPercent: 80,
            actualPercent: 82,
            dueDate: "\u672C\u6708 25 \u65E5",
            status: "on-track",
            note: "\u6309\u8BA1\u5212\u7A33\u6B65\u63A8\u8FDB"
          },
          {
            id: nextId("ms"),
            name: "\u673A\u7535\u6DF1\u5316\u8BBE\u8BA1\u4E0E BIM \u78B0\u649E\u590D\u6838",
            owner: "BIM \u4E2D\u5FC3",
            plannedPercent: 75,
            actualPercent: 65,
            dueDate: "\u4E0B\u5468\u4E94",
            status: "at-risk",
            note: "\u5F85\u8BBE\u8BA1\u9662\u56DE\u590D 2 \u5904\u7BA1\u7EFC\u51C0\u9AD8\u786E\u8BA4"
          },
          {
            id: nextId("ms"),
            name: "\u5B89\u5168\u6587\u660E\u65BD\u5DE5\u6708\u5EA6\u4E13\u9879\u9A8C\u6536",
            owner: "\u5B89\u8D28\u90E8",
            plannedPercent: 100,
            actualPercent: 100,
            dueDate: "\u5DF2\u5B8C\u6210",
            status: "done",
            note: "\u9A8C\u6536\u4E00\u6B21\u6027\u901A\u8FC7"
          }
        ],
        completedHighlights: [
          "\u5DF2\u5B8C\u6210\u9636\u6BB5\u6027\u56FE\u7EB8\u4F1A\u5BA1\u5E76\u5F52\u6863\u81F3\u9879\u76EE\u534F\u540C\u76EE\u5F55",
          "\u4E3B\u8981\u52B3\u52A1\u73ED\u7EC4\u5B89\u5168\u6280\u672F\u4EA4\u5E95\u8986\u76D6\u7387\u6838\u67E5\u5B8C\u6210"
        ]
      };
      break;
    case "risk-matrix":
      base = {
        id: nextId("slide-risk"),
        type: "risk-matrix",
        title: "\u91CD\u70B9\u98CE\u9669\u5206\u7EA7\u4E0E\u5904\u7F6E\u8FDB\u5C55",
        subtitle: "\u6309 P0 / P1 / P2 \u4E25\u91CD\u7B49\u7EA7\u4E0E\u4E13\u4E1A\u9886\u57DF\u5206\u7C7B\u8DDF\u8E2A",
        notes: "\u805A\u7126 P0 \u4E0E P1 \u9879\u7684\u8D23\u4EFB\u4EBA\u3001\u622A\u6B62\u65F6\u95F4\u4E0E\u660E\u786E\u7F13\u89E3\u52A8\u4F5C\u3002",
        items: [
          {
            id: nextId("risk"),
            severity: "P1",
            domain: "\u8FDB\u5EA6",
            title: "\u673A\u7535\u7BA1\u7EFC\u6DF1\u5316\u56FE\u7EB8\u53D8\u66F4\u5BA1\u6279\u5468\u671F\u504F\u957F\uFF08\u793A\u4F8B\uFF09",
            impact: "\u53EF\u80FD\u5F71\u54CD\u6807\u51C6\u5C42\u673A\u7535\u9884\u57CB\u65BD\u5DE5\u8FDE\u7EED\u6027",
            mitigation: "\u5DF2\u53D1\u8D77\u8BBE\u8BA1\u2014\u65BD\u5DE5\u4E13\u9898\u4F8B\u4F1A\uFF0C\u9501\u5B9A\u4E0B\u5468\u4E8C\u524D\u5B8C\u6210\u7B7E\u8BA4",
            owner: "\u6280\u672F\u603B\u5DE5",
            dueDate: "\u4E0B\u5468\u4E8C",
            status: "mitigating"
          },
          {
            id: nextId("risk"),
            severity: "P2",
            domain: "\u8D28\u91CF",
            title: "\u90E8\u5206\u8FDB\u573A\u6750\u6599\u590D\u68C0\u62A5\u544A\u5F52\u6863\u6EDE\u540E\uFF08\u793A\u4F8B\uFF09",
            impact: "\u5F71\u54CD\u8D44\u6599\u540C\u6B65\u9A8C\u6536\u4E0E\u8BA1\u91CF\u8FDB\u5EA6",
            mitigation: "\u5EFA\u7ACB\u6750\u6599\u8FDB\u573A\u5F53\u65E5\u53F0\u8D26\u6838\u5BF9\u673A\u5236\u5E76\u540C\u6B65\u7F51\u76D8\u5F52\u6863",
            owner: "\u8D28\u68C0\u5DE5\u7A0B\u5E08",
            dueDate: "\u4E0B\u5468\u56DB",
            status: "open"
          }
        ]
      };
      break;
    case "next-week-plan":
      base = {
        id: nextId("slide-plan"),
        type: "next-week-plan",
        title: "\u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB\u4E0E\u534F\u8C03\u4E8B\u9879",
        subtitle: "\u660E\u786E\u4EA4\u4ED8\u7269\u3001\u8D23\u4EFB\u4EBA\u53CA\u9700\u9886\u5BFC\u62CD\u677F/\u8DE8\u90E8\u95E8\u534F\u540C\u4E8B\u9879",
        notes: "\u53F3\u4FA7\u201C\u9700\u51B3\u7B56/\u534F\u8C03\u4E8B\u9879\u201D\u5EFA\u8BAE\u5728\u4F1A\u4E0A\u9010\u9879\u786E\u8BA4\u7B54\u590D\u65F6\u95F4\u3002",
        priorities: [
          {
            id: nextId("prio"),
            priority: "high",
            title: "\u5B8C\u6210\u91CD\u70B9\u533A\u57DF\u7BA1\u7EFC\u78B0\u649E\u95ED\u73AF\u4E0E\u84DD\u56FE\u7B7E\u8BA4",
            owner: "BIM \u8D1F\u8D23\u4EBA",
            targetDate: "\u5468\u4E09",
            deliverable: "\u7B7E\u8BA4\u7248\u6DF1\u5316\u56FE\u7EB8\u4E0E\u78B0\u649E\u6E05\u96F6\u62A5\u544A"
          },
          {
            id: nextId("prio"),
            priority: "medium",
            title: "\u7EC4\u7EC7\u6708\u5EA6\u8FDB\u5EA6\u8BA1\u91CF\u4E0E\u4EA7\u503C\u6838\u5BF9",
            owner: "\u5546\u52A1\u9020\u4EF7\u90E8",
            targetDate: "\u5468\u4E94",
            deliverable: "\u6708\u5EA6\u4EA7\u503C\u6838\u5BF9\u8868"
          }
        ],
        escalations: [
          {
            id: nextId("esc"),
            title: "\u9700\u534F\u8C03\u8BBE\u8BA1\u9662\u786E\u8BA4\u6838\u5FC3\u533A\u51C0\u9AD8\u8C03\u6574\u65B9\u6848",
            needFrom: "\u8BBE\u8BA1\u603B\u5305 / \u4E1A\u4E3B\u5DE5\u7A0B\u90E8",
            urgency: "urgent",
            context: "\u786E\u8BA4\u540E\u65B9\u53EF\u91CA\u653E\u4E0B\u5468\u4E8C\u673A\u7535\u652F\u67B6\u6279\u91CF\u52A0\u5DE5\u4E0B\u5355\u3002"
          }
        ]
      };
      break;
    case "summary-split":
      base = {
        id: nextId("slide-summary"),
        type: "summary-split",
        title: "\u672C\u671F\u590D\u76D8\u4E0E\u534F\u540C\u5EFA\u8BAE",
        subtitle: "\u6838\u5FC3\u4EA4\u4ED8\u6C89\u6DC0\u4E0E\u4E0B\u4E00\u9636\u6BB5\u6CBB\u7406\u91CD\u70B9",
        notes: "\u6536\u5C3E\u91CD\u7533\u4E24\u4EF6\u6700\u5173\u952E\u7684\u4E8B\uFF1A\u5DF2\u4EA4\u4ED8\u4EF7\u503C\u4E0E\u4E0B\u5468\u7B2C\u4E00\u4F18\u5148\u7EA7\u3002",
        leftTitle: "\u672C\u671F\u6838\u5FC3\u4EA4\u4ED8\u4E0E\u4EAE\u70B9",
        leftPoints: [
          "\u9879\u76EE\u5468\u62A5\u4E0E\u5173\u952E\u6307\u6807\u5B9E\u73B0\u7ED3\u6784\u5316\u5728\u7EBF\u5F52\u6863\uFF0C\u968F\u65F6\u53EF\u4E00\u952E\u6295\u5F71\u4E0E\u5BFC\u51FA PDF",
          "\u5173\u952E\u8282\u70B9\u4E0E\u98CE\u9669\u53F0\u8D26\u8D23\u4EFB\u5230\u4EBA\uFF0C\u51CF\u5C11\u8DE8\u7FA4\u6C9F\u901A\u635F\u8017"
        ],
        rightTitle: "\u5F85\u4F18\u5316\u9879\u4E0E\u534F\u540C\u91CD\u70B9",
        rightPoints: [
          "\u7F29\u77ED\u8DE8\u4E13\u4E1A\u53D8\u66F4\u5BA1\u6279\u95ED\u73AF\u65F6\u957F\uFF0C\u63D0\u524D 48 \u5C0F\u65F6\u9884\u8B66\u5173\u952E\u8DEF\u5F84\u963B\u585E",
          "\u5B8C\u5584\u9879\u76EE\u5DE5\u4F5C\u53F0\u5F85\u529E\u4E0E\u9884\u8B66\u540C\u6B65\uFF0C\u5B9E\u73B0\u5468\u62A5\u6570\u636E\u81EA\u52A8\u66F4\u65B0"
        ],
        aiObservation: "\u5EFA\u8BAE\u70B9\u51FB\u9876\u90E8\u201C\u540C\u6B65\u5DE5\u4F5C\u53F0\u201D\u62C9\u53D6\u771F\u5B9E\u5F85\u529E\u4E0E\u544A\u8B66\u540E\uFF0C\u518D\u4F7F\u7528\u201C\u2726 AI \u6DA6\u8272\u201D\u751F\u6210\u9488\u5BF9\u6027\u7BA1\u7406\u5EFA\u8BAE\u3002",
        callout: "\u672C\u9875\u5185\u5BB9\u53EF\u76F4\u63A5\u5728\u7EBF\u7F16\u8F91\uFF0C\u6309 F \u952E\u5373\u53EF\u8FDB\u5165\u5168\u5C4F PPT \u653E\u6620\u6A21\u5F0F\u3002"
      };
      break;
  }
  return {
    ...base,
    ...overrides,
    type
  };
}
function validateDeck(input) {
  const errors = [];
  const addError = (path, message) => {
    errors.push({ path, message });
  };
  if (!isPlainRecord(input)) {
    return { valid: false, errors: [{ path: "$", message: "Deck document must be a plain object" }] };
  }
  const forbiddenHit = hasForbiddenKeys(input);
  if (forbiddenHit !== null) {
    return {
      valid: false,
      errors: [{ path: `$.${forbiddenHit}`, message: "Forbidden prototype-pollution key or cycle detected" }]
    };
  }
  if (input.schema !== DECK_SCHEMA_VERSION) {
    addError("$.schema", `must equal "${DECK_SCHEMA_VERSION}"`);
  }
  if (!isNonEmptyString(input.id)) addError("$.id", "must be a non-empty string");
  if (!isNonEmptyString(input.pluginId)) addError("$.pluginId", "must be a non-empty string");
  if (!isNonEmptyString(input.title)) addError("$.title", "must be a non-empty string");
  if (!isString(input.subtitle)) addError("$.subtitle", "must be a string");
  if (!isNonEmptyString(input.period)) addError("$.period", "must be a non-empty string");
  if (!isNonEmptyString(input.workspaceName)) addError("$.workspaceName", "must be a non-empty string");
  if (!isNonEmptyString(input.author)) addError("$.author", "must be a non-empty string");
  if (!HEALTH_STATUSES.includes(input.healthStatus)) {
    addError("$.healthStatus", 'must be "healthy", "attention", or "critical"');
  }
  if (!isPercentage(input.healthScore)) {
    addError("$.healthScore", "must be a finite number between 0 and 100");
  }
  if (!DECK_THEMES.includes(input.theme)) {
    addError("$.theme", 'must be "executive-slate", "blueprint-blue", or "warm-paper"');
  }
  if (!isNonEmptyString(input.updatedAt)) {
    addError("$.updatedAt", "must be a non-empty ISO timestamp string");
  }
  if (!isPlainRecord(input.provenance)) {
    addError("$.provenance", "must be an object");
  } else {
    if (!PROVENANCE_MODES.includes(input.provenance.mode)) {
      addError("$.provenance.mode", 'must be "synced-workbench", "workspace-local", or "template-draft"');
    }
    if (input.provenance.syncedAt !== void 0 && !isNonEmptyString(input.provenance.syncedAt)) {
      addError("$.provenance.syncedAt", "must be a non-empty string when provided");
    }
    if (!isNonEmptyString(input.provenance.note)) {
      addError("$.provenance.note", "must be a non-empty string");
    }
  }
  if (!Array.isArray(input.slides) || input.slides.length === 0) {
    addError("$.slides", "must be a non-empty array of slides");
  } else {
    const seenSlideIds = /* @__PURE__ */ new Set();
    for (let i = 0; i < input.slides.length; i += 1) {
      const slide = input.slides[i];
      const sp = `$.slides[${i}]`;
      if (!isPlainRecord(slide)) {
        addError(sp, "must be a plain object");
        continue;
      }
      if (!isNonEmptyString(slide.id)) {
        addError(`${sp}.id`, "must be a non-empty string");
      } else if (seenSlideIds.has(slide.id)) {
        addError(`${sp}.id`, `duplicate slide id "${slide.id}"`);
      } else {
        seenSlideIds.add(slide.id);
      }
      if (!isNonEmptyString(slide.title)) addError(`${sp}.title`, "must be a non-empty string");
      if (slide.subtitle !== void 0 && !isString(slide.subtitle)) {
        addError(`${sp}.subtitle`, "must be a string when provided");
      }
      if (slide.notes !== void 0 && !isString(slide.notes)) {
        addError(`${sp}.notes`, "must be a string when provided");
      }
      switch (slide.type) {
        case "cover":
          if (!isNonEmptyString(slide.periodBadge)) addError(`${sp}.periodBadge`, "must be a non-empty string");
          if (!isString(slide.department)) addError(`${sp}.department`, "must be a string");
          if (!isString(slide.presenter)) addError(`${sp}.presenter`, "must be a string");
          if (!isNonEmptyString(slide.verdictLabel)) addError(`${sp}.verdictLabel`, "must be a non-empty string");
          if (!HEALTH_STATUSES.includes(slide.verdictLevel)) {
            addError(`${sp}.verdictLevel`, 'must be "healthy", "attention", or "critical"');
          }
          if (!Array.isArray(slide.highlights) || slide.highlights.some((h) => !isString(h))) {
            addError(`${sp}.highlights`, "must be an array of strings");
          }
          if (!isString(slide.dataSourceNote)) addError(`${sp}.dataSourceNote`, "must be a string");
          break;
        case "kpi-grid":
          if (!isPercentage(slide.score)) addError(`${sp}.score`, "must be a finite number between 0 and 100");
          if (!isNonEmptyString(slide.scoreLabel)) addError(`${sp}.scoreLabel`, "must be a non-empty string");
          if (!isString(slide.summary)) addError(`${sp}.summary`, "must be a string");
          if (!Array.isArray(slide.metrics)) {
            addError(`${sp}.metrics`, "must be an array");
          } else {
            slide.metrics.forEach((metric, idx) => {
              const mp = `${sp}.metrics[${idx}]`;
              if (!isPlainRecord(metric)) {
                addError(mp, "must be an object");
                return;
              }
              if (!isNonEmptyString(metric.id)) addError(`${mp}.id`, "must be a non-empty string");
              if (!isNonEmptyString(metric.label)) addError(`${mp}.label`, "must be a non-empty string");
              if (!isNonEmptyString(metric.value)) addError(`${mp}.value`, "must be a non-empty string");
              if (metric.unit !== void 0 && !isString(metric.unit)) addError(`${mp}.unit`, "must be a string");
              if (metric.target !== void 0 && !isString(metric.target)) addError(`${mp}.target`, "must be a string");
              if (metric.delta !== void 0 && !isString(metric.delta)) addError(`${mp}.delta`, "must be a string");
              if (!KPI_TRENDS.has(String(metric.trend))) addError(`${mp}.trend`, 'must be "up", "down", or "flat"');
              if (!KPI_TONES.has(String(metric.tone))) {
                addError(`${mp}.tone`, 'must be "primary", "success", "warning", or "danger"');
              }
            });
          }
          break;
        case "progress-timeline":
          if (!isPercentage(slide.overallPercent)) {
            addError(`${sp}.overallPercent`, "must be a finite number between 0 and 100");
          }
          if (!Array.isArray(slide.milestones)) {
            addError(`${sp}.milestones`, "must be an array");
          } else {
            slide.milestones.forEach((ms, idx) => {
              const mp = `${sp}.milestones[${idx}]`;
              if (!isPlainRecord(ms)) {
                addError(mp, "must be an object");
                return;
              }
              if (!isNonEmptyString(ms.id)) addError(`${mp}.id`, "must be a non-empty string");
              if (!isNonEmptyString(ms.name)) addError(`${mp}.name`, "must be a non-empty string");
              if (!isString(ms.owner)) addError(`${mp}.owner`, "must be a string");
              if (!isPercentage(ms.plannedPercent)) addError(`${mp}.plannedPercent`, "must be 0-100");
              if (!isPercentage(ms.actualPercent)) addError(`${mp}.actualPercent`, "must be 0-100");
              if (!isString(ms.dueDate)) addError(`${mp}.dueDate`, "must be a string");
              if (!MILESTONE_STATUSES.has(String(ms.status))) {
                addError(`${mp}.status`, 'must be "done", "on-track", "at-risk", or "delayed"');
              }
              if (ms.note !== void 0 && !isString(ms.note)) addError(`${mp}.note`, "must be a string");
            });
          }
          if (!Array.isArray(slide.completedHighlights) || slide.completedHighlights.some((h) => !isString(h))) {
            addError(`${sp}.completedHighlights`, "must be an array of strings");
          }
          break;
        case "risk-matrix":
          if (!Array.isArray(slide.items)) {
            addError(`${sp}.items`, "must be an array");
          } else {
            slide.items.forEach((item, idx) => {
              const ip = `${sp}.items[${idx}]`;
              if (!isPlainRecord(item)) {
                addError(ip, "must be an object");
                return;
              }
              if (!isNonEmptyString(item.id)) addError(`${ip}.id`, "must be a non-empty string");
              if (!RISK_SEVERITIES.has(String(item.severity))) addError(`${ip}.severity`, 'must be "P0", "P1", or "P2"');
              if (!isNonEmptyString(item.domain)) addError(`${ip}.domain`, "must be a non-empty string");
              if (!isNonEmptyString(item.title)) addError(`${ip}.title`, "must be a non-empty string");
              if (!isString(item.impact)) addError(`${ip}.impact`, "must be a string");
              if (!isString(item.mitigation)) addError(`${ip}.mitigation`, "must be a string");
              if (!isString(item.owner)) addError(`${ip}.owner`, "must be a string");
              if (!isString(item.dueDate)) addError(`${ip}.dueDate`, "must be a string");
              if (!RISK_STATUSES.has(String(item.status))) {
                addError(`${ip}.status`, 'must be "open", "mitigating", or "closed"');
              }
            });
          }
          break;
        case "next-week-plan":
          if (!Array.isArray(slide.priorities)) {
            addError(`${sp}.priorities`, "must be an array");
          } else {
            slide.priorities.forEach((prio, idx) => {
              const pp = `${sp}.priorities[${idx}]`;
              if (!isPlainRecord(prio)) {
                addError(pp, "must be an object");
                return;
              }
              if (!isNonEmptyString(prio.id)) addError(`${pp}.id`, "must be a non-empty string");
              if (!PLAN_PRIORITIES.has(String(prio.priority))) {
                addError(`${pp}.priority`, 'must be "high", "medium", or "low"');
              }
              if (!isNonEmptyString(prio.title)) addError(`${pp}.title`, "must be a non-empty string");
              if (!isString(prio.owner)) addError(`${pp}.owner`, "must be a string");
              if (!isString(prio.targetDate)) addError(`${pp}.targetDate`, "must be a string");
              if (!isString(prio.deliverable)) addError(`${pp}.deliverable`, "must be a string");
            });
          }
          if (!Array.isArray(slide.escalations)) {
            addError(`${sp}.escalations`, "must be an array");
          } else {
            slide.escalations.forEach((esc, idx) => {
              const ep = `${sp}.escalations[${idx}]`;
              if (!isPlainRecord(esc)) {
                addError(ep, "must be an object");
                return;
              }
              if (!isNonEmptyString(esc.id)) addError(`${ep}.id`, "must be a non-empty string");
              if (!isNonEmptyString(esc.title)) addError(`${ep}.title`, "must be a non-empty string");
              if (!isString(esc.needFrom)) addError(`${ep}.needFrom`, "must be a string");
              if (!ESCALATION_URGENCIES.has(String(esc.urgency))) {
                addError(`${ep}.urgency`, 'must be "urgent" or "normal"');
              }
              if (!isString(esc.context)) addError(`${ep}.context`, "must be a string");
            });
          }
          break;
        case "summary-split":
          if (!isNonEmptyString(slide.leftTitle)) addError(`${sp}.leftTitle`, "must be a non-empty string");
          if (!Array.isArray(slide.leftPoints) || slide.leftPoints.some((p) => !isString(p))) {
            addError(`${sp}.leftPoints`, "must be an array of strings");
          }
          if (!isNonEmptyString(slide.rightTitle)) addError(`${sp}.rightTitle`, "must be a non-empty string");
          if (!Array.isArray(slide.rightPoints) || slide.rightPoints.some((p) => !isString(p))) {
            addError(`${sp}.rightPoints`, "must be an array of strings");
          }
          if (slide.aiObservation !== void 0 && !isString(slide.aiObservation)) {
            addError(`${sp}.aiObservation`, "must be a string when provided");
          }
          if (slide.callout !== void 0 && !isString(slide.callout)) {
            addError(`${sp}.callout`, "must be a string when provided");
          }
          break;
        default:
          addError(`${sp}.type`, `unsupported slide kind "${String(slide.type)}"`);
      }
    }
  }
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  return { valid: true, deck: input, errors: [] };
}
function normalizeSlide(raw, usedIds) {
  const src = isPlainRecord(raw) ? raw : {};
  const nestedData = isPlainRecord(src.data) ? src.data : {};
  const merged = { ...nestedData, ...src };
  const kind = SLIDE_KINDS.includes(merged.type) ? merged.type : "summary-split";
  const template = createEmptySlide(kind);
  let id = readNonEmptyString(merged.id, template.id);
  while (usedIds.has(id)) {
    id = nextId(`slide-${kind}`);
  }
  usedIds.add(id);
  const common = {
    id,
    title: readNonEmptyString(merged.title, template.title),
    subtitle: merged.subtitle !== void 0 ? readString(merged.subtitle) : template.subtitle,
    notes: merged.notes !== void 0 ? readString(merged.notes) : template.notes
  };
  switch (kind) {
    case "cover": {
      const t = template;
      const verdictLevel = HEALTH_STATUSES.includes(merged.verdictLevel) ? merged.verdictLevel : t.verdictLevel;
      return {
        ...common,
        type: "cover",
        periodBadge: readNonEmptyString(merged.periodBadge, t.periodBadge),
        department: readString(merged.department, t.department),
        presenter: readString(merged.presenter, t.presenter),
        verdictLabel: readNonEmptyString(merged.verdictLabel, HEALTH_STATUS_META[verdictLevel].label),
        verdictLevel,
        highlights: readStringArray(merged.highlights, t.highlights),
        dataSourceNote: readString(merged.dataSourceNote, t.dataSourceNote)
      };
    }
    case "kpi-grid": {
      const t = template;
      const rawMetrics = Array.isArray(merged.metrics) ? merged.metrics : t.metrics;
      const metrics = rawMetrics.map((m, idx) => {
        const rec = isPlainRecord(m) ? m : {};
        return {
          id: readNonEmptyString(rec.id, nextId(`kpi-${idx}`)),
          label: readNonEmptyString(rec.label, `\u6838\u5FC3\u6307\u6807 ${idx + 1}`),
          value: readNonEmptyString(rec.value, "0"),
          ...rec.unit !== void 0 ? { unit: readString(rec.unit) } : {},
          ...rec.target !== void 0 ? { target: readString(rec.target) } : {},
          ...rec.delta !== void 0 ? { delta: readString(rec.delta) } : {},
          trend: KPI_TRENDS.has(String(rec.trend)) ? rec.trend : "flat",
          tone: KPI_TONES.has(String(rec.tone)) ? rec.tone : "primary"
        };
      });
      return {
        ...common,
        type: "kpi-grid",
        score: clampPercent(merged.score, t.score),
        scoreLabel: readNonEmptyString(merged.scoreLabel, t.scoreLabel),
        summary: readString(merged.summary, t.summary),
        metrics
      };
    }
    case "progress-timeline": {
      const t = template;
      const rawMilestones = Array.isArray(merged.milestones) ? merged.milestones : t.milestones;
      const milestones = rawMilestones.map((ms, idx) => {
        const rec = isPlainRecord(ms) ? ms : {};
        return {
          id: readNonEmptyString(rec.id, nextId(`ms-${idx}`)),
          name: readNonEmptyString(rec.name, `\u5173\u952E\u91CC\u7A0B\u7891 ${idx + 1}`),
          owner: readString(rec.owner, "\u5F85\u6307\u6D3E"),
          plannedPercent: clampPercent(rec.plannedPercent, 0),
          actualPercent: clampPercent(rec.actualPercent, 0),
          dueDate: readString(rec.dueDate, "\u5F85\u5B9A"),
          status: MILESTONE_STATUSES.has(String(rec.status)) ? rec.status : "on-track",
          ...rec.note !== void 0 ? { note: readString(rec.note) } : {}
        };
      });
      return {
        ...common,
        type: "progress-timeline",
        overallPercent: clampPercent(merged.overallPercent, t.overallPercent),
        milestones,
        completedHighlights: readStringArray(merged.completedHighlights, t.completedHighlights)
      };
    }
    case "risk-matrix": {
      const t = template;
      const rawItems = Array.isArray(merged.items) ? merged.items : t.items;
      const items = rawItems.map((item, idx) => {
        const rec = isPlainRecord(item) ? item : {};
        return {
          id: readNonEmptyString(rec.id, nextId(`risk-${idx}`)),
          severity: RISK_SEVERITIES.has(String(rec.severity)) ? rec.severity : "P1",
          domain: readNonEmptyString(rec.domain, "\u534F\u540C"),
          title: readNonEmptyString(rec.title, `\u5F85\u8DDF\u8E2A\u98CE\u9669\u9879 ${idx + 1}`),
          impact: readString(rec.impact, ""),
          mitigation: readString(rec.mitigation, ""),
          owner: readString(rec.owner, "\u5F85\u6307\u6D3E"),
          dueDate: readString(rec.dueDate, "\u5F85\u5B9A"),
          status: RISK_STATUSES.has(String(rec.status)) ? rec.status : "open"
        };
      });
      return {
        ...common,
        type: "risk-matrix",
        items
      };
    }
    case "next-week-plan": {
      const t = template;
      const rawPriorities = Array.isArray(merged.priorities) ? merged.priorities : t.priorities;
      const priorities = rawPriorities.map((prio, idx) => {
        const rec = isPlainRecord(prio) ? prio : {};
        return {
          id: readNonEmptyString(rec.id, nextId(`prio-${idx}`)),
          priority: PLAN_PRIORITIES.has(String(rec.priority)) ? rec.priority : "medium",
          title: readNonEmptyString(rec.title, `\u91CD\u70B9\u4EFB\u52A1 ${idx + 1}`),
          owner: readString(rec.owner, "\u5F85\u6307\u6D3E"),
          targetDate: readString(rec.targetDate, "\u4E0B\u5468\u4E94"),
          deliverable: readString(rec.deliverable, "\u9636\u6BB5\u6210\u679C")
        };
      });
      const rawEscalations = Array.isArray(merged.escalations) ? merged.escalations : t.escalations;
      const escalations = rawEscalations.map((esc, idx) => {
        const rec = isPlainRecord(esc) ? esc : {};
        return {
          id: readNonEmptyString(rec.id, nextId(`esc-${idx}`)),
          title: readNonEmptyString(rec.title, `\u5F85\u534F\u8C03\u4E8B\u9879 ${idx + 1}`),
          needFrom: readString(rec.needFrom, "\u76F8\u5173\u534F\u540C\u65B9"),
          urgency: ESCALATION_URGENCIES.has(String(esc && esc.urgency)) ? rec.urgency : "normal",
          context: readString(rec.context, "")
        };
      });
      return {
        ...common,
        type: "next-week-plan",
        priorities,
        escalations
      };
    }
    case "summary-split": {
      const t = template;
      return {
        ...common,
        type: "summary-split",
        leftTitle: readNonEmptyString(merged.leftTitle, t.leftTitle),
        leftPoints: readStringArray(merged.leftPoints, t.leftPoints),
        rightTitle: readNonEmptyString(merged.rightTitle, t.rightTitle),
        rightPoints: readStringArray(merged.rightPoints, t.rightPoints),
        ...merged.aiObservation !== void 0 ? { aiObservation: readString(merged.aiObservation) } : t.aiObservation !== void 0 ? { aiObservation: t.aiObservation } : {},
        ...merged.callout !== void 0 ? { callout: readString(merged.callout) } : t.callout !== void 0 ? { callout: t.callout } : {}
      };
    }
  }
}
function normalizeDeck(input, fallback = {}) {
  const src = isPlainRecord(input) ? input : {};
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const healthScore = clampPercent(src.healthScore ?? fallback.healthScore, 80);
  const healthStatus = HEALTH_STATUSES.includes(src.healthStatus) ? src.healthStatus : fallback.healthStatus ?? deriveHealthStatus(healthScore);
  const theme = DECK_THEMES.includes(src.theme) ? src.theme : fallback.theme ?? "executive-slate";
  const rawProv = isPlainRecord(src.provenance) ? src.provenance : {};
  const provMode = PROVENANCE_MODES.includes(rawProv.mode) ? rawProv.mode : fallback.provenance?.mode ?? "template-draft";
  const provenance = {
    mode: provMode,
    ...isNonEmptyString(rawProv.syncedAt) ? { syncedAt: rawProv.syncedAt } : fallback.provenance?.syncedAt ? { syncedAt: fallback.provenance.syncedAt } : {},
    note: readNonEmptyString(
      rawProv.note,
      fallback.provenance?.note ?? "\u53EF\u7F16\u8F91\u6F14\u793A\u6587\u7A3F\u8349\u7A3F\uFF08\u8BF7\u786E\u8BA4\u6570\u636E\u6765\u6E90\u540E\u518D\u7528\u4E8E\u6B63\u5F0F\u6C47\u62A5\uFF09\u3002"
    )
  };
  const usedIds = /* @__PURE__ */ new Set();
  const rawSlides = Array.isArray(src.slides) && src.slides.length > 0 ? src.slides : fallback.slides;
  const slides = Array.isArray(rawSlides) && rawSlides.length > 0 ? rawSlides.map((slide) => normalizeSlide(slide, usedIds)) : [createEmptySlide("cover")];
  return {
    schema: DECK_SCHEMA_VERSION,
    id: readNonEmptyString(src.id, fallback.id ?? nextId("deck")),
    pluginId: readNonEmptyString(src.pluginId, fallback.pluginId ?? "@bimcc/plugin-weekly-report"),
    title: readNonEmptyString(src.title, fallback.title ?? "\u5DE5\u7A0B\u5468\u5EA6\u6267\u884C\u6C47\u62A5"),
    subtitle: readString(src.subtitle, fallback.subtitle ?? "\u9879\u76EE\u6267\u884C\u6001\u52BF\u3001\u98CE\u9669\u77E9\u9635\u4E0E\u4E0B\u5468\u8BA1\u5212"),
    period: readNonEmptyString(src.period, fallback.period ?? "\u672C\u5468"),
    workspaceName: readNonEmptyString(src.workspaceName, fallback.workspaceName ?? "\u9ED8\u8BA4\u5DE5\u7A0B\u5DE5\u4F5C\u7A7A\u95F4"),
    author: readNonEmptyString(src.author, fallback.author ?? "\u9879\u76EE\u8D1F\u8D23\u4EBA"),
    healthStatus,
    healthScore,
    provenance,
    theme,
    updatedAt: readNonEmptyString(src.updatedAt, fallback.updatedAt ?? nowIso),
    slides
  };
}

// packages/deck-core/src/builders.ts
function formatCurrentWeekPeriod(date = /* @__PURE__ */ new Date()) {
  const utc = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${utc.getUTCFullYear()} \u5E74\u7B2C ${String(weekNo).padStart(2, "0")} \u5468`;
}
function clampPct(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}
function isDoneStatus(status) {
  const s = (status ?? "").toLowerCase();
  return s === "done" || s === "completed" || s === "closed" || s === "resolved";
}
function isBlockedOrOverdue(status) {
  const s = (status ?? "").toLowerCase();
  return s === "blocked" || s === "overdue" || s === "delayed" || s === "at-risk";
}
function classifyNotificationSeverity(level) {
  const l = (level ?? "").toLowerCase();
  if (l === "p0" || l === "critical" || l === "error" || l === "urgent") return "P0";
  if (l === "p1" || l === "warning" || l === "warn" || l === "high") return "P1";
  if (l === "p2" || l === "medium" || l === "notice") return "P2";
  return null;
}
function classifyTodoPriority(priority) {
  const p = (priority ?? "").toLowerCase();
  if (p === "p0" || p === "high" || p === "urgent") return "high";
  if (p === "p2" || p === "low") return "low";
  return "medium";
}
function inferDomain(text, fallback) {
  if (fallback && fallback.trim().length > 0) return fallback.trim();
  if (/安全|隐患|防护|脚手架|消防|动火|高空/.test(text)) return "\u5B89\u5168";
  if (/质量|验收|检测|混凝土|钢筋|试块|整改|BIM|碰撞/.test(text)) return "\u8D28\u91CF";
  if (/进度|延期|滞后|节点|工期|里程碑|封顶|交付/.test(text)) return "\u8FDB\u5EA6";
  if (/造价|成本|计量|产值|签证|预算|结算|合同/.test(text)) return "\u9020\u4EF7";
  return "\u534F\u540C";
}
function hasRealWorkbenchData(input) {
  const todosCount = input.todos?.length ?? 0;
  const notifCount = input.notifications?.length ?? 0;
  const recentCount = input.recentItems?.length ?? 0;
  const appsCount = input.apps?.length ?? 0;
  const pm = input.projectMetrics;
  const hasMetrics = pm !== void 0 && (pm.overallProgressPercent !== void 0 || pm.plannedProgressPercent !== void 0 || pm.safetyIncidents !== void 0 || pm.qualityPassRate !== void 0 || pm.costVariancePercent !== void 0 || pm.activeMilestones !== void 0 || pm.completedMilestones !== void 0);
  return todosCount > 0 || notifCount > 0 || recentCount > 0 || appsCount > 0 || hasMetrics;
}
function resolveProvenance(input, synced) {
  if (!synced) {
    return {
      mode: "template-draft",
      note: "\u5F53\u524D\u4E3A\u53EF\u7F16\u8F91\u5DE5\u7A0B\u6A21\u677F\u8349\u7A3F\uFF08\u5C1A\u672A\u540C\u6B65\u5DE5\u4F5C\u53F0\u5B9E\u7EE9\uFF09\uFF1B\u70B9\u51FB\u201C\u540C\u6B65\u5DE5\u4F5C\u53F0\u201D\u6216\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u4E2D\u66FF\u6362\u4E3A\u9879\u76EE\u771F\u5B9E\u6570\u636E\u3002"
    };
  }
  const counts = [];
  if ((input.todos?.length ?? 0) > 0) counts.push(`${input.todos.length} \u9879\u5F85\u529E`);
  if ((input.notifications?.length ?? 0) > 0) counts.push(`${input.notifications.length} \u6761\u9884\u8B66/\u901A\u77E5`);
  if ((input.recentItems?.length ?? 0) > 0) counts.push(`${input.recentItems.length} \u6761\u8FD1\u671F\u52A8\u6001`);
  if ((input.apps?.length ?? 0) > 0) counts.push(`${input.apps.length} \u4E2A\u5DE5\u4F5C\u53F0\u5E94\u7528`);
  if (input.projectMetrics) counts.push("\u9879\u76EE\u5EA6\u91CF\u6307\u6807");
  if (input.syncedAt) {
    return {
      mode: "synced-workbench",
      syncedAt: input.syncedAt,
      note: `\u57FA\u4E8E\u5DE5\u4F5C\u53F0\u5B9E\u65F6\u6C47\u603B\uFF08${counts.join("\u3001")}\uFF09\uFF0C\u540C\u6B65\u65F6\u95F4 ${input.syncedAt}\uFF1B\u672A\u540C\u6B65\u7EF4\u5EA6\u53EF\u5728\u7F16\u8F91\u5668\u4E2D\u8865\u5145\u3002`
    };
  }
  return {
    mode: "workspace-local",
    note: `\u57FA\u4E8E\u672C\u5730\u5DE5\u4F5C\u533A\u6570\u636E\u751F\u6210\uFF08${counts.join("\u3001")}\uFF09\uFF1B\u672A\u63A5\u5165\u7EF4\u5EA6\u4FDD\u6301\u6807\u6CE8\uFF0C\u53EF\u968F\u65F6\u624B\u52A8\u5FAE\u8C03\u3002`
  };
}
function computeWorkbenchSignals(input) {
  const todos = [...input.todos ?? []];
  const notifications = [...input.notifications ?? []];
  const apps = [...input.apps ?? []];
  const pm = input.projectMetrics;
  const totalTodos = todos.length;
  const doneTodos = todos.filter((t) => isDoneStatus(t.status)).length;
  const openTodos = todos.filter((t) => !isDoneStatus(t.status));
  const blockedTodos = openTodos.filter((t) => isBlockedOrOverdue(t.status));
  const completionRate = totalTodos > 0 ? clampPct(doneTodos / totalTodos * 100) : 0;
  const riskItems = [];
  for (const notif of notifications) {
    const severity = classifyNotificationSeverity(notif.level);
    if (!severity) continue;
    riskItems.push({
      id: `risk-notif-${notif.id}`,
      severity,
      domain: inferDomain(`${notif.title} ${notif.body ?? ""}`, notif.domain),
      title: notif.title,
      impact: notif.body && notif.body.trim().length > 0 ? notif.body.trim() : "\u6765\u81EA\u5DE5\u4F5C\u53F0\u544A\u8B66\u901A\u77E5\uFF0C\u9700\u8D23\u4EFB\u4EBA\u6838\u5B9E\u5F71\u54CD\u8303\u56F4",
      mitigation: "\u8BF7\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u8865\u5145\u5177\u4F53\u6574\u6539\u63AA\u65BD\u4E0E\u6838\u9500\u51ED\u8BC1",
      owner: notif.owner?.trim() || "\u5F85\u6307\u6D3E\u8D23\u4EFB\u4EBA",
      dueDate: notif.dueDate?.trim() || "\u672C\u5468\u5185\u6838\u67E5",
      status: notif.read ? "mitigating" : "open"
    });
  }
  for (const todo of blockedTodos) {
    const prio = classifyTodoPriority(todo.priority);
    const severity = prio === "high" ? "P0" : prio === "medium" ? "P1" : "P2";
    riskItems.push({
      id: `risk-todo-${todo.id}`,
      severity,
      domain: inferDomain(todo.title, todo.domain ?? todo.category),
      title: `${todo.title}\uFF08${todo.status === "overdue" ? "\u5DF2\u903E\u671F" : "\u5B58\u5728\u963B\u585E"}\uFF09`,
      impact: "\u76F4\u63A5\u5F71\u54CD\u5173\u8054\u8282\u70B9\u6309\u671F\u95ED\u73AF",
      mitigation: todo.note?.trim() || "\u5DF2\u7EB3\u5165\u5468\u5EA6\u91CD\u70B9\u8DDF\u8E2A\u6E05\u5355\uFF0C\u5F85\u8D23\u4EFB\u4EBA\u786E\u8BA4\u7EA0\u504F\u65F6\u95F4",
      owner: todo.owner?.trim() || "\u5F85\u6307\u6D3E",
      dueDate: todo.dueDate?.trim() || "\u5C3D\u5FEB\u95ED\u73AF",
      status: "open"
    });
  }
  const severityOrder = { P0: 0, P1: 1, P2: 2 };
  riskItems.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
  const p0Count = riskItems.filter((r) => r.severity === "P0").length;
  const p1Count = riskItems.filter((r) => r.severity === "P1").length;
  const totalApps = apps.length;
  const activeApps = apps.filter((a) => {
    const st = (a.status ?? "active").toLowerCase();
    return st === "active" || st === "available" || st === "online";
  }).length;
  const degradedApps = apps.filter((a) => {
    const st = (a.status ?? "").toLowerCase();
    return st === "degraded" || st === "offline";
  });
  const overallProgress = pm?.overallProgressPercent !== void 0 ? clampPct(pm.overallProgressPercent) : totalTodos > 0 ? completionRate : 0;
  let score = 92;
  if (totalTodos > 0) {
    score = Math.round(55 + completionRate * 0.45);
  }
  if (pm?.overallProgressPercent !== void 0 && pm?.plannedProgressPercent !== void 0) {
    const variance = pm.overallProgressPercent - pm.plannedProgressPercent;
    if (variance < 0) score += Math.max(-20, Math.round(variance * 0.8));
  }
  if (pm?.safetyIncidents !== void 0 && pm.safetyIncidents > 0) {
    score -= pm.safetyIncidents * 15;
  }
  if (pm?.qualityPassRate !== void 0 && pm.qualityPassRate < 95) {
    score -= Math.round((95 - pm.qualityPassRate) * 1.2);
  }
  score -= p0Count * 14;
  score -= p1Count * 5;
  score -= degradedApps.length * 4;
  const healthScore = clampPct(score);
  return {
    totalTodos,
    doneTodos,
    openTodos,
    blockedTodos,
    completionRate,
    riskItems,
    p0Count,
    p1Count,
    activeApps,
    totalApps,
    degradedApps,
    overallProgress,
    healthScore
  };
}
function buildWeeklyReportFromWorkbench(input = {}) {
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const synced = hasRealWorkbenchData(input);
  const workspaceName = input.workspaceName?.trim() || "\u5DE5\u7A0B\u9879\u76EE\u534F\u540C\u5DE5\u4F5C\u7A7A\u95F4";
  const department = input.department?.trim() || workspaceName;
  const author = input.userName?.trim() || "\u9879\u76EE\u8D1F\u8D23\u4EBA";
  const period = input.period?.trim() || formatCurrentWeekPeriod();
  const theme = input.theme ?? "executive-slate";
  const pluginId = input.pluginId?.trim() || "@bimcc/plugin-weekly-report";
  const deckId = input.id?.trim() || `weekly-${Date.now().toString(36)}`;
  const provenance = resolveProvenance(input, synced);
  if (!synced) {
    return buildWeeklyTemplateDraft({
      id: deckId,
      pluginId,
      workspaceName,
      department,
      author,
      period,
      theme,
      provenance,
      updatedAt: nowIso,
      title: input.title,
      subtitle: input.subtitle
    });
  }
  const signals = computeWorkbenchSignals(input);
  const healthStatus = deriveHealthStatus(signals.healthScore);
  const verdictLabel = HEALTH_STATUS_META[healthStatus].label;
  const pm = input.projectMetrics;
  const recentItems = [...input.recentItems ?? []];
  const todos = [...input.todos ?? []];
  const apps = [...input.apps ?? []];
  const coverHighlights = [];
  if (signals.totalTodos > 0) {
    coverHighlights.push(
      `\u4EFB\u52A1\u6267\u884C\uFF1A\u5171\u8DDF\u8E2A ${signals.totalTodos} \u9879\u5DE5\u4F5C\u53F0\u5F85\u529E\uFF0C\u5DF2\u5B8C\u6210 ${signals.doneTodos} \u9879\uFF08\u95ED\u73AF\u7387 ${signals.completionRate}%\uFF09`
    );
  }
  if (pm?.overallProgressPercent !== void 0) {
    const planText = pm.plannedProgressPercent !== void 0 ? `\uFF08\u8BA1\u5212\u57FA\u51C6 ${clampPct(pm.plannedProgressPercent)}%\uFF09` : "";
    coverHighlights.push(`\u5DE5\u7A0B\u603B\u4F53\u8FDB\u5EA6\u8FBE\u5230 ${clampPct(pm.overallProgressPercent)}%${planText}`);
  }
  if (signals.riskItems.length > 0) {
    coverHighlights.push(
      `\u98CE\u9669\u6001\u52BF\uFF1A\u8BC6\u522B ${signals.riskItems.length} \u9879\u5F85\u95ED\u73AF\u98CE\u9669\uFF08\u542B P0 ${signals.p0Count} \u9879\u3001P1 ${signals.p1Count} \u9879\uFF09`
    );
  } else {
    coverHighlights.push("\u98CE\u9669\u6001\u52BF\uFF1A\u5DE5\u4F5C\u53F0\u5F53\u524D\u6682\u65E0\u672A\u95ED\u73AF\u7684\u9AD8\u7EA7\u9884\u8B66\u6216\u963B\u585E\u9879");
  }
  if (recentItems.length > 0) {
    coverHighlights.push(`\u672C\u671F\u52A8\u6001\uFF1A\u6C89\u6DC0 ${recentItems.length} \u6761\u5DE5\u4F5C\u53F0\u6210\u679C\u4E0E\u66F4\u65B0\u8BB0\u5F55`);
  } else if (signals.totalApps > 0) {
    coverHighlights.push(`\u534F\u540C\u751F\u6001\uFF1A${signals.activeApps} / ${signals.totalApps} \u4E2A\u63A5\u5165\u5E94\u7528\u8FD0\u884C\u6B63\u5E38`);
  }
  const coverSlide = {
    id: "slide-1-cover",
    type: "cover",
    title: input.title?.trim() || `${workspaceName} \xB7 \u5DE5\u7A0B\u5468\u5EA6\u6267\u884C\u6C47\u62A5`,
    subtitle: input.subtitle?.trim() || "\u57FA\u4E8E\u5DE5\u4F5C\u53F0\u771F\u5B9E\u5F85\u529E\u3001\u9884\u8B66\u6001\u52BF\u4E0E\u4EA4\u4ED8\u52A8\u6001\u81EA\u52A8\u6C47\u603B",
    notes: `\u5F00\u573A\u5148\u6C47\u62A5\u7EFC\u5408\u5065\u5EB7\u8BC4\u5206 ${signals.healthScore} \u5206\uFF08${verdictLabel}\uFF09\uFF0C\u518D\u9010\u9879\u8BF4\u660E\u5173\u952E\u8282\u70B9\u4E0E\u98CE\u9669\u5904\u7F6E\u3002`,
    periodBadge: period,
    department,
    presenter: author,
    verdictLabel,
    verdictLevel: healthStatus,
    highlights: coverHighlights.slice(0, 4),
    dataSourceNote: provenance.note
  };
  const metrics = [];
  if (signals.totalTodos > 0) {
    metrics.push({
      id: "kpi-todo-rate",
      label: "\u5F85\u529E\u4EFB\u52A1\u95ED\u73AF\u7387",
      value: String(signals.completionRate),
      unit: "%",
      target: `\u5DF2\u5B8C\u6210 ${signals.doneTodos} / ${signals.totalTodos} \u9879`,
      delta: signals.blockedTodos.length > 0 ? `${signals.blockedTodos.length} \u9879\u903E\u671F/\u963B\u585E` : "\u65E0\u903E\u671F\u963B\u585E",
      trend: signals.completionRate >= 75 ? "up" : signals.blockedTodos.length > 0 ? "down" : "flat",
      tone: signals.completionRate >= 80 ? "success" : signals.completionRate >= 60 ? "warning" : "danger"
    });
  } else if (pm?.overallProgressPercent !== void 0) {
    const deltaVal = pm.plannedProgressPercent !== void 0 ? clampPct(pm.overallProgressPercent) - clampPct(pm.plannedProgressPercent) : 0;
    metrics.push({
      id: "kpi-overall-progress",
      label: "\u9879\u76EE\u603B\u4F53\u5F62\u8C61\u8FDB\u5EA6",
      value: String(clampPct(pm.overallProgressPercent)),
      unit: "%",
      target: pm.plannedProgressPercent !== void 0 ? `\u8BA1\u5212 ${clampPct(pm.plannedProgressPercent)}%` : "\u5DF2\u63A5\u5165\u9879\u76EE\u8FDB\u5EA6\u6307\u6807",
      delta: deltaVal === 0 ? "\u7B26\u5408\u8BA1\u5212" : `${deltaVal > 0 ? "+" : ""}${deltaVal}% \u504F\u5DEE`,
      trend: deltaVal > 0 ? "up" : deltaVal < 0 ? "down" : "flat",
      tone: deltaVal >= 0 ? "success" : deltaVal >= -5 ? "warning" : "danger"
    });
  }
  metrics.push({
    id: "kpi-risk-count",
    label: "\u6D3B\u8DC3\u98CE\u9669\u4E0E\u9884\u8B66",
    value: String(signals.riskItems.length),
    unit: "\u9879",
    target: "\u76EE\u6807 0 \u9879 P0 \u963B\u65AD",
    delta: `P0 ${signals.p0Count} \xB7 P1 ${signals.p1Count}`,
    trend: signals.p0Count > 0 ? "down" : "flat",
    tone: signals.p0Count > 0 ? "danger" : signals.p1Count > 0 ? "warning" : "success"
  });
  if (pm?.qualityPassRate !== void 0) {
    metrics.push({
      id: "kpi-quality-pass",
      label: "\u8D28\u91CF\u9A8C\u6536\u4E00\u6B21\u901A\u8FC7\u7387",
      value: String(clampPct(pm.qualityPassRate)),
      unit: "%",
      target: "\u76EE\u6807 \u2265 95%",
      delta: pm.safetyIncidents !== void 0 ? `\u5B89\u5168\u4E8B\u6545 ${pm.safetyIncidents} \u8D77` : "\u6765\u81EA\u9879\u76EE\u5EA6\u91CF",
      trend: pm.qualityPassRate >= 95 ? "up" : "down",
      tone: pm.qualityPassRate >= 95 ? "success" : "warning"
    });
  } else {
    metrics.push({
      id: "kpi-recent-output",
      label: "\u672C\u671F\u5DE5\u4F5C\u53F0\u6210\u679C\u52A8\u6001",
      value: String(recentItems.length),
      unit: "\u6761",
      target: "\u542B\u6587\u6863/\u6A21\u578B/\u5BA1\u6279\u66F4\u65B0",
      delta: recentItems.length > 0 ? "\u5B9E\u65F6\u6C47\u603B" : "\u6682\u65E0\u540C\u6B65\u52A8\u6001",
      trend: recentItems.length > 0 ? "up" : "flat",
      tone: "primary"
    });
  }
  if (pm?.costVariancePercent !== void 0) {
    const cv = Number(pm.costVariancePercent.toFixed(1));
    metrics.push({
      id: "kpi-cost-var",
      label: "\u6210\u672C\u504F\u5DEE\u7387",
      value: `${cv > 0 ? "+" : ""}${cv}`,
      unit: "%",
      target: "\u63A7\u5236\u533A\u95F4 \xB13%",
      delta: Math.abs(cv) <= 3 ? "\u53D7\u63A7\u533A\u95F4" : "\u8D85\u9884\u7B97\u9884\u8B66",
      trend: cv <= 0 ? "up" : "down",
      tone: Math.abs(cv) <= 3 ? "success" : "warning"
    });
  } else {
    metrics.push({
      id: "kpi-apps-online",
      label: "\u534F\u540C\u5E94\u7528\u5728\u7EBF\u7387",
      value: signals.totalApps > 0 ? `${signals.activeApps}/${signals.totalApps}` : "\u672A\u540C\u6B65",
      unit: signals.totalApps > 0 ? "\u5728\u7EBF" : void 0,
      target: signals.degradedApps.length > 0 ? `${signals.degradedApps.length} \u4E2A\u5E94\u7528\u5F02\u5E38` : "\u4E1A\u52A1\u57DF\u8FD0\u884C\u72B6\u6001",
      delta: signals.totalApps > 0 ? signals.degradedApps.length === 0 ? "\u5168\u90E8\u53EF\u7528" : "\u9700\u8FD0\u7EF4\u6838\u67E5" : "\u53EF\u7F16\u8F91\u8865\u5145",
      trend: signals.degradedApps.length > 0 ? "down" : "flat",
      tone: signals.degradedApps.length > 0 ? "warning" : "primary"
    });
  }
  const kpiSlide = {
    id: "slide-2-kpi",
    type: "kpi-grid",
    title: "\u6838\u5FC3\u6307\u6807\u4E0E\u9879\u76EE\u5065\u5EB7\u5EA6",
    subtitle: `${period} \xB7 \u5DE5\u4F5C\u53F0\u5B9E\u7EE9\u6307\u6807\u5FEB\u7167`,
    notes: "\u5065\u5EB7\u5EA6\u5206\u503C\u6839\u636E\u5F85\u529E\u95ED\u73AF\u7387\u3001\u903E\u671F\u963B\u585E\u9879\u4E0E\u9AD8\u7EA7\u544A\u8B66\u81EA\u52A8\u6D4B\u7B97\uFF0C\u53EF\u5728\u7F16\u8F91\u9762\u677F\u6309\u5B9E\u9645\u5DE5\u7A0B\u6743\u91CD\u8C03\u6574\u3002",
    score: signals.healthScore,
    scoreLabel: "\u7EFC\u5408\u6267\u884C\u5065\u5EB7\u5EA6",
    summary: signals.p0Count > 0 ? `\u5F53\u524D\u5B58\u5728 ${signals.p0Count} \u9879 P0 \u7EA7\u963B\u65AD\u9884\u8B66\uFF0C\u5EFA\u8BAE\u5728\u6C47\u62A5\u4E2D\u4F18\u5148\u9501\u5B9A\u8D23\u4EFB\u4EBA\u4E0E\u95ED\u73AF\u65F6\u9650\u3002` : signals.totalTodos > 0 ? `\u672C\u671F\u5171\u8DDF\u8E2A ${signals.totalTodos} \u9879\u4EFB\u52A1\uFF0C\u95ED\u73AF\u7387 ${signals.completionRate}%\uFF0C\u6574\u4F53\u6267\u884C\u8282\u594F${healthStatus === "healthy" ? "\u5E73\u7A33\u53EF\u63A7" : "\u9700\u6301\u7EED\u76EF\u7D27"}\u3002` : "\u5DF2\u6C47\u603B\u5F53\u524D\u63A5\u5165\u5DE5\u4F5C\u53F0\u4FE1\u53F7\uFF1B\u5982\u9700\u5C55\u793A\u5B89\u5168\u3001\u8D28\u91CF\u3001\u9020\u4EF7\u4E13\u9879\u6307\u6807\uFF0C\u53EF\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u76F4\u63A5\u8865\u5145\u3002",
    metrics: metrics.slice(0, 4)
  };
  const milestones = todos.slice(0, 5).map((todo) => {
    const done = isDoneStatus(todo.status);
    const blocked = isBlockedOrOverdue(todo.status);
    const inProgress = (todo.status ?? "").toLowerCase() === "in_progress";
    const actualPercent = todo.actualPercent !== void 0 ? clampPct(todo.actualPercent) : done ? 100 : inProgress ? 60 : blocked ? 35 : 15;
    const plannedPercent = todo.plannedPercent !== void 0 ? clampPct(todo.plannedPercent) : done ? 100 : blocked ? 80 : 65;
    const status = done ? "done" : todo.status === "overdue" || todo.status === "delayed" ? "delayed" : blocked ? "at-risk" : "on-track";
    return {
      id: `ms-${todo.id}`,
      name: todo.title,
      owner: todo.owner?.trim() || "\u5F85\u6307\u6D3E",
      plannedPercent,
      actualPercent,
      dueDate: todo.dueDate?.trim() || (done ? "\u5DF2\u95ED\u73AF" : "\u672C\u5468\u5185"),
      status,
      ...todo.note ? { note: todo.note } : {}
    };
  });
  if (milestones.length === 0 && recentItems.length > 0) {
    recentItems.slice(0, 4).forEach((item) => {
      milestones.push({
        id: `ms-recent-${item.id}`,
        name: item.title,
        owner: item.owner?.trim() || item.appName || "\u9879\u76EE\u534F\u540C\u7EC4",
        plannedPercent: 100,
        actualPercent: 100,
        dueDate: item.updatedAt?.slice(0, 10) || "\u672C\u671F",
        status: "done",
        note: item.summary ?? item.kind ?? "\u8FD1\u671F\u6210\u679C\u66F4\u65B0"
      });
    });
  }
  const completedHighlights = [
    ...todos.filter((t) => isDoneStatus(t.status)).map((t) => `${t.title}${t.owner ? `\uFF08${t.owner}\uFF09` : ""}`),
    ...recentItems.map((r) => `${r.title}${r.appName ? ` \xB7 ${r.appName}` : ""}`)
  ].slice(0, 4);
  const progressSlide = {
    id: "slide-3-progress",
    type: "progress-timeline",
    title: "\u5173\u952E\u91CC\u7A0B\u7891\u4E0E\u8FDB\u5EA6\u5BF9\u6BD4",
    subtitle: "\u57FA\u4E8E\u5DE5\u4F5C\u53F0\u4EFB\u52A1\u4E0E\u8282\u70B9\u72B6\u6001\u751F\u6210\u7684\u8BA1\u5212 vs \u5B9E\u9645\u8FDB\u5EA6\u89C6\u56FE",
    notes: "\u8BA1\u5212\u767E\u5206\u6BD4\u5728\u672A\u63A5\u5165\u7518\u7279\u57FA\u7EBF\u65F6\u91C7\u7528\u72B6\u6001\u63A8\u7B97\u503C\uFF0C\u6B63\u5F0F\u6C47\u62A5\u524D\u5EFA\u8BAE\u4E0E\u603B\u63A7\u8BA1\u5212\u6838\u5BF9\u3002",
    overallPercent: signals.overallProgress,
    milestones,
    completedHighlights: completedHighlights.length > 0 ? completedHighlights : ["\u5F53\u524D\u5DE5\u4F5C\u53F0\u6682\u65E0\u5DF2\u6807\u8BB0\u5B8C\u6210\u7684\u4EFB\u52A1\u6761\u76EE\uFF0C\u53EF\u5728\u7F16\u8F91\u5668\u8865\u5145\u672C\u5468\u4EAE\u70B9\u3002"]
  };
  const riskSlide = {
    id: "slide-4-risk",
    type: "risk-matrix",
    title: "\u91CD\u70B9\u98CE\u9669\u5206\u7EA7\u4E0E\u5904\u7F6E\u8FDB\u5C55",
    subtitle: signals.riskItems.length > 0 ? `\u5171\u8BC6\u522B ${signals.riskItems.length} \u9879\u544A\u8B66\u4E0E\u963B\u585E\u98CE\u9669\uFF08P0 ${signals.p0Count} / P1 ${signals.p1Count}\uFF09` : "\u5F53\u524D\u5DE5\u4F5C\u53F0\u672A\u68C0\u51FA P0/P1/P2 \u544A\u8B66\u6216\u963B\u585E\u9879",
    notes: "\u4E25\u7981\u9057\u6F0F P0 \u7EA7\u98CE\u9669\uFF1B\u82E5\u73B0\u573A\u5B58\u5728\u7EBF\u4E0B\u672A\u5F55\u5165\u5DE5\u4F5C\u53F0\u7684\u9690\u60A3\uFF0C\u8BF7\u70B9\u51FB\u201C\u7F16\u8F91\u201D\u624B\u52A8\u65B0\u589E\u3002",
    items: signals.riskItems.slice(0, 6)
  };
  const priorities = signals.openTodos.slice(0, 5).map((todo) => ({
    id: `plan-${todo.id}`,
    priority: classifyTodoPriority(todo.priority),
    title: todo.title,
    owner: todo.owner?.trim() || "\u5F85\u6307\u6D3E",
    targetDate: todo.dueDate?.trim() || "\u4E0B\u5468\u4E94\u524D",
    deliverable: todo.deliverable?.trim() || `${inferDomain(todo.title, todo.domain)}\u4E13\u9898\u95ED\u73AF\u8BB0\u5F55`
  }));
  const escalations = signals.riskItems.filter((r) => r.severity === "P0" || r.severity === "P1").slice(0, 3).map((r) => ({
    id: `esc-${r.id}`,
    title: r.title,
    needFrom: `${r.domain}\u6761\u7EBF\u8D1F\u8D23\u4EBA / \u9879\u76EE\u7ECF\u7406`,
    urgency: r.severity === "P0" ? "urgent" : "normal",
    context: r.impact
  }));
  const nextWeekSlide = {
    id: "slide-5-next-week",
    type: "next-week-plan",
    title: "\u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB\u4E0E\u534F\u8C03\u4E8B\u9879",
    subtitle: "\u7531\u672A\u95ED\u73AF\u5F85\u529E\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\u751F\u6210\uFF0C\u53F3\u4FA7\u7A81\u51FA\u9700\u534F\u8C03\u51B3\u7B56\u4E8B\u9879",
    notes: "\u4F1A\u4E0A\u5EFA\u8BAE\u9010\u9879\u786E\u8BA4\u8D23\u4EFB\u4EBA\u3001\u4EA4\u4ED8\u7269\u4E0E\u9700\u8DE8\u90E8\u95E8\u914D\u5408\u7684\u622A\u6B62\u65F6\u95F4\u3002",
    priorities,
    escalations
  };
  const leftPoints = completedHighlights.length > 0 ? [...completedHighlights] : [`\u672C\u671F\u5171\u6C47\u603B ${signals.totalTodos} \u9879\u5DE5\u4F5C\u53F0\u4EFB\u52A1\u4E0E ${recentItems.length} \u6761\u534F\u540C\u8BB0\u5F55`];
  const rightPoints = [];
  if (signals.p0Count > 0) {
    rightPoints.push(`\u4F18\u5148\u89E3\u9664 ${signals.p0Count} \u9879 P0 \u7EA7\u963B\u65AD\u98CE\u9669\uFF0C\u660E\u786E\u6BCF\u65E5\u590D\u76D8\u673A\u5236`);
  }
  if (signals.openTodos.length > 0) {
    rightPoints.push(`\u63A8\u8FDB\u5269\u4F59 ${signals.openTodos.length} \u9879\u5728\u9014\u4EFB\u52A1\u6309\u671F\u95ED\u73AF\uFF0C\u9632\u6B62\u8DE8\u5468\u79EF\u538B`);
  }
  if (signals.degradedApps.length > 0) {
    rightPoints.push(`\u534F\u540C\u6392\u67E5\u5F02\u5E38\u5E94\u7528\uFF1A${signals.degradedApps.map((a) => a.name).join("\u3001")}`);
  } else if (apps.length > 0) {
    rightPoints.push(`\u4F9D\u6258 ${apps.slice(0, 4).map((a) => a.name).join("\u3001")} \u7B49\u5DE5\u4F5C\u53F0\u5E94\u7528\u4FDD\u6301\u6570\u636E\u540C\u6E90`);
  }
  if (rightPoints.length === 0) {
    rightPoints.push("\u4FDD\u6301\u5DE5\u4F5C\u53F0\u5468\u5EA6\u5F85\u529E\u4E0E\u6587\u6863\u6301\u7EED\u540C\u6B65\uFF0C\u63D0\u5347\u8DE8\u89D2\u8272\u534F\u4F5C\u900F\u660E\u5EA6");
  }
  const summarySlide = {
    id: "slide-6-summary",
    type: "summary-split",
    title: "\u672C\u671F\u590D\u76D8\u4E0E\u534F\u540C\u5EFA\u8BAE",
    subtitle: "\u6210\u679C\u6C89\u6DC0\u3001\u91CD\u70B9\u5173\u6CE8\u4E0E AI \u8F85\u52A9\u5EFA\u8BAE",
    notes: "\u7ED3\u675F\u524D\u70B9\u51FB\u201C\u2726 AI \u6DA6\u8272\u201D\u53EF\u8FDB\u4E00\u6B65\u63D0\u70BC\u9762\u5411\u7BA1\u7406\u5C42\u7684\u6267\u884C\u6458\u8981\u3002",
    leftTitle: "\u672C\u671F\u5DF2\u6C89\u6DC0\u6210\u679C",
    leftPoints,
    rightTitle: "\u4E0B\u9636\u6BB5\u6CBB\u7406\u4E0E\u534F\u540C\u91CD\u70B9",
    rightPoints,
    aiObservation: signals.p0Count > 0 ? `\u76D1\u6D4B\u5230 ${signals.p0Count} \u9879 P0 \u98CE\u9669\u4E14\u672A\u95ED\u73AF\u4EFB\u52A1 ${signals.openTodos.length} \u9879\uFF0C\u5EFA\u8BAE\u5468\u4F8B\u4F1A\u524D 10 \u5206\u949F\u805A\u7126\u963B\u65AD\u6E05\u9664\u4E0E\u8D44\u6E90\u8C03\u914D\u3002` : `\u5F53\u524D\u4EFB\u52A1\u95ED\u73AF\u7387 ${signals.completionRate}%\uFF0C\u9AD8\u5371\u963B\u65AD\u6E05\u96F6\uFF1B\u5EFA\u8BAE\u6301\u7EED\u4FDD\u6301\u5173\u952E\u8DEF\u5F84\u524D\u7F6E\u9884\u8B66\u673A\u5236\u3002`,
    callout: provenance.note
  };
  return {
    schema: DECK_SCHEMA_VERSION,
    id: deckId,
    pluginId,
    title: coverSlide.title,
    subtitle: coverSlide.subtitle ?? "",
    period,
    workspaceName,
    author,
    healthStatus,
    healthScore: signals.healthScore,
    provenance,
    theme,
    updatedAt: nowIso,
    slides: [coverSlide, kpiSlide, progressSlide, riskSlide, nextWeekSlide, summarySlide]
  };
}
function buildWeeklyTemplateDraft(params) {
  const healthScore = 82;
  const healthStatus = deriveHealthStatus(healthScore);
  const coverSlide = {
    id: "slide-1-cover",
    type: "cover",
    title: params.title?.trim() || `${params.workspaceName} \xB7 \u5DE5\u7A0B\u5468\u5EA6\u6267\u884C\u6C47\u62A5`,
    subtitle: params.subtitle?.trim() || "\u53EF\u7F16\u8F91\u5DE5\u7A0B\u5468\u62A5\u6A21\u677F\u8349\u7A3F \xB7 \u652F\u6301\u4E00\u952E\u540C\u6B65\u5DE5\u4F5C\u53F0\u6570\u636E\u4E0E\u5168\u5C4F\u653E\u6620",
    notes: "\u5F53\u524D\u4E3A\u6A21\u677F\u8349\u7A3F\uFF0C\u6B63\u5F0F\u6C47\u62A5\u524D\u8BF7\u70B9\u51FB\u201C\u540C\u6B65\u5DE5\u4F5C\u53F0\u201D\u6216\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u6838\u5BF9\u5E76\u66FF\u6362\u4E3A\u9879\u76EE\u5B9E\u7EE9\u3002",
    periodBadge: `${params.period} \xB7 \u6A21\u677F\u8349\u7A3F`,
    department: params.department,
    presenter: params.author,
    verdictLabel: `${HEALTH_STATUS_META[healthStatus].label}\uFF08\u6A21\u677F\u57FA\u51C6\uFF09`,
    verdictLevel: healthStatus,
    highlights: [
      "\u3010\u53EF\u7F16\u8F91\u3011\u4E3B\u4F53\u7ED3\u6784\u53CA\u5173\u952E\u8282\u70B9\u5F62\u8C61\u8FDB\u5EA6\u6309\u603B\u63A7\u8BA1\u5212\u7A33\u6B65\u63A8\u8FDB",
      "\u3010\u53EF\u7F16\u8F91\u3011\u5B89\u5168\u4E0E\u8D28\u91CF\u5DE1\u68C0\u95ED\u73AF\u7BA1\u7406\uFF0C\u91CD\u70B9\u5DE5\u5E8F\u4E00\u6B21\u9A8C\u6536\u901A\u8FC7",
      "\u3010\u53EF\u7F16\u8F91\u3011\u5DF2\u68B3\u7406\u4E0B\u5468\u91CD\u70B9\u4EA4\u4ED8\u6E05\u5355\u53CA\u9700\u4E1A\u4E3B/\u8BBE\u8BA1\u9662\u534F\u8C03\u4E8B\u9879"
    ],
    dataSourceNote: params.provenance.note
  };
  const kpiSlide = {
    id: "slide-2-kpi",
    type: "kpi-grid",
    title: "\u6838\u5FC3\u6307\u6807\u4E0E\u9879\u76EE\u5065\u5EB7\u5EA6\uFF08\u53EF\u7F16\u8F91\u6A21\u677F\uFF09",
    subtitle: "\u540C\u6B65\u5DE5\u4F5C\u53F0\u540E\u5C06\u81EA\u52A8\u66FF\u6362\u4E3A\u771F\u5B9E\u7EDF\u8BA1\u6570\u503C",
    notes: "\u63D0\u9192\uFF1A\u672C\u9875\u6570\u503C\u4E3A\u57FA\u51C6\u793A\u4F8B\uFF0C\u5207\u52FF\u76F4\u63A5\u4F5C\u4E3A\u771F\u5B9E\u751F\u4EA7\u9065\u6D4B\u5BF9\u5916\u6C47\u62A5\u3002",
    score: healthScore,
    scoreLabel: "\u6A21\u677F\u53C2\u8003\u5065\u5EB7\u5EA6",
    summary: "\u5C1A\u672A\u540C\u6B65\u5DE5\u4F5C\u53F0\u5B9E\u7EE9\u6570\u636E\u3002\u60A8\u53EF\u76F4\u63A5\u70B9\u51FB\u201C\u7F16\u8F91\u201D\u4FEE\u6539\u5404\u9879\u6307\u6807\uFF0C\u6216\u70B9\u51FB\u201C\u540C\u6B65\u5DE5\u4F5C\u53F0\u201D\u81EA\u52A8\u91C7\u96C6\u4EFB\u52A1\u4E0E\u9884\u8B66\u3002",
    metrics: [
      {
        id: "tpl-kpi-1",
        label: "\u5173\u952E\u4EFB\u52A1\u95ED\u73AF\u7387",
        value: "84",
        unit: "%",
        target: "\u76EE\u6807 \u2265 85%\uFF08\u6A21\u677F\uFF09",
        delta: "\u5F85\u540C\u6B65\u5B9E\u7EE9",
        trend: "up",
        tone: "primary"
      },
      {
        id: "tpl-kpi-2",
        label: "\u8D28\u91CF\u9A8C\u6536\u901A\u8FC7\u7387",
        value: "96",
        unit: "%",
        target: "\u76EE\u6807 \u2265 95%\uFF08\u6A21\u677F\uFF09",
        delta: "\u5F85\u540C\u6B65\u5B9E\u7EE9",
        trend: "flat",
        tone: "success"
      },
      {
        id: "tpl-kpi-3",
        label: "\u9AD8\u4F18\u98CE\u9669\u9884\u8B66",
        value: "2",
        unit: "\u9879",
        target: "\u76EE\u6807 0 \u9879 P0\uFF08\u6A21\u677F\uFF09",
        delta: "P1 \u5173\u6CE8\u4E2D",
        trend: "flat",
        tone: "warning"
      },
      {
        id: "tpl-kpi-4",
        label: "\u672C\u5468\u6210\u679C\u4EA4\u4ED8",
        value: "5",
        unit: "\u4EFD",
        target: "\u8BA1\u5212 6 \u4EFD\uFF08\u6A21\u677F\uFF09",
        delta: "\u53EF\u624B\u52A8\u7F16\u8F91",
        trend: "up",
        tone: "primary"
      }
    ]
  };
  const progressSlide = {
    id: "slide-3-progress",
    type: "progress-timeline",
    title: "\u5173\u952E\u91CC\u7A0B\u7891\u4E0E\u8FDB\u5EA6\u5BF9\u6BD4\uFF08\u53EF\u7F16\u8F91\u6A21\u677F\uFF09",
    subtitle: "\u8BA1\u5212\u57FA\u51C6 vs \u5B9E\u9645\u63A8\u8FDB\u53CC\u8F68\u53EF\u89C6\u5316",
    notes: "\u53CC\u51FB\u6216\u6253\u5F00\u53F3\u4FA7\u7F16\u8F91\u5668\u5373\u53EF\u4FEE\u6539\u91CC\u7A0B\u7891\u540D\u79F0\u3001\u8D23\u4EFB\u4EBA\u53CA\u8BA1\u5212/\u5B9E\u9645\u767E\u5206\u6BD4\u3002",
    overallPercent: 68,
    milestones: [
      {
        id: "tpl-ms-1",
        name: "\u6838\u5FC3\u533A\u4E3B\u4F53\u7ED3\u6784\u5173\u952E\u6BB5\u65BD\u5DE5\uFF08\u793A\u4F8B\uFF09",
        owner: "\u5DE5\u7A0B\u90E8",
        plannedPercent: 80,
        actualPercent: 82,
        dueDate: "\u672C\u6708\u672B",
        status: "on-track",
        note: "\u6A21\u677F\u793A\u4F8B\uFF1A\u9886\u5148\u57FA\u51C6 2%"
      },
      {
        id: "tpl-ms-2",
        name: "\u673A\u7535\u7BA1\u7EFC BIM \u6DF1\u5316\u4E0E\u78B0\u649E\u590D\u6838\uFF08\u793A\u4F8B\uFF09",
        owner: "BIM \u4E2D\u5FC3",
        plannedPercent: 75,
        actualPercent: 64,
        dueDate: "\u4E0B\u5468\u4E94",
        status: "at-risk",
        note: "\u6A21\u677F\u793A\u4F8B\uFF1A\u5F85\u8BBE\u8BA1\u9662\u786E\u8BA4\u5C40\u90E8\u51C0\u9AD8"
      },
      {
        id: "tpl-ms-3",
        name: "\u5B89\u5168\u6587\u660E\u6708\u5EA6\u4E13\u9879\u9A8C\u6536\uFF08\u793A\u4F8B\uFF09",
        owner: "\u5B89\u8D28\u90E8",
        plannedPercent: 100,
        actualPercent: 100,
        dueDate: "\u5DF2\u95ED\u73AF",
        status: "done",
        note: "\u6A21\u677F\u793A\u4F8B\uFF1A\u4E00\u6B21\u901A\u8FC7"
      },
      {
        id: "tpl-ms-4",
        name: "\u5E55\u5899\u9884\u57CB\u4EF6\u52A0\u5DE5\u4E0E\u9996\u6279\u8FDB\u573A\uFF08\u793A\u4F8B\uFF09",
        owner: "\u7269\u8D44\u91C7\u8D2D\u90E8",
        plannedPercent: 60,
        actualPercent: 48,
        dueDate: "\u4E0B\u5468\u4E09",
        status: "delayed",
        note: "\u6A21\u677F\u793A\u4F8B\uFF1A\u9700\u8DDF\u8FDB\u5382\u5BB6\u6392\u4EA7"
      }
    ],
    completedHighlights: [
      "\u3010\u793A\u4F8B\u3011\u5B8C\u6210\u5173\u952E\u697C\u5C42\u65BD\u5DE5\u56FE\u4F1A\u5BA1\u4E0E BIM \u6A21\u578B\u7248\u672C\u5F52\u6863",
      "\u3010\u793A\u4F8B\u3011\u4E3B\u8981\u4F5C\u4E1A\u73ED\u7EC4\u5B8C\u6210\u6708\u5EA6\u5B89\u5168\u4EA4\u5E95\u4E0E\u5B9E\u540D\u6838\u9A8C",
      "\u3010\u793A\u4F8B\u3011\u6708\u5EA6\u5DE5\u7A0B\u91CF\u8BA1\u91CF\u521D\u7A3F\u5DF2\u63D0\u4EA4\u5546\u52A1\u590D\u6838"
    ]
  };
  const riskSlide = {
    id: "slide-4-risk",
    type: "risk-matrix",
    title: "\u91CD\u70B9\u98CE\u9669\u5206\u7EA7\u4E0E\u5904\u7F6E\u8FDB\u5C55\uFF08\u53EF\u7F16\u8F91\u6A21\u677F\uFF09",
    subtitle: "P0 \u963B\u65AD / P1 \u91CD\u70B9\u5173\u6CE8 / P2 \u5E38\u89C4\u8DDF\u8E2A",
    notes: "\u6839\u636E\u9879\u76EE\u73B0\u573A\u5B9E\u9645\u60C5\u51B5\u589E\u5220\u98CE\u9669\u5361\u7247\uFF0C\u660E\u786E\u8D23\u4EFB\u4EBA\u4E0E\u95ED\u73AF\u65E5\u671F\u3002",
    items: [
      {
        id: "tpl-risk-1",
        severity: "P1",
        domain: "\u8FDB\u5EA6",
        title: "\u3010\u793A\u4F8B\u3011\u673A\u7535\u6DF1\u5316\u8BBE\u8BA1\u53D8\u66F4\u7B7E\u8BA4\u5468\u671F\u504F\u957F",
        impact: "\u5F71\u54CD\u6807\u51C6\u5C42\u9884\u57CB\u5DE5\u5E8F\u6309\u671F\u7A7F\u63D2\u65BD\u5DE5",
        mitigation: "\u5DF2\u7EA6\u671F\u8BBE\u8BA1\u9662\u5468\u4E8C\u4E13\u9898\u8FC7\u56FE\uFF0C\u540C\u6B65\u524D\u7F6E\u5907\u6599\u6E05\u5355",
        owner: "\u6280\u672F\u603B\u5DE5",
        dueDate: "\u4E0B\u5468\u4E8C",
        status: "mitigating"
      },
      {
        id: "tpl-risk-2",
        severity: "P1",
        domain: "\u5B89\u5168",
        title: "\u3010\u793A\u4F8B\u3011\u96E8\u5B63\u4E34\u8FB9\u9632\u62A4\u4E0E\u4E34\u65F6\u7528\u7535\u5DE1\u68C0\u9891\u6B21\u9700\u52A0\u5F3A",
        impact: "\u5F3A\u964D\u96E8\u5929\u6C14\u6613\u5F15\u53D1\u57FA\u5751\u79EF\u6C34\u4E0E\u914D\u7535\u7BB1\u9690\u60A3",
        mitigation: "\u6267\u884C\u96E8\u524D\u96E8\u540E\u53CC\u68C0\u673A\u5236\u5E76\u7559\u5B58\u5DE1\u68C0\u5F71\u50CF\u5F52\u6863",
        owner: "\u5B89\u5168\u603B\u76D1",
        dueDate: "\u6BCF\u65E5\u5DE1\u68C0",
        status: "mitigating"
      },
      {
        id: "tpl-risk-3",
        severity: "P2",
        domain: "\u9020\u4EF7",
        title: "\u3010\u793A\u4F8B\u3011\u73B0\u573A\u96F6\u661F\u7B7E\u8BC1\u4F50\u8BC1\u8D44\u6599\u63D0\u4EA4\u6EDE\u540E",
        impact: "\u62C9\u957F\u6708\u5EA6\u7ED3\u7B97\u5BA1\u6838\u5468\u671F",
        mitigation: "\u7EA6\u5B9A\u7B7E\u8BC1\u53D1\u751F\u540E 48 \u5C0F\u65F6\u5185\u4E0A\u4F20\u5DE5\u4F5C\u53F0\u5BA1\u6279",
        owner: "\u5546\u52A1\u7ECF\u7406",
        dueDate: "\u4E0B\u5468\u4E94",
        status: "open"
      }
    ]
  };
  const nextWeekSlide = {
    id: "slide-5-next-week",
    type: "next-week-plan",
    title: "\u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB\u4E0E\u534F\u8C03\u4E8B\u9879\uFF08\u53EF\u7F16\u8F91\u6A21\u677F\uFF09",
    subtitle: "\u884C\u52A8\u6E05\u5355\u4E0E\u9700\u51B3\u7B56\u4E8B\u9879\u6E05\u6670\u5206\u79BB\uFF0C\u63D0\u5347\u5468\u4F8B\u4F1A\u6548\u7387",
    notes: "\u53F3\u4FA7\u534F\u8C03\u4E8B\u9879\u5EFA\u8BAE\u5728\u4F1A\u8BAE\u6700\u540E 5 \u5206\u949F\u660E\u786E\u62CD\u677F\u4EBA\u4E0E\u65F6\u95F4\u8282\u70B9\u3002",
    priorities: [
      {
        id: "tpl-prio-1",
        priority: "high",
        title: "\u3010\u793A\u4F8B\u3011\u5B8C\u6210\u6838\u5FC3\u533A BIM \u7BA1\u7EFC\u78B0\u649E\u6E05\u96F6\u4E0E\u65BD\u5DE5\u84DD\u56FE\u7B7E\u8BA4",
        owner: "BIM \u8D1F\u8D23\u4EBA",
        targetDate: "\u4E0B\u5468\u4E09",
        deliverable: "\u7B7E\u8BA4\u7248\u6DF1\u5316\u56FE\u7EB8 + \u78B0\u649E\u6E05\u96F6\u62A5\u544A"
      },
      {
        id: "tpl-prio-2",
        priority: "high",
        title: "\u3010\u793A\u4F8B\u3011\u7763\u529E\u5E55\u5899\u9884\u57CB\u4EF6\u9996\u6279\u52A0\u5DE5\u4EF6\u5230\u573A\u9A8C\u6536",
        owner: "\u7269\u8D44\u91C7\u8D2D\u90E8",
        targetDate: "\u4E0B\u5468\u56DB",
        deliverable: "\u8FDB\u573A\u9A8C\u6536\u5355\u4E0E\u590D\u68C0\u62A5\u544A"
      },
      {
        id: "tpl-prio-3",
        priority: "medium",
        title: "\u3010\u793A\u4F8B\u3011\u5B8C\u6210\u6708\u5EA6\u4EA7\u503C\u6838\u5BF9\u4E0E\u5206\u5305\u8FDB\u5EA6\u6B3E\u521D\u5BA1",
        owner: "\u5546\u52A1\u9020\u4EF7\u90E8",
        targetDate: "\u4E0B\u5468\u4E94",
        deliverable: "\u6708\u5EA6\u4EA7\u503C\u5BF9\u8D26\u5355"
      }
    ],
    escalations: [
      {
        id: "tpl-esc-1",
        title: "\u3010\u793A\u4F8B\u3011\u9700\u4E1A\u4E3B\u4E0E\u8BBE\u8BA1\u9662\u786E\u8BA4\u6838\u5FC3\u533A\u51C0\u9AD8\u4F18\u5316\u65B9\u6848",
        needFrom: "\u4E1A\u4E3B\u5DE5\u7A0B\u90E8 / \u8BBE\u8BA1\u603B\u5305",
        urgency: "urgent",
        context: "\u65B9\u6848\u9501\u5B9A\u540E\u65B9\u53EF\u4E0B\u8FBE\u4E0B\u5468\u673A\u7535\u652F\u540A\u67B6\u6279\u91CF\u52A0\u5DE5\u6307\u4EE4\u3002"
      },
      {
        id: "tpl-esc-2",
        title: "\u3010\u793A\u4F8B\u3011\u534F\u8C03\u4E8C\u671F\u65BD\u5DE5\u4E34\u6C34\u4E34\u7535\u63A5\u9A73\u505C\u7535\u7A97\u53E3",
        needFrom: "\u56ED\u533A\u8FD0\u7EF4 / \u603B\u5305\u673A\u7535",
        urgency: "normal",
        context: "\u5EFA\u8BAE\u5B89\u6392\u5728\u5468\u672B\u4F4E\u5CF0\u65F6\u6BB5\u5B9E\u65BD\uFF0C\u51CF\u5C11\u73B0\u573A\u505C\u5DE5\u9762\u3002"
      }
    ]
  };
  const summarySlide = {
    id: "slide-6-summary",
    type: "summary-split",
    title: "\u672C\u671F\u590D\u76D8\u4E0E\u534F\u540C\u5EFA\u8BAE\uFF08\u53EF\u7F16\u8F91\u6A21\u677F\uFF09",
    subtitle: "\u4E00\u952E\u5BFC\u51FA\u72EC\u7ACB HTML / \u6253\u5370 PDF\uFF0C\u6216\u8054\u52A8 AI \u52A9\u7406\u7CBE\u70BC\u63AA\u8F9E",
    notes: "\u7ED3\u675F\u9875\u53EF\u653E\u7F6E\u4E0B\u5468\u6700\u5173\u952E\u7684\u4E00\u53E5\u884C\u52A8\u53F7\u53EC\u3002",
    leftTitle: "\u672C\u671F\u6838\u5FC3\u6210\u679C\u6C89\u6DC0\uFF08\u53EF\u7F16\u8F91\uFF09",
    leftPoints: [
      "\u7ED3\u6784\u5316\u5468\u62A5\u6A21\u677F\u5DF2\u5C31\u7EEA\uFF0C\u8986\u76D6\u5065\u5EB7\u5EA6\u3001\u8FDB\u5EA6\u7518\u7279\u3001\u98CE\u9669\u77E9\u9635\u4E0E\u4E0B\u5468\u8BA1\u5212",
      "\u6240\u6709\u56FE\u8868\u5747\u4E3A\u7EAF\u77E2\u91CF SVG\uFF0C\u5BFC\u51FA PDF \u4E0E\u4F1A\u8BAE\u5BA4\u5927\u5C4F\u6295\u5F71\u540C\u6837\u6E05\u6670\u9510\u5229"
    ],
    rightTitle: "\u4E0B\u4E00\u6B65\u4F7F\u7528\u5EFA\u8BAE",
    rightPoints: [
      "\u70B9\u51FB\u9876\u90E8\u201C\u540C\u6B65\u5DE5\u4F5C\u53F0\u201D\u62C9\u53D6\u771F\u5B9E\u5F85\u529E\u3001\u901A\u77E5\u4E0E\u9879\u76EE\u5EA6\u91CF\u6307\u6807",
      "\u70B9\u51FB\u201C\u2726 AI \u6DA6\u8272\u201D\u751F\u6210\u7ED3\u6784\u5316\u6539\u5199\u63D0\u793A\uFF0C\u5FEB\u901F\u63D0\u70BC\u7BA1\u7406\u5C42\u89C6\u89D2\u7ED3\u8BBA"
    ],
    aiObservation: "\u5F53\u524D\u6587\u7A3F\u6807\u8BB0\u4E3A\u201C\u53EF\u7F16\u8F91\u6A21\u677F\u8349\u7A3F\u201D\uFF08template-draft\uFF09\u3002\u63A5\u5165\u771F\u5B9E\u5DE5\u4F5C\u53F0\u6570\u636E\u540E\uFF0C\u7CFB\u7EDF\u5C06\u81EA\u52A8\u91CD\u7B97\u5065\u5EB7\u5EA6\u8BC4\u5206\u5E76\u6807\u6CE8\u51C6\u786E\u540C\u6B65\u65F6\u95F4\u3002",
    callout: "\u63D0\u793A\uFF1A\u6309 F \u952E\u8FDB\u5165\u5168\u5C4F\u653E\u6620\uFF0C\u2190 / \u2192 / \u7A7A\u683C\u7FFB\u9875\uFF0C\u70B9\u51FB\u201C\u5BFC\u51FA\u201D\u53EF\u751F\u6210\u96F6\u4F9D\u8D56\u79BB\u7EBF HTML \u6216\u76F4\u63A5\u6253\u5370 PDF\u3002"
  };
  return {
    schema: DECK_SCHEMA_VERSION,
    id: params.id,
    pluginId: params.pluginId,
    title: coverSlide.title,
    subtitle: coverSlide.subtitle ?? "",
    period: params.period,
    workspaceName: params.workspaceName,
    author: params.author,
    healthStatus,
    healthScore,
    provenance: params.provenance,
    theme: params.theme,
    updatedAt: params.updatedAt,
    slides: [coverSlide, kpiSlide, progressSlide, riskSlide, nextWeekSlide, summarySlide]
  };
}
var SECRET_SCRUB_PATTERNS = [
  /\bsk-(?:proj-|live-|test-|ant-)?[A-Za-z0-9_-]{6,}\b/g,
  /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{6,}\b/g,
  /\bgithub_pat_[A-Za-z0-9_]{8,}\b/g,
  /\b(?:glpat|gldt|glrt|gloas)-[A-Za-z0-9_-]{6,}\b/g,
  /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g,
  /\bBearer\s+\S+/gi,
  /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|private[_-]?token)\s*[:=]\s*[^\s,;'"`]{2,}/gi
];
function scrubSecrets(text) {
  let clean = text;
  for (const pattern of SECRET_SCRUB_PATTERNS) {
    clean = clean.replace(pattern, "[REDACTED]");
  }
  return clean;
}
var MAX_PROMPT_JSON_CHARS = 5200;
function buildAiPolishPrompt(deck, slideId) {
  const targetSlide = slideId ? deck.slides.find((s) => s.id === slideId) : void 0;
  const scopeLabel = targetSlide ? `\u5355\u9875\u6DA6\u8272\uFF08${targetSlide.id} \xB7 ${targetSlide.title}\uFF09` : `\u6574\u5957\u6C47\u62A5\u6DA6\u8272\uFF08\u5171 ${deck.slides.length} \u9875\uFF09`;
  const payload = targetSlide ? {
    deckMeta: {
      title: deck.title,
      period: deck.period,
      workspaceName: deck.workspaceName,
      healthStatus: deck.healthStatus,
      healthScore: deck.healthScore,
      provenanceMode: deck.provenance.mode
    },
    slide: targetSlide
  } : {
    schema: deck.schema,
    title: deck.title,
    subtitle: deck.subtitle,
    period: deck.period,
    workspaceName: deck.workspaceName,
    healthStatus: deck.healthStatus,
    healthScore: deck.healthScore,
    provenanceMode: deck.provenance.mode,
    slides: deck.slides
  };
  let serialized = scrubSecrets(JSON.stringify(payload, null, 2));
  if (serialized.length > MAX_PROMPT_JSON_CHARS) {
    serialized = `${serialized.slice(0, MAX_PROMPT_JSON_CHARS)}
... /* \u5DF2\u6309 Token \u9884\u7B97\u622A\u65AD */`;
  }
  return [
    "\u4F60\u662F\u4E00\u4F4D\u8D44\u6DF1\u5DE5\u7A0B\u5EFA\u8BBE\u9879\u76EE\u7BA1\u7406\u4E0E\u9AD8\u7BA1\u6F14\u793A\u987E\u95EE\uFF0C\u8BF7\u534F\u52A9\u6DA6\u8272\u8FD9\u4EFD `fyra.deck.v1` \u6C47\u62A5\u6587\u7A3F\u3002",
    "",
    `## \u6DA6\u8272\u8303\u56F4`,
    `- \u6A21\u5F0F\uFF1A${scopeLabel}`,
    `- \u6570\u636E\u6765\u6E90\u5C5E\u6027\uFF1A${deck.provenance.mode}\uFF08${scrubSecrets(deck.provenance.note)}\uFF09`,
    "",
    "## \u4E25\u683C\u7EA6\u675F",
    "1. **\u4E25\u7981\u7F16\u9020\u6570\u636E**\uFF1A\u4E0D\u5F97\u634F\u9020\u4E0D\u5B58\u5728\u7684\u767E\u5206\u6BD4\u3001\u91D1\u989D\u3001\u5DE5\u671F\u6216\u5B9E\u6D4B\u6307\u6807\uFF1B\u82E5\u539F\u7A3F\u4E3A `template-draft`\uFF0C\u4FDD\u6301\u201C\u53EF\u7F16\u8F91\u6A21\u677F\u201D\u6807\u6CE8\u3002",
    "2. **\u7ED3\u8BBA\u524D\u7F6E**\uFF1A\u9075\u5FAA\u91D1\u5B57\u5854\u539F\u7406\uFF0C\u6BCF\u9875\u6807\u9898\u4E0E\u526F\u6807\u9898\u76F4\u6307\u6838\u5FC3\u5224\u65AD\uFF0C\u53BB\u9664\u5197\u4F59\u53E3\u8BED\u3002",
    "3. **\u6613\u5BA3\u8BB2\u7ED3\u6784**\uFF1A\u5355\u6761\u8981\u70B9\u63A7\u5236\u5728 18\u201336 \u5B57\uFF0C\u98CE\u9669\u4E0E\u4E0B\u5468\u8BA1\u5212\u5FC5\u987B\u5305\u542B\u660E\u786E\u52A8\u4F5C\u4E0E\u8D23\u4EFB\u6307\u5411\u3002",
    "4. **\u4FDD\u6301\u7ED3\u6784\u5408\u89C4**\uFF1A\u8FD4\u56DE\u53EF\u76F4\u63A5\u5408\u5165 `fyra.deck.v1` \u7684 JSON \u5B57\u6BB5\u66F4\u65B0\uFF0C\u4E0D\u8981\u7834\u574F `id`\u3001`type` \u4E0E\u679A\u4E3E\u503C\u3002",
    "",
    "## \u5F85\u6DA6\u8272\u6587\u7A3F\uFF08JSON\uFF09",
    "```json",
    serialized,
    "```",
    "",
    "## \u8BF7\u6309\u4EE5\u4E0B\u683C\u5F0F\u8F93\u51FA",
    "1. **\u6DA6\u8272\u8981\u70B9\u6458\u8981**\uFF083 \u6761\u4EE5\u5185\u8BF4\u660E\u4E3B\u8981\u63D0\u5347\u70B9\uFF09",
    "2. **\u7ED3\u6784\u5316 JSON \u5EFA\u8BAE**\uFF08\u4E0E\u539F `fyra.deck.v1` \u5B57\u6BB5\u4E00\u81F4\uFF0C\u542B\u7CBE\u70BC\u540E\u7684 `notes` \u6F14\u8BB2\u8005\u5907\u6CE8\uFF09"
  ].join("\n");
}

// packages/deck-core/src/exporters.ts
var HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function escapeHtml(value) {
  const str = typeof value === "string" ? value : String(value ?? "");
  return str.replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
}
function escapeMdCell(value) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}
function clampPct2(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}
var THEME_PALETTES = {
  "executive-slate": {
    bg: "#0b1120",
    bg2: "#131d33",
    surface: "rgba(255, 255, 255, 0.045)",
    surfaceAlt: "rgba(255, 255, 255, 0.075)",
    border: "rgba(148, 163, 184, 0.2)",
    ink: "#f8fafc",
    muted: "#94a3b8",
    accent: "#3b82f6",
    accentSoft: "rgba(59, 130, 246, 0.16)",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
    gridLine: "rgba(148, 163, 184, 0.07)",
    pageBackdrop: "#050811"
  },
  "blueprint-blue": {
    bg: "#07182e",
    bg2: "#0d2647",
    surface: "rgba(56, 189, 248, 0.07)",
    surfaceAlt: "rgba(56, 189, 248, 0.12)",
    border: "rgba(56, 189, 248, 0.24)",
    ink: "#f0f9ff",
    muted: "#93c5fd",
    accent: "#38bdf8",
    accentSoft: "rgba(56, 189, 248, 0.18)",
    success: "#34d399",
    warning: "#fbbf24",
    danger: "#f87171",
    gridLine: "rgba(56, 189, 248, 0.09)",
    pageBackdrop: "#040d1a"
  },
  "warm-paper": {
    bg: "#faf8f4",
    bg2: "#f2ede4",
    surface: "#ffffff",
    surfaceAlt: "#f6f2ea",
    border: "rgba(24, 24, 27, 0.12)",
    ink: "#18181b",
    muted: "#52525b",
    accent: "#2563eb",
    accentSoft: "rgba(37, 99, 235, 0.1)",
    success: "#059669",
    warning: "#d97706",
    danger: "#dc2626",
    gridLine: "rgba(24, 24, 27, 0.05)",
    pageBackdrop: "#e7e2d9"
  }
};
function renderGaugeSvg(score, palette) {
  const safeScore = clampPct2(score);
  const r = 56;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - safeScore / 100);
  const stroke = safeScore >= 80 ? palette.success : safeScore >= 60 ? palette.warning : palette.danger;
  return `<svg viewBox="0 0 144 144" width="144" height="144" aria-label="\u5065\u5EB7\u5EA6 ${safeScore}">
    <circle cx="72" cy="72" r="${r}" fill="none" stroke="${palette.border}" stroke-width="11"/>
    <circle cx="72" cy="72" r="${r}" fill="none" stroke="${stroke}" stroke-width="11"
      stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
      transform="rotate(-90 72 72)"/>
    <text x="72" y="70" text-anchor="middle" fill="${palette.ink}" font-size="34" font-weight="700" font-family="ui-sans-serif, system-ui, sans-serif">${safeScore}</text>
    <text x="72" y="92" text-anchor="middle" fill="${palette.muted}" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif">/ 100 \u5206</text>
  </svg>`;
}
function renderRiskDonutSvg(items, palette) {
  const p0 = items.filter((i) => i.severity === "P0").length;
  const p1 = items.filter((i) => i.severity === "P1").length;
  const p2 = items.filter((i) => i.severity === "P2").length;
  const total = p0 + p1 + p2;
  const r = 52;
  const c = 2 * Math.PI * r;
  const segments = [
    { count: p0, color: palette.danger },
    { count: p1, color: palette.warning },
    { count: p2, color: palette.accent }
  ];
  let cumulative = 0;
  const arcs = total === 0 ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${palette.success}" stroke-width="14" opacity="0.7"/>` : segments.filter((s) => s.count > 0).map((s) => {
    const len = s.count / total * c;
    const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`;
    const rot = cumulative / total * 360 - 90;
    cumulative += s.count;
    return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${dash}" transform="rotate(${rot.toFixed(1)} 70 70)"/>`;
  }).join("");
  return `<svg viewBox="0 0 140 140" width="140" height="140" aria-label="\u98CE\u9669\u5206\u5E03\u5171 ${total} \u9879">
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="${palette.border}" stroke-width="14"/>
    ${arcs}
    <text x="70" y="68" text-anchor="middle" fill="${palette.ink}" font-size="30" font-weight="700" font-family="ui-sans-serif, system-ui, sans-serif">${total}</text>
    <text x="70" y="88" text-anchor="middle" fill="${palette.muted}" font-size="11" font-family="ui-sans-serif, system-ui, sans-serif">\u6D3B\u8DC3\u98CE\u9669</text>
  </svg>`;
}
function renderCoverSlideHtml(slide) {
  const highlights = slide.highlights.map((item) => `<div class="cover-hl"><span class="hl-bar"></span><span>${escapeHtml(item)}</span></div>`).join("");
  return `<div class="slide-body cover-layout">
    <div class="cover-top">
      <span class="pill accent">${escapeHtml(slide.periodBadge)}</span>
      <span class="pill verdict-${escapeHtml(slide.verdictLevel)}"><span class="dot"></span>${escapeHtml(slide.verdictLabel)}</span>
    </div>
    <div class="cover-hero">
      <h1>${escapeHtml(slide.title)}</h1>
      ${slide.subtitle ? `<p class="cover-sub">${escapeHtml(slide.subtitle)}</p>` : ""}
    </div>
    <div class="cover-meta">
      <div><span class="meta-k">\u6C47\u62A5\u5355\u5143</span><strong>${escapeHtml(slide.department || "\u9879\u76EE\u56E2\u961F")}</strong></div>
      <div><span class="meta-k">\u6C47\u62A5\u4EBA</span><strong>${escapeHtml(slide.presenter || "\u9879\u76EE\u8D1F\u8D23\u4EBA")}</strong></div>
    </div>
    <div class="cover-highlights">${highlights}</div>
    <div class="cover-foot">${escapeHtml(slide.dataSourceNote)}</div>
  </div>`;
}
function renderKpiGridHtml(slide, palette) {
  const cards = slide.metrics.map((m) => {
    const trendGlyph = m.trend === "up" ? "\u2191" : m.trend === "down" ? "\u2193" : "\u2192";
    return `<div class="kpi-card tone-${escapeHtml(m.tone)}">
        <div class="kpi-head">
          <span class="kpi-label">${escapeHtml(m.label)}</span>
          ${m.delta ? `<span class="kpi-delta">${trendGlyph} ${escapeHtml(m.delta)}</span>` : ""}
        </div>
        <div class="kpi-val">${escapeHtml(m.value)}${m.unit ? `<span class="kpi-unit">${escapeHtml(m.unit)}</span>` : ""}</div>
        ${m.target ? `<div class="kpi-target">${escapeHtml(m.target)}</div>` : ""}
      </div>`;
  }).join("");
  return `<div class="slide-body kpi-layout">
    <div class="kpi-hero-box">
      ${renderGaugeSvg(slide.score, palette)}
      <div class="kpi-score-label">${escapeHtml(slide.scoreLabel)}</div>
      <p class="kpi-summary">${escapeHtml(slide.summary)}</p>
    </div>
    <div class="kpi-grid">${cards}</div>
  </div>`;
}
function renderProgressHtml(slide) {
  const statusLabels = {
    done: "\u5DF2\u5B8C\u6210",
    "on-track": "\u6B63\u5E38\u63A8\u8FDB",
    "at-risk": "\u5B58\u5728\u98CE\u9669",
    delayed: "\u5DF2\u6EDE\u540E"
  };
  const rows = slide.milestones.map((ms) => {
    const planned = clampPct2(ms.plannedPercent);
    const actual = clampPct2(ms.actualPercent);
    const diff = actual - planned;
    const diffText = diff === 0 ? "\u6301\u5E73" : `${diff > 0 ? "+" : ""}${diff}%`;
    return `<div class="ms-row">
        <div class="ms-top">
          <span class="ms-name">${escapeHtml(ms.name)}</span>
          <span class="ms-meta">${escapeHtml(ms.owner)} \xB7 ${escapeHtml(ms.dueDate)} \xB7 <span class="chip ms-${escapeHtml(ms.status)}">${escapeHtml(statusLabels[ms.status] ?? ms.status)}</span></span>
        </div>
        <div class="ms-bars">
          <div class="bar-track"><div class="bar-planned" style="width:${planned}%"></div><div class="bar-actual ms-bg-${escapeHtml(ms.status)}" style="width:${actual}%"></div></div>
          <span class="ms-pct">${actual}% <small>(\u8BA1\u5212 ${planned}% \xB7 ${diffText})</small></span>
        </div>
        ${ms.note ? `<div class="ms-note">${escapeHtml(ms.note)}</div>` : ""}
      </div>`;
  }).join("");
  const highlights = slide.completedHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  return `<div class="slide-body progress-layout">
    <div class="progress-left">
      <div class="overall-strip">
        <span>\u603B\u4F53\u5F62\u8C61\u8FDB\u5EA6</span>
        <strong>${clampPct2(slide.overallPercent)}%</strong>
      </div>
      <div class="ms-list">${rows || '<div class="empty-tip">\u6682\u65E0\u91CC\u7A0B\u7891\u6761\u76EE</div>'}</div>
    </div>
    <div class="progress-right">
      <h3>\u672C\u671F\u5B8C\u6210\u4EAE\u70B9</h3>
      <ul class="check-list">${highlights}</ul>
    </div>
  </div>`;
}
function renderRiskHtml(slide, palette) {
  const p0 = slide.items.filter((i) => i.severity === "P0").length;
  const p1 = slide.items.filter((i) => i.severity === "P1").length;
  const p2 = slide.items.filter((i) => i.severity === "P2").length;
  const statusMap = {
    open: "\u5F85\u5904\u7F6E",
    mitigating: "\u7F13\u89E3\u4E2D",
    closed: "\u5DF2\u95ED\u73AF"
  };
  const cards = slide.items.map(
    (item) => `<div class="risk-card sev-${escapeHtml(item.severity)}">
        <div class="risk-head">
          <span class="sev-pill sev-${escapeHtml(item.severity)}">${escapeHtml(item.severity)}</span>
          <span class="domain-tag">${escapeHtml(item.domain)}</span>
          <strong class="risk-title">${escapeHtml(item.title)}</strong>
          <span class="risk-st">${escapeHtml(statusMap[item.status] ?? item.status)}</span>
        </div>
        <div class="risk-body">
          ${item.impact ? `<div><span>\u5F71\u54CD\uFF1A</span>${escapeHtml(item.impact)}</div>` : ""}
          ${item.mitigation ? `<div><span>\u63AA\u65BD\uFF1A</span>${escapeHtml(item.mitigation)}</div>` : ""}
        </div>
        <div class="risk-foot">\u8D23\u4EFB\u4EBA\uFF1A${escapeHtml(item.owner)} \xB7 \u8282\u70B9\uFF1A${escapeHtml(item.dueDate)}</div>
      </div>`
  ).join("");
  return `<div class="slide-body risk-layout">
    <div class="risk-summary">
      ${renderRiskDonutSvg(slide.items, palette)}
      <div class="risk-legend">
        <div><span class="sw danger"></span>P0 \u963B\u65AD <strong>${p0}</strong></div>
        <div><span class="sw warning"></span>P1 \u5173\u6CE8 <strong>${p1}</strong></div>
        <div><span class="sw accent"></span>P2 \u5E38\u89C4 <strong>${p2}</strong></div>
      </div>
    </div>
    <div class="risk-list">${cards || '<div class="empty-tip">\u5F53\u524D\u65E0\u6D3B\u8DC3\u98CE\u9669\u9879\uFF0C\u8FD0\u884C\u6001\u52BF\u5065\u5EB7\u3002</div>'}</div>
  </div>`;
}
function renderNextWeekHtml(slide) {
  const prioLabel = { high: "\u9AD8\u4F18", medium: "\u4E2D\u4F18", low: "\u5E38\u89C4" };
  const prios = slide.priorities.map(
    (p) => `<div class="plan-item">
        <div class="plan-head">
          <span class="prio-badge prio-${escapeHtml(p.priority)}">${escapeHtml(prioLabel[p.priority] ?? p.priority)}</span>
          <strong>${escapeHtml(p.title)}</strong>
        </div>
        <div class="plan-meta">\u4EA4\u4ED8\u7269\uFF1A${escapeHtml(p.deliverable)} \xB7 ${escapeHtml(p.owner)} \xB7 ${escapeHtml(p.targetDate)}</div>
      </div>`
  ).join("");
  const escs = slide.escalations.map(
    (e) => `<div class="esc-item urg-${escapeHtml(e.urgency)}">
        <div class="esc-head">
          <span class="urg-pill">${e.urgency === "urgent" ? "\u7D27\u6025\u534F\u8C03" : "\u5E38\u89C4\u534F\u8C03"}</span>
          <strong>${escapeHtml(e.title)}</strong>
        </div>
        <div class="esc-need">\u9700\u914D\u5408\u65B9\uFF1A${escapeHtml(e.needFrom)}</div>
        ${e.context ? `<p class="esc-ctx">${escapeHtml(e.context)}</p>` : ""}
      </div>`
  ).join("");
  return `<div class="slide-body plan-layout">
    <div class="plan-col">
      <h3>\u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB\u4E8B\u9879</h3>
      <div class="plan-list">${prios || '<div class="empty-tip">\u6682\u65E0\u6392\u671F\u4EFB\u52A1</div>'}</div>
    </div>
    <div class="esc-col">
      <h3>\u9700\u51B3\u7B56 / \u534F\u8C03\u4E8B\u9879</h3>
      <div class="esc-list">${escs || '<div class="empty-tip">\u6682\u65E0\u5347\u7EA7\u534F\u8C03\u4E8B\u9879</div>'}</div>
    </div>
  </div>`;
}
function renderSummarySplitHtml(slide) {
  const left = slide.leftPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
  const right = slide.rightPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
  return `<div class="slide-body summary-layout">
    <div class="split-cols">
      <div class="split-box">
        <h3>${escapeHtml(slide.leftTitle)}</h3>
        <ul>${left}</ul>
      </div>
      <div class="split-box">
        <h3>${escapeHtml(slide.rightTitle)}</h3>
        <ul>${right}</ul>
      </div>
    </div>
    ${slide.aiObservation ? `<div class="ai-box"><span class="ai-tag">\u2726 AI \u6D1E\u5BDF</span><p>${escapeHtml(slide.aiObservation)}</p></div>` : ""}
    ${slide.callout ? `<div class="callout-box">${escapeHtml(slide.callout)}</div>` : ""}
  </div>`;
}
function renderSlideSectionHtml(slide, index, total, deck, palette) {
  let body = "";
  switch (slide.type) {
    case "cover":
      body = renderCoverSlideHtml(slide);
      break;
    case "kpi-grid":
      body = renderKpiGridHtml(slide, palette);
      break;
    case "progress-timeline":
      body = renderProgressHtml(slide);
      break;
    case "risk-matrix":
      body = renderRiskHtml(slide, palette);
      break;
    case "next-week-plan":
      body = renderNextWeekHtml(slide);
      break;
    case "summary-split":
      body = renderSummarySplitHtml(slide);
      break;
  }
  const header = slide.type === "cover" ? "" : `<header class="slide-header">
          <div>
            <h2>${escapeHtml(slide.title)}</h2>
            ${slide.subtitle ? `<p>${escapeHtml(slide.subtitle)}</p>` : ""}
          </div>
          <span class="slide-badge">${escapeHtml(deck.period)}</span>
        </header>`;
  return `<section class="slide-frame${index === 0 ? " is-active" : ""}" data-index="${index}" data-notes="${escapeHtml(slide.notes ?? "")}">
    <div class="slide-canvas">
      ${header}
      ${body}
      <footer class="slide-footer">
        <span>${escapeHtml(deck.workspaceName)} \xB7 ${escapeHtml(PROVENANCE_MODE_META[deck.provenance.mode].shortLabel)}</span>
        <span>${index + 1} / ${total}</span>
      </footer>
    </div>
  </section>`;
}
function exportDeckToHtml(deck) {
  const palette = THEME_PALETTES[deck.theme] ?? THEME_PALETTES["executive-slate"];
  const total = deck.slides.length;
  const slidesHtml = deck.slides.map((slide, idx) => renderSlideSectionHtml(slide, idx, total, deck, palette)).join("\n");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(deck.title)} - FyraDeck</title>
<style>
  :root {
    --bg: ${palette.bg};
    --bg2: ${palette.bg2};
    --surface: ${palette.surface};
    --surface-alt: ${palette.surfaceAlt};
    --border: ${palette.border};
    --ink: ${palette.ink};
    --muted: ${palette.muted};
    --accent: ${palette.accent};
    --accent-soft: ${palette.accentSoft};
    --success: ${palette.success};
    --warning: ${palette.warning};
    --danger: ${palette.danger};
    --grid: ${palette.gridLine};
    --backdrop: ${palette.pageBackdrop};
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
    background: var(--backdrop);
    color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .deck-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px 24px 72px;
  }
  .slide-frame {
    display: none;
    width: min(100%, 1180px, calc((100vh - 104px) * 16 / 9));
    aspect-ratio: 16 / 9;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
    border: 1px solid var(--border);
  }
  .slide-frame.is-active { display: block; }
  :fullscreen .deck-shell {
    padding: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }
  :fullscreen .slide-frame {
    width: 100vw;
    height: 100vh;
    max-width: none;
    aspect-ratio: auto;
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  :fullscreen .slide-canvas {
    padding: clamp(36px, 5.5vh, 72px) clamp(44px, 6vw, 96px) clamp(26px, 4vh, 48px);
  }
  :fullscreen .slide-header h2 { font-size: clamp(26px, 2.8vw, 42px); }
  :fullscreen .deck-controls { opacity: 0.32; transition: opacity 0.2s ease; }
  :fullscreen .deck-controls:hover { opacity: 1; }
  .slide-canvas {
    width: 100%;
    height: 100%;
    padding: 34px 42px 24px;
    display: flex;
    flex-direction: column;
    background:
      linear-gradient(var(--grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid) 1px, transparent 1px),
      radial-gradient(circle at 88% 12%, var(--accent-soft), transparent 46%),
      linear-gradient(145deg, var(--bg), var(--bg2));
    background-size: 36px 36px, 36px 36px, 100% 100%, 100% 100%;
  }
  .slide-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border);
  }
  .slide-header h2 { margin: 0; font-size: 24px; letter-spacing: -0.02em; }
  .slide-header p { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
  .slide-badge {
    font-size: 12px; padding: 4px 10px; border-radius: 999px;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--border); white-space: nowrap;
  }
  .slide-body { flex: 1; min-height: 0; overflow: hidden; }
  .slide-footer {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
  }
  .cover-layout { display: flex; flex-direction: column; justify-content: space-between; }
  .cover-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid var(--border); }
  .pill.accent { background: var(--accent-soft); color: var(--accent); }
  .pill .dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
  .verdict-healthy { color: var(--success); background: rgba(16, 185, 129, 0.14); }
  .verdict-attention { color: var(--warning); background: rgba(245, 158, 11, 0.14); }
  .verdict-critical { color: var(--danger); background: rgba(239, 68, 68, 0.16); }
  .cover-hero h1 { margin: 10px 0 8px; font-size: 36px; line-height: 1.18; letter-spacing: -0.03em; }
  .cover-sub { margin: 0; font-size: 15px; color: var(--muted); max-width: 78%; }
  .cover-meta { display: flex; gap: 36px; font-size: 13px; }
  .cover-meta .meta-k { display: block; font-size: 11px; color: var(--muted); margin-bottom: 2px; }
  .cover-highlights { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
  .cover-hl { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); font-size: 12.5px; line-height: 1.45; }
  .hl-bar { width: 3px; align-self: stretch; border-radius: 3px; background: var(--accent); flex-shrink: 0; }
  .cover-foot { font-size: 11.5px; color: var(--muted); }
  .kpi-layout { display: grid; grid-template-columns: 270px 1fr; gap: 20px; align-items: stretch; }
  .kpi-hero-box { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 8px; }
  .kpi-score-label { font-size: 14px; font-weight: 600; }
  .kpi-summary { margin: 0; font-size: 12px; line-height: 1.55; color: var(--muted); }
  .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .kpi-card { background: var(--surface); border: 1px solid var(--border); border-top: 3px solid var(--accent); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; }
  .kpi-card.tone-success { border-top-color: var(--success); }
  .kpi-card.tone-warning { border-top-color: var(--warning); }
  .kpi-card.tone-danger { border-top-color: var(--danger); }
  .kpi-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12.5px; color: var(--muted); }
  .kpi-delta { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--surface-alt); color: var(--ink); }
  .kpi-val { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; margin: 8px 0 4px; font-variant-numeric: tabular-nums; }
  .kpi-unit { font-size: 15px; font-weight: 500; color: var(--muted); margin-left: 3px; }
  .kpi-target { font-size: 12px; color: var(--muted); }
  .progress-layout { display: grid; grid-template-columns: 1.6fr 0.9fr; gap: 18px; }
  .overall-strip { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-radius: 10px; background: var(--accent-soft); border: 1px solid var(--border); margin-bottom: 10px; font-size: 13px; }
  .overall-strip strong { font-size: 20px; color: var(--accent); }
  .ms-list { display: flex; flex-direction: column; gap: 10px; }
  .ms-row { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }
  .ms-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12.5px; margin-bottom: 6px; }
  .ms-name { font-weight: 600; }
  .ms-meta { font-size: 11.5px; color: var(--muted); }
  .ms-bars { display: flex; align-items: center; gap: 10px; }
  .bar-track { flex: 1; height: 10px; border-radius: 999px; background: var(--surface-alt); position: relative; overflow: hidden; }
  .bar-planned { position: absolute; inset: 0 auto 0 0; background: var(--border); }
  .bar-actual { position: absolute; inset: 2px auto 2px 0; border-radius: 999px; background: var(--accent); }
  .ms-bg-done { background: var(--success); }
  .ms-bg-at-risk { background: var(--warning); }
  .ms-bg-delayed { background: var(--danger); }
  .ms-pct { font-size: 12px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .ms-pct small { font-weight: 400; color: var(--muted); }
  .ms-note { margin-top: 4px; font-size: 11px; color: var(--muted); }
  .chip { padding: 1px 7px; border-radius: 999px; font-size: 11px; }
  .ms-done { background: rgba(16, 185, 129, 0.16); color: var(--success); }
  .ms-on-track { background: var(--accent-soft); color: var(--accent); }
  .ms-at-risk { background: rgba(245, 158, 11, 0.16); color: var(--warning); }
  .ms-delayed { background: rgba(239, 68, 68, 0.16); color: var(--danger); }
  .progress-right { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
  .progress-right h3, .plan-col h3, .esc-col h3, .split-box h3 { margin: 0 0 10px; font-size: 14px; }
  .check-list, .split-box ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; font-size: 12.5px; line-height: 1.5; }
  .risk-layout { display: grid; grid-template-columns: 210px 1fr; gap: 18px; }
  .risk-summary { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; }
  .risk-legend { width: 100%; display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
  .risk-legend div { display: flex; align-items: center; justify-content: space-between; }
  .sw { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 6px; }
  .sw.danger { background: var(--danger); }
  .sw.warning { background: var(--warning); }
  .sw.accent { background: var(--accent); }
  .risk-list { display: flex; flex-direction: column; gap: 9px; }
  .risk-card { background: var(--surface); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 10px; padding: 10px 12px; }
  .risk-card.sev-P0 { border-left-color: var(--danger); }
  .risk-card.sev-P1 { border-left-color: var(--warning); }
  .risk-head { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; font-size: 13px; }
  .risk-title { flex: 1; }
  .sev-pill { font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 6px; }
  .sev-pill.sev-P0 { background: rgba(239, 68, 68, 0.18); color: var(--danger); }
  .sev-pill.sev-P1 { background: rgba(245, 158, 11, 0.18); color: var(--warning); }
  .sev-pill.sev-P2 { background: var(--accent-soft); color: var(--accent); }
  .domain-tag, .risk-st { font-size: 11px; color: var(--muted); padding: 1px 6px; border-radius: 5px; background: var(--surface-alt); }
  .risk-body { font-size: 12px; line-height: 1.45; color: var(--ink); display: flex; flex-direction: column; gap: 2px; }
  .risk-body span { color: var(--muted); }
  .risk-foot { margin-top: 5px; font-size: 11px; color: var(--muted); }
  .plan-layout { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 18px; }
  .plan-col, .esc-col { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; display: flex; flex-direction: column; }
  .esc-col { background: var(--accent-soft); }
  .plan-list, .esc-list { display: flex; flex-direction: column; gap: 9px; }
  .plan-item, .esc-item { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 9px; padding: 9px 11px; }
  .plan-head, .esc-head { display: flex; align-items: center; gap: 8px; font-size: 12.5px; margin-bottom: 4px; }
  .prio-badge, .urg-pill { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
  .prio-high, .urg-urgent .urg-pill { background: rgba(239, 68, 68, 0.18); color: var(--danger); }
  .prio-medium, .urg-normal .urg-pill { background: rgba(245, 158, 11, 0.18); color: var(--warning); }
  .prio-low { background: var(--accent-soft); color: var(--accent); }
  .plan-meta, .esc-need, .esc-ctx { font-size: 11.5px; color: var(--muted); margin: 2px 0 0; }
  .summary-layout { display: flex; flex-direction: column; gap: 12px; }
  .split-cols { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .split-box { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
  .ai-box { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; background: var(--accent-soft); border: 1px solid var(--border); font-size: 12.5px; }
  .ai-tag { font-weight: 700; color: var(--accent); white-space: nowrap; }
  .ai-box p { margin: 0; line-height: 1.45; }
  .callout-box { padding: 8px 14px; border-radius: 8px; background: var(--surface); border: 1px dashed var(--border); font-size: 11.5px; color: var(--muted); }
  .empty-tip { font-size: 12.5px; color: var(--muted); padding: 12px; text-align: center; }
  .hud {
    position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%);
    display: flex; align-items: center; gap: 8px; padding: 6px 12px;
    border-radius: 999px; background: rgba(15, 23, 42, 0.88); color: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.25); backdrop-filter: blur(10px); font-size: 12.5px; z-index: 20;
  }
  .hud button {
    border: 1px solid rgba(148, 163, 184, 0.3); background: transparent; color: #f8fafc;
    padding: 4px 10px; border-radius: 999px; cursor: pointer; font-size: 12px;
  }
  .hud button:hover { background: rgba(255, 255, 255, 0.14); }
  .notes-panel {
    position: fixed; bottom: 60px; left: 50%; transform: translateX(-50%);
    width: min(760px, 92vw); padding: 10px 16px; border-radius: 10px;
    background: rgba(15, 23, 42, 0.92); color: #e2e8f0; border: 1px solid rgba(148, 163, 184, 0.28);
    font-size: 12.5px; line-height: 1.5; display: none; z-index: 19;
  }
  .notes-panel.is-open { display: block; }
  .progress-bar { position: fixed; left: 0; bottom: 0; height: 3px; background: var(--accent); transition: width 180ms ease; z-index: 25; }
  @media print {
    @page { size: A4 landscape; margin: 0; }
    html, body { background: #fff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .deck-shell { display: block; padding: 0; min-height: 0; }
    .hud, .notes-panel, .progress-bar { display: none !important; }
    .slide-frame {
      display: block !important;
      width: 297mm !important;
      height: 210mm !important;
      max-width: none !important;
      border: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      break-after: page;
      page-break-after: always;
    }
    .slide-frame:last-child { break-after: auto; page-break-after: auto; }
  }
</style>
</head>
<body>
<main class="deck-shell">
${slidesHtml}
</main>
<div class="notes-panel" id="notesPanel"></div>
<div class="hud" role="toolbar" aria-label="\u5E7B\u706F\u7247\u63A7\u5236\u680F">
  <button type="button" id="prevBtn">\u2190 \u4E0A\u4E00\u9875</button>
  <span id="counter">1 / ${total}</span>
  <button type="button" id="nextBtn">\u4E0B\u4E00\u9875 \u2192</button>
  <button type="button" id="notesBtn">\u5907\u6CE8 (N)</button>
  <button type="button" id="fsBtn">\u5168\u5C4F (F)</button>
  <button type="button" id="printBtn">\u6253\u5370 PDF</button>
</div>
<div class="progress-bar" id="progressBar" style="width:${total > 0 ? (100 / total).toFixed(2) : 100}%"></div>
<script>
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide-frame'));
  var counter = document.getElementById('counter');
  var progress = document.getElementById('progressBar');
  var notesPanel = document.getElementById('notesPanel');
  var idx = 0;
  function show(next) {
    if (!slides.length) return;
    idx = Math.max(0, Math.min(slides.length - 1, next));
    slides.forEach(function (el, i) { el.classList.toggle('is-active', i === idx); });
    if (counter) counter.textContent = (idx + 1) + ' / ' + slides.length;
    if (progress) progress.style.width = (((idx + 1) / slides.length) * 100).toFixed(2) + '%';
    if (notesPanel) {
      var text = slides[idx].getAttribute('data-notes') || '\u672C\u9875\u6682\u65E0\u6F14\u8BB2\u8005\u5907\u6CE8\u3002';
      notesPanel.textContent = '\u6F14\u8BB2\u8005\u5907\u6CE8\uFF1A' + text;
    }
  }
  function toggleFs() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }
  document.getElementById('prevBtn').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('nextBtn').addEventListener('click', function () { show(idx + 1); });
  document.getElementById('notesBtn').addEventListener('click', function () { notesPanel.classList.toggle('is-open'); });
  document.getElementById('fsBtn').addEventListener('click', toggleFs);
  document.getElementById('printBtn').addEventListener('click', function () { window.print(); });
  window.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); show(idx + 1); }
    else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); show(idx - 1); }
    else if (ev.key === 'Home') { ev.preventDefault(); show(0); }
    else if (ev.key === 'End') { ev.preventDefault(); show(slides.length - 1); }
    else if (ev.key === 'f' || ev.key === 'F') { ev.preventDefault(); toggleFs(); }
    else if (ev.key === 'n' || ev.key === 'N') { ev.preventDefault(); notesPanel.classList.toggle('is-open'); }
  });
  show(0);
})();
<\/script>
</body>
</html>`;
}
function exportDeckToMarkdown(deck) {
  const lines = [
    `# ${deck.title}`,
    "",
    deck.subtitle ? `> ${deck.subtitle}` : "",
    "",
    `- **\u6C47\u62A5\u5468\u671F**\uFF1A${deck.period}`,
    `- **\u5DE5\u4F5C\u7A7A\u95F4**\uFF1A${deck.workspaceName}`,
    `- **\u6C47\u62A5\u4EBA**\uFF1A${deck.author}`,
    `- **\u5065\u5EB7\u5EA6**\uFF1A${deck.healthScore} / 100\uFF08${HEALTH_STATUS_META[deck.healthStatus].label}\uFF09`,
    `- **\u6570\u636E\u6765\u6E90**\uFF1A${PROVENANCE_MODE_META[deck.provenance.mode].label} \u2014 ${deck.provenance.note}`,
    `- **\u66F4\u65B0\u65F6\u95F4**\uFF1A${deck.updatedAt}`,
    "",
    "---",
    ""
  ];
  deck.slides.forEach((slide, idx) => {
    lines.push(`## ${idx + 1}. ${slide.title}`);
    if (slide.subtitle) {
      lines.push(`*${slide.subtitle}*`);
    }
    lines.push("");
    switch (slide.type) {
      case "cover":
        lines.push(`- \u5468\u671F\u6807\u8BC6\uFF1A${slide.periodBadge}`);
        lines.push(`- \u6C47\u62A5\u5355\u5143\uFF1A${slide.department} / \u6C47\u62A5\u4EBA\uFF1A${slide.presenter}`);
        lines.push(`- \u603B\u4F53\u5B9A\u8C03\uFF1A${slide.verdictLabel}`);
        if (slide.highlights.length > 0) {
          lines.push("");
          lines.push("### \u6838\u5FC3\u8981\u70B9");
          slide.highlights.forEach((h) => lines.push(`- ${h}`));
        }
        break;
      case "kpi-grid":
        lines.push(`- **${slide.scoreLabel}**\uFF1A${slide.score} / 100`);
        if (slide.summary) lines.push(`- \u6458\u8981\uFF1A${slide.summary}`);
        if (slide.metrics.length > 0) {
          lines.push("");
          lines.push("| \u6307\u6807 | \u6570\u503C | \u76EE\u6807\u57FA\u51C6 | \u53D8\u5316 / \u5907\u6CE8 |");
          lines.push("| --- | --- | --- | --- |");
          slide.metrics.forEach((m) => {
            lines.push(
              `| ${escapeMdCell(m.label)} | ${escapeMdCell(`${m.value}${m.unit ?? ""}`)} | ${escapeMdCell(m.target ?? "-")} | ${escapeMdCell(m.delta ?? "-")} |`
            );
          });
        }
        break;
      case "progress-timeline":
        lines.push(`- **\u603B\u4F53\u8FDB\u5EA6**\uFF1A${clampPct2(slide.overallPercent)}%`);
        if (slide.milestones.length > 0) {
          lines.push("");
          lines.push("| \u91CC\u7A0B\u7891 | \u8D23\u4EFB\u4EBA | \u8BA1\u5212 | \u5B9E\u9645 | \u8282\u70B9 | \u72B6\u6001 |");
          lines.push("| --- | --- | --- | --- | --- | --- |");
          slide.milestones.forEach((ms) => {
            lines.push(
              `| ${escapeMdCell(ms.name)} | ${escapeMdCell(ms.owner)} | ${ms.plannedPercent}% | ${ms.actualPercent}% | ${escapeMdCell(ms.dueDate)} | ${escapeMdCell(ms.status)} |`
            );
          });
        }
        if (slide.completedHighlights.length > 0) {
          lines.push("");
          lines.push("### \u672C\u671F\u5DF2\u5B8C\u6210\u4EAE\u70B9");
          slide.completedHighlights.forEach((item) => lines.push(`- ${item}`));
        }
        break;
      case "risk-matrix":
        if (slide.items.length === 0) {
          lines.push("- \u5F53\u524D\u65E0\u6D3B\u8DC3\u98CE\u9669\u9879\u3002");
        } else {
          lines.push("| \u7B49\u7EA7 | \u4E13\u4E1A | \u98CE\u9669\u63CF\u8FF0 | \u7F13\u89E3\u63AA\u65BD | \u8D23\u4EFB\u4EBA | \u622A\u6B62 | \u72B6\u6001 |");
          lines.push("| --- | --- | --- | --- | --- | --- | --- |");
          slide.items.forEach((item) => {
            lines.push(
              `| ${item.severity} | ${escapeMdCell(item.domain)} | ${escapeMdCell(item.title)} | ${escapeMdCell(item.mitigation)} | ${escapeMdCell(item.owner)} | ${escapeMdCell(item.dueDate)} | ${item.status} |`
            );
          });
        }
        break;
      case "next-week-plan":
        lines.push("### \u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB");
        if (slide.priorities.length === 0) {
          lines.push("- \u6682\u65E0\u91CD\u70B9\u4E8B\u9879");
        } else {
          slide.priorities.forEach(
            (p) => lines.push(`- [${p.priority.toUpperCase()}] **${p.title}** \u2014 \u4EA4\u4ED8\uFF1A${p.deliverable}\uFF08${p.owner} \xB7 ${p.targetDate}\uFF09`)
          );
        }
        lines.push("");
        lines.push("### \u9700\u51B3\u7B56 / \u534F\u8C03\u4E8B\u9879");
        if (slide.escalations.length === 0) {
          lines.push("- \u6682\u65E0\u5347\u7EA7\u534F\u8C03\u4E8B\u9879");
        } else {
          slide.escalations.forEach(
            (e) => lines.push(`- (${e.urgency === "urgent" ? "\u7D27\u6025" : "\u5E38\u89C4"}) **${e.title}** \u2014 \u9700\u914D\u5408\uFF1A${e.needFrom}${e.context ? `\uFF1B${e.context}` : ""}`)
          );
        }
        break;
      case "summary-split":
        lines.push(`### ${slide.leftTitle}`);
        slide.leftPoints.forEach((p) => lines.push(`- ${p}`));
        lines.push("");
        lines.push(`### ${slide.rightTitle}`);
        slide.rightPoints.forEach((p) => lines.push(`- ${p}`));
        if (slide.aiObservation) {
          lines.push("");
          lines.push(`> **AI \u6D1E\u5BDF**\uFF1A${slide.aiObservation}`);
        }
        if (slide.callout) {
          lines.push("");
          lines.push(`> **\u63D0\u793A**\uFF1A${slide.callout}`);
        }
        break;
    }
    if (slide.notes && slide.notes.trim().length > 0) {
      lines.push("");
      lines.push(`> **\u6F14\u8BB2\u8005\u5907\u6CE8**\uFF1A${slide.notes.trim()}`);
    }
    lines.push("");
  });
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

// packages/deck-ui/src/DeckStudio.tsx
var import_react4 = __toESM(require("react"), 1);

// packages/deck-ui/src/SlideEditorDrawer.tsx
var import_react = __toESM(require("react"), 1);
function makeItemId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
function StringListEditor({
  label,
  items,
  placeholder,
  onChange
}) {
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, label), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-mini-btn",
      onClick: () => onChange([...items, placeholder])
    },
    "+ \u6DFB\u52A0\u4E00\u6761"
  )), items.map((text, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: idx, style: { display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: text,
      onChange: (e) => {
        const next = [...items];
        next[idx] = e.target.value;
        onChange(next);
      },
      style: {
        flex: 1,
        padding: "6px 9px",
        borderRadius: 7,
        border: "1px solid var(--fd-border)",
        background: "var(--fd-bg)",
        color: "var(--fd-text)",
        font: "inherit",
        fontSize: 12.5
      }
    }
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-mini-btn is-danger",
      title: "\u5220\u9664",
      onClick: () => onChange(items.filter((_, i) => i !== idx))
    },
    "\xD7"
  ))));
}
function SlideEditorDrawer({
  deck,
  slide,
  onChangeDeck,
  onChangeSlide,
  onClose
}) {
  const [tab, setTab] = import_react.default.useState("slide");
  const updateDeck = (patch) => {
    onChangeDeck({
      ...deck,
      ...patch,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const renderSlideSpecific = () => {
    switch (slide.type) {
      case "cover":
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5468\u671F\u5FBD\u6807"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.periodBadge,
            onChange: (e) => onChangeSlide({ ...slide, periodBadge: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6C47\u62A5\u5355\u5143 / \u90E8\u95E8"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.department,
            onChange: (e) => onChangeSlide({ ...slide, department: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6C47\u62A5\u4EBA"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.presenter,
            onChange: (e) => onChangeSlide({ ...slide, presenter: e.target.value })
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5065\u5EB7\u5B9A\u8C03\u7EA7\u522B"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: slide.verdictLevel,
            onChange: (e) => {
              const level = e.target.value;
              onChangeSlide({
                ...slide,
                verdictLevel: level,
                verdictLabel: HEALTH_STATUS_META[level].label
              });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "healthy" }, "\u5065\u5EB7 (healthy)"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "attention" }, "\u5173\u6CE8 (attention)"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "critical" }, "\u544A\u8B66 (critical)")
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5B9A\u8C03\u6587\u6848"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.verdictLabel,
            onChange: (e) => onChangeSlide({ ...slide, verdictLabel: e.target.value })
          }
        ))), /* @__PURE__ */ import_react.default.createElement(
          StringListEditor,
          {
            label: "\u6838\u5FC3\u4EAE\u70B9\uFF08\u5C01\u9762\u5361\u7247\uFF09",
            items: slide.highlights,
            placeholder: "\u65B0\u589E\u4E00\u6761\u672C\u671F\u4EAE\u70B9",
            onChange: (highlights) => onChangeSlide({ ...slide, highlights })
          }
        ), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6570\u636E\u6765\u6E90\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
          "textarea",
          {
            rows: 2,
            value: slide.dataSourceNote,
            onChange: (e) => onChangeSlide({ ...slide, dataSourceNote: e.target.value })
          }
        )));
      case "kpi-grid":
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5065\u5EB7\u5EA6\u8BC4\u5206"), /* @__PURE__ */ import_react.default.createElement("strong", null, slide.score, " / 100")), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "range",
            min: 0,
            max: 100,
            value: slide.score,
            onChange: (e) => {
              const score = Number(e.target.value);
              onChangeSlide({ ...slide, score });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8BC4\u5206\u6807\u7B7E"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.scoreLabel,
            onChange: (e) => onChangeSlide({ ...slide, scoreLabel: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6267\u884C\u6458\u8981"), /* @__PURE__ */ import_react.default.createElement(
          "textarea",
          {
            rows: 2,
            value: slide.summary,
            onChange: (e) => onChangeSlide({ ...slide, summary: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "KPI \u6307\u6807\u5361 (", slide.metrics.length, ")"), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn",
            onClick: () => onChangeSlide({
              ...slide,
              metrics: [
                ...slide.metrics,
                {
                  id: makeItemId("kpi"),
                  label: "\u65B0\u589E\u6307\u6807",
                  value: "90",
                  unit: "%",
                  target: "\u76EE\u6807 \u2265 85%",
                  delta: "\u6301\u5E73",
                  trend: "flat",
                  tone: "primary"
                }
              ]
            })
          },
          "+ \u6DFB\u52A0\u6307\u6807"
        )), slide.metrics.map((m, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: m.id, className: "fd-editor-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-card-top" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u6307\u6807 #", idx + 1), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn is-danger",
            onClick: () => onChangeSlide({
              ...slide,
              metrics: slide.metrics.filter((item) => item.id !== m.id)
            })
          },
          "\u5220\u9664"
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u540D\u79F0"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: m.label,
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, label: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6570\u503C"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: m.value,
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, value: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5355\u4F4D"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: m.unit ?? "",
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, unit: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u76EE\u6807\u57FA\u51C6"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: m.target ?? "",
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, target: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u53D8\u5316\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: m.delta ?? "",
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, delta: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8D8B\u52BF"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: m.trend,
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, trend: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "up" }, "\u2191 \u4E0A\u5347"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "flat" }, "\u2192 \u6301\u5E73"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "down" }, "\u2193 \u4E0B\u964D")
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8BED\u4E49\u8272\u8C03"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: m.tone,
            onChange: (e) => {
              const next = [...slide.metrics];
              next[idx] = { ...m, tone: e.target.value };
              onChangeSlide({ ...slide, metrics: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "primary" }, "\u4E3B\u8272"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "success" }, "\u5065\u5EB7\u7EFF"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "warning" }, "\u9884\u8B66\u6A59"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "danger" }, "\u544A\u8B66\u7EA2")
        )))))));
      case "progress-timeline":
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u603B\u4F53\u5F62\u8C61\u8FDB\u5EA6"), /* @__PURE__ */ import_react.default.createElement("strong", null, slide.overallPercent, "%")), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "range",
            min: 0,
            max: 100,
            value: slide.overallPercent,
            onChange: (e) => onChangeSlide({ ...slide, overallPercent: Number(e.target.value) })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5173\u952E\u91CC\u7A0B\u7891 (", slide.milestones.length, ")"), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn",
            onClick: () => onChangeSlide({
              ...slide,
              milestones: [
                ...slide.milestones,
                {
                  id: makeItemId("ms"),
                  name: "\u65B0\u91CC\u7A0B\u7891\u8282\u70B9",
                  owner: "\u5DE5\u7A0B\u90E8",
                  plannedPercent: 70,
                  actualPercent: 70,
                  dueDate: "\u672C\u6708\u672B",
                  status: "on-track"
                }
              ]
            })
          },
          "+ \u6DFB\u52A0\u8282\u70B9"
        )), slide.milestones.map((ms, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: ms.id, className: "fd-editor-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-card-top" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u8282\u70B9 #", idx + 1), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn is-danger",
            onClick: () => onChangeSlide({
              ...slide,
              milestones: slide.milestones.filter((item) => item.id !== ms.id)
            })
          },
          "\u5220\u9664"
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8282\u70B9\u540D\u79F0"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: ms.name,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = { ...ms, name: e.target.value };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8D23\u4EFB\u4EBA"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: ms.owner,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = { ...ms, owner: e.target.value };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u622A\u6B62\u65E5\u671F"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: ms.dueDate,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = { ...ms, dueDate: e.target.value };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8BA1\u5212 %"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "number",
            min: 0,
            max: 100,
            value: ms.plannedPercent,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = {
                ...ms,
                plannedPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0))
              };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5B9E\u9645 %"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "number",
            min: 0,
            max: 100,
            value: ms.actualPercent,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = {
                ...ms,
                actualPercent: Math.max(0, Math.min(100, Number(e.target.value) || 0))
              };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: ms.status,
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = { ...ms, status: e.target.value };
              onChangeSlide({ ...slide, milestones: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "done" }, "\u5DF2\u5B8C\u6210"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "on-track" }, "\u6309\u8BA1\u5212"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "at-risk" }, "\u6709\u98CE\u9669"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "delayed" }, "\u5DF2\u6EDE\u540E")
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: ms.note ?? "",
            onChange: (e) => {
              const next = [...slide.milestones];
              next[idx] = { ...ms, note: e.target.value };
              onChangeSlide({ ...slide, milestones: next });
            }
          }
        )))))), /* @__PURE__ */ import_react.default.createElement(
          StringListEditor,
          {
            label: "\u672C\u671F\u5B8C\u6210\u4EAE\u70B9",
            items: slide.completedHighlights,
            placeholder: "\u65B0\u589E\u5DF2\u5B8C\u6210\u6210\u679C",
            onChange: (completedHighlights) => onChangeSlide({ ...slide, completedHighlights })
          }
        ));
      case "risk-matrix":
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section", style: { borderTop: "none", paddingTop: 0 } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u98CE\u9669\u53F0\u8D26 (", slide.items.length, ")"), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn",
            onClick: () => onChangeSlide({
              ...slide,
              items: [
                ...slide.items,
                {
                  id: makeItemId("risk"),
                  severity: "P1",
                  domain: "\u8FDB\u5EA6",
                  title: "\u65B0\u8BC6\u522B\u98CE\u9669\u4E8B\u9879",
                  impact: "\u8BF7\u8865\u5145\u5F71\u54CD\u8303\u56F4",
                  mitigation: "\u8BF7\u8865\u5145\u5904\u7F6E\u63AA\u65BD",
                  owner: "\u5F85\u6307\u6D3E",
                  dueDate: "\u4E0B\u5468\u4E94",
                  status: "open"
                }
              ]
            })
          },
          "+ \u65B0\u589E\u98CE\u9669"
        )), slide.items.map((item, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: item.id, className: "fd-editor-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-card-top" }, /* @__PURE__ */ import_react.default.createElement("span", null, item.severity, " \xB7 ", item.domain), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn is-danger",
            onClick: () => onChangeSlide({
              ...slide,
              items: slide.items.filter((r) => r.id !== item.id)
            })
          },
          "\u5220\u9664"
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7B49\u7EA7"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: item.severity,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, severity: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "P0" }, "P0 \u963B\u65AD"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "P1" }, "P1 \u5173\u6CE8"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "P2" }, "P2 \u5E38\u89C4")
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u4E13\u4E1A\u9886\u57DF"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.domain,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, domain: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u98CE\u9669\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.title,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, title: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5F71\u54CD\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.impact,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, impact: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7F13\u89E3\u63AA\u65BD"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.mitigation,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, mitigation: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8D23\u4EFB\u4EBA"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.owner,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, owner: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u622A\u6B62\u65E5\u671F"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: item.dueDate,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, dueDate: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5904\u7F6E\u72B6\u6001"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: item.status,
            onChange: (e) => {
              const next = [...slide.items];
              next[idx] = { ...item, status: e.target.value };
              onChangeSlide({ ...slide, items: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "open" }, "\u5F85\u5904\u7F6E"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "mitigating" }, "\u7F13\u89E3\u4E2D"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "closed" }, "\u5DF2\u95ED\u73AF")
        )))));
      case "next-week-plan":
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section", style: { borderTop: "none", paddingTop: 0 } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u4E0B\u5468\u91CD\u70B9\u4EFB\u52A1 (", slide.priorities.length, ")"), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn",
            onClick: () => onChangeSlide({
              ...slide,
              priorities: [
                ...slide.priorities,
                {
                  id: makeItemId("prio"),
                  priority: "medium",
                  title: "\u65B0\u91CD\u70B9\u4E8B\u9879",
                  owner: "\u8D23\u4EFB\u4EBA",
                  targetDate: "\u4E0B\u5468\u4E94",
                  deliverable: "\u9636\u6BB5\u4EA4\u4ED8\u6210\u679C"
                }
              ]
            })
          },
          "+ \u6DFB\u52A0\u4EFB\u52A1"
        )), slide.priorities.map((p, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: p.id, className: "fd-editor-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-card-top" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u4EFB\u52A1 #", idx + 1), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn is-danger",
            onClick: () => onChangeSlide({
              ...slide,
              priorities: slide.priorities.filter((item) => item.id !== p.id)
            })
          },
          "\u5220\u9664"
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u4E8B\u9879\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: p.title,
            onChange: (e) => {
              const next = [...slide.priorities];
              next[idx] = { ...p, title: e.target.value };
              onChangeSlide({ ...slide, priorities: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u4F18\u5148\u7EA7"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: p.priority,
            onChange: (e) => {
              const next = [...slide.priorities];
              next[idx] = { ...p, priority: e.target.value };
              onChangeSlide({ ...slide, priorities: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "high" }, "\u9AD8\u4F18"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "medium" }, "\u4E2D\u4F18"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "low" }, "\u5E38\u89C4")
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u76EE\u6807\u65E5\u671F"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: p.targetDate,
            onChange: (e) => {
              const next = [...slide.priorities];
              next[idx] = { ...p, targetDate: e.target.value };
              onChangeSlide({ ...slide, priorities: next });
            }
          }
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8D23\u4EFB\u4EBA"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: p.owner,
            onChange: (e) => {
              const next = [...slide.priorities];
              next[idx] = { ...p, owner: e.target.value };
              onChangeSlide({ ...slide, priorities: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u4EA4\u4ED8\u7269"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: p.deliverable,
            onChange: (e) => {
              const next = [...slide.priorities];
              next[idx] = { ...p, deliverable: e.target.value };
              onChangeSlide({ ...slide, priorities: next });
            }
          }
        )))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u9700\u51B3\u7B56 / \u534F\u8C03\u4E8B\u9879 (", slide.escalations.length, ")"), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn",
            onClick: () => onChangeSlide({
              ...slide,
              escalations: [
                ...slide.escalations,
                {
                  id: makeItemId("esc"),
                  title: "\u65B0\u534F\u8C03\u4E8B\u9879",
                  needFrom: "\u76F8\u5173\u534F\u4F5C\u90E8\u95E8",
                  urgency: "normal",
                  context: "\u8BF7\u8865\u5145\u80CC\u666F\u4E0E\u671F\u671B\u62CD\u677F\u65F6\u95F4"
                }
              ]
            })
          },
          "+ \u6DFB\u52A0\u534F\u8C03"
        )), slide.escalations.map((esc, idx) => /* @__PURE__ */ import_react.default.createElement("div", { key: esc.id, className: "fd-editor-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-card-top" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u534F\u8C03 #", idx + 1), /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "fd-mini-btn is-danger",
            onClick: () => onChangeSlide({
              ...slide,
              escalations: slide.escalations.filter((item) => item.id !== esc.id)
            })
          },
          "\u5220\u9664"
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u534F\u8C03\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: esc.title,
            onChange: (e) => {
              const next = [...slide.escalations];
              next[idx] = { ...esc, title: e.target.value };
              onChangeSlide({ ...slide, escalations: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field-row" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u9700\u914D\u5408\u65B9"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: esc.needFrom,
            onChange: (e) => {
              const next = [...slide.escalations];
              next[idx] = { ...esc, needFrom: e.target.value };
              onChangeSlide({ ...slide, escalations: next });
            }
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7D27\u6025\u5EA6"), /* @__PURE__ */ import_react.default.createElement(
          "select",
          {
            value: esc.urgency,
            onChange: (e) => {
              const next = [...slide.escalations];
              next[idx] = { ...esc, urgency: e.target.value };
              onChangeSlide({ ...slide, escalations: next });
            }
          },
          /* @__PURE__ */ import_react.default.createElement("option", { value: "urgent" }, "\u7D27\u6025\u534F\u8C03"),
          /* @__PURE__ */ import_react.default.createElement("option", { value: "normal" }, "\u5E38\u89C4\u534F\u8C03")
        ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u80CC\u666F\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
          "textarea",
          {
            rows: 2,
            value: esc.context,
            onChange: (e) => {
              const next = [...slide.escalations];
              next[idx] = { ...esc, context: e.target.value };
              onChangeSlide({ ...slide, escalations: next });
            }
          }
        ))))));
      case "summary-split":
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5DE6\u680F\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.leftTitle,
            onChange: (e) => onChangeSlide({ ...slide, leftTitle: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement(
          StringListEditor,
          {
            label: "\u5DE6\u680F\u8981\u70B9",
            items: slide.leftPoints,
            placeholder: "\u65B0\u589E\u5DE6\u680F\u8981\u70B9",
            onChange: (leftPoints) => onChangeSlide({ ...slide, leftPoints })
          }
        ), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u53F3\u680F\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.rightTitle,
            onChange: (e) => onChangeSlide({ ...slide, rightTitle: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement(
          StringListEditor,
          {
            label: "\u53F3\u680F\u8981\u70B9",
            items: slide.rightPoints,
            placeholder: "\u65B0\u589E\u53F3\u680F\u8981\u70B9",
            onChange: (rightPoints) => onChangeSlide({ ...slide, rightPoints })
          }
        ), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "AI \u54E8\u5175\u6D1E\u5BDF\uFF08\u53EF\u9009\uFF09"), /* @__PURE__ */ import_react.default.createElement(
          "textarea",
          {
            rows: 2,
            value: slide.aiObservation ?? "",
            onChange: (e) => onChangeSlide({ ...slide, aiObservation: e.target.value })
          }
        )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5E95\u90E8\u63D0\u793A\u6A2A\u5E45\uFF08\u53EF\u9009\uFF09"), /* @__PURE__ */ import_react.default.createElement(
          "input",
          {
            type: "text",
            value: slide.callout ?? "",
            onChange: (e) => onChangeSlide({ ...slide, callout: e.target.value })
          }
        )));
    }
  };
  return /* @__PURE__ */ import_react.default.createElement("aside", { className: "fd-editor", "aria-label": "\u5E7B\u706F\u7247\u5C5E\u6027\u7F16\u8F91\u5668" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-head" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-tabs" }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: tab === "slide" ? "is-active" : "",
      onClick: () => setTab("slide")
    },
    "\u5F53\u524D\u9875 (",
    SLIDE_KIND_META[slide.type].shortLabel,
    ")"
  ), /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      className: tab === "deck" ? "is-active" : "",
      onClick: () => setTab("deck")
    },
    "\u5168\u5C40\u5C5E\u6027"
  )), onClose ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fd-mini-btn", onClick: onClose, title: "\u6536\u8D77\u7F16\u8F91\u9762\u677F" }, "\u6536\u8D77") : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-body" }, tab === "slide" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u9875\u9762\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: slide.title,
      onChange: (e) => onChangeSlide({ ...slide, title: e.target.value })
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u526F\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: slide.subtitle ?? "",
      onChange: (e) => onChangeSlide({ ...slide, subtitle: e.target.value })
    }
  )), renderSlideSpecific(), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-editor-section" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6F14\u8BB2\u8005\u5907\u6CE8\uFF08\u653E\u6620\u65F6\u53EF\u6309 N \u67E5\u770B\uFF09"), /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      rows: 3,
      value: slide.notes ?? "",
      onChange: (e) => onChangeSlide({ ...slide, notes: e.target.value })
    }
  )))) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6C47\u62A5\u603B\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: deck.title,
      onChange: (e) => updateDeck({ title: e.target.value })
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6C47\u62A5\u5468\u671F"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: deck.period,
      onChange: (e) => updateDeck({ period: e.target.value })
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5DE5\u4F5C\u7A7A\u95F4\u540D\u79F0"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: deck.workspaceName,
      onChange: (e) => updateDeck({ workspaceName: e.target.value })
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6C47\u62A5\u4EBA"), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "text",
      value: deck.author,
      onChange: (e) => updateDeck({ author: e.target.value })
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, /* @__PURE__ */ import_react.default.createElement("span", null, "\u5168\u5C40\u5065\u5EB7\u5EA6\u8BC4\u5206"), /* @__PURE__ */ import_react.default.createElement("strong", null, deck.healthScore, " / 100")), /* @__PURE__ */ import_react.default.createElement(
    "input",
    {
      type: "range",
      min: 0,
      max: 100,
      value: deck.healthScore,
      onChange: (e) => {
        const score = Number(e.target.value);
        updateDeck({
          healthScore: score,
          healthStatus: deriveHealthStatus(score)
        });
      }
    }
  )), /* @__PURE__ */ import_react.default.createElement("div", { className: "fd-field" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6570\u636E\u6765\u6E90\u8BF4\u660E"), /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      rows: 3,
      value: deck.provenance.note,
      onChange: (e) => updateDeck({
        provenance: { ...deck.provenance, note: e.target.value }
      })
    }
  )))));
}

// packages/deck-ui/src/SlideRenderer.tsx
var import_react3 = __toESM(require("react"), 1);

// packages/deck-ui/src/styles.ts
var import_react2 = __toESM(require("react"), 1);
var STYLE_ELEMENT_ID = "fyra-deck-ui-styles-v1";
var mountedConsumers = 0;
var DECK_UI_STYLES = `
/* ==========================================================================
   @bimcc/fyra-deck-ui \u2014 Keynote / Linear-grade PPT Deck Studio Styles
   Adapts automatically to DSH (--dsw-alias-*) dark & light host variables.
   ========================================================================== */

.fyra-deck-studio {
  --fd-bg: var(--dsw-alias-bg-primary, var(--dsw-alias-bg-module-platform, #0d121c));
  --fd-surface: var(--dsw-alias-bg-secondary, var(--dsw-alias-bg-layer-1, #141b29));
  --fd-elevated: var(--dsw-alias-bg-tertiary, var(--dsw-alias-bg-layer-2, #1b2436));
  --fd-hover: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.12));
  --fd-active: var(--dsw-alias-interactive-bg-active, rgba(59, 130, 246, 0.18));
  --fd-text: var(--dsw-alias-text-primary, var(--dsw-alias-label-primary, #eef2f8));
  --fd-muted: var(--dsw-alias-text-secondary, var(--dsw-alias-label-secondary, #94a3b8));
  --fd-border: var(--dsw-alias-border-default, var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.2)));
  --fd-accent: var(--dsw-alias-accent-primary, var(--dsw-alias-state-business-primary, #3b82f6));
  --fd-accent-fg: #ffffff;
  --fd-success: var(--dsw-alias-state-success-primary, #10b981);
  --fd-warning: var(--dsw-alias-state-warn-primary, #f59e0b);
  --fd-danger: var(--dsw-alias-state-error-primary, #ef4444);
  --fd-font: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);

  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 540px;
  background: var(--fd-bg);
  color: var(--fd-text);
  font-family: var(--fd-font);
  overflow: hidden;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}

.fyra-deck-studio *,
.fyra-deck-studio *::before,
.fyra-deck-studio *::after,
.fyra-deck-present *,
.fyra-deck-present *::before,
.fyra-deck-present *::after {
  box-sizing: border-box;
}

/* ---------- Top Command Bar ---------- */
.fd-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 14px;
  min-height: 50px;
  background: var(--fd-surface);
  border-bottom: 1px solid var(--fd-border);
  flex-shrink: 0;
  z-index: 20;
}

.fd-toolbar-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: nowrap;
}

.fd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 31px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: transparent;
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.fd-btn:hover:not(:disabled) {
  background: var(--fd-hover);
  border-color: color-mix(in srgb, var(--fd-accent) 45%, var(--fd-border));
}

.fd-btn:active:not(:disabled) {
  transform: translateY(0.5px);
}

.fd-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.fd-btn.is-active {
  background: var(--fd-active);
  border-color: color-mix(in srgb, var(--fd-accent) 60%, transparent);
  color: var(--fd-accent);
}

.fd-btn.is-primary {
  background: var(--fd-accent);
  border-color: transparent;
  color: var(--fd-accent-fg);
  font-weight: 600;
  padding: 0 13px;
  box-shadow: 0 2px 10px color-mix(in srgb, var(--fd-accent) 32%, transparent);
}

.fd-btn.is-primary:hover:not(:disabled) {
  filter: brightness(1.08);
  background: var(--fd-accent);
}

.fd-btn.is-ai {
  background: color-mix(in srgb, var(--fd-accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--fd-accent) 36%, transparent);
  color: var(--fd-accent);
}

.fd-btn.is-icon {
  width: 31px;
  padding: 0;
}

.fd-btn.is-danger:hover:not(:disabled) {
  color: var(--fd-danger);
  border-color: color-mix(in srgb, var(--fd-danger) 50%, transparent);
}

.fd-kbd {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.16);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.fd-divider {
  width: 1px;
  height: 18px;
  background: var(--fd-border);
  margin: 0 2px;
  flex-shrink: 0;
}

/* Segmented Theme Switcher */
.fd-segmented {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 8px;
  background: var(--fd-bg);
  border: 1px solid var(--fd-border);
}

.fd-segmented button {
  height: 25px;
  padding: 0 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.fd-segmented button:hover {
  color: var(--fd-text);
}

.fd-segmented button.is-selected {
  background: var(--fd-elevated);
  color: var(--fd-text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
}

/* Dropdown Popovers */
.fd-popover-wrap {
  position: relative;
}

.fd-popover {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 248px;
  max-width: 320px;
  padding: 6px;
  border-radius: 10px;
  background: var(--fd-surface);
  border: 1px solid var(--fd-border);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.36);
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fd-popover.is-right {
  left: auto;
  right: 0;
}

.fd-popover.is-up {
  top: auto;
  bottom: calc(100% + 6px);
}

.fd-popover-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--fd-text);
  text-align: left;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}

.fd-popover-item:hover {
  background: var(--fd-hover);
}

.fd-popover-item.is-selected {
  background: var(--fd-active);
  color: var(--fd-accent);
}

.fd-popover-sub {
  display: block;
  font-size: 11px;
  color: var(--fd-muted);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-deck-trigger {
  max-width: 230px;
}

.fd-deck-trigger-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- Main 3-Zone Workspace ---------- */
.fd-workspace {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
}

/* Left Filmstrip */
.fd-filmstrip {
  width: 214px;
  flex-shrink: 0;
  background: var(--fd-surface);
  border-right: 1px solid var(--fd-border);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.fd-filmstrip-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.fd-filmstrip-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-thumb-card {
  position: relative;
  border-radius: 9px;
  padding: 6px;
  border: 1.5px solid transparent;
  background: var(--fd-bg);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, transform 120ms ease;
}

.fd-thumb-card:hover {
  border-color: color-mix(in srgb, var(--fd-accent) 45%, var(--fd-border));
}

.fd-thumb-card.is-active {
  border-color: var(--fd-accent);
  background: color-mix(in srgb, var(--fd-accent) 10%, var(--fd-bg));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--fd-accent) 22%, transparent);
}

.fd-thumb-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 5px;
  font-size: 11px;
  color: var(--fd-muted);
}

.fd-thumb-num {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--fd-text);
}

.fd-thumb-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 140ms ease;
}

.fd-thumb-card:hover .fd-thumb-actions,
.fd-thumb-card.is-active .fd-thumb-actions {
  opacity: 1;
}

.fd-thumb-act {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--fd-muted);
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fd-thumb-act:hover:not(:disabled) {
  background: var(--fd-hover);
  color: var(--fd-text);
}

.fd-thumb-act:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.fd-thumb-preview {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 5px;
  overflow: hidden;
  pointer-events: none;
}

.fd-filmstrip-footer {
  padding: 8px 10px 10px;
  border-top: 1px solid var(--fd-border);
}

/* Center Stage Area */
.fd-stage-column {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--fd-accent) 6%, transparent), transparent 55%),
    var(--fd-bg);
}

.fd-stage-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 18px;
  font-size: 12px;
  color: var(--fd-muted);
  border-bottom: 1px solid color-mix(in srgb, var(--fd-border) 60%, transparent);
  flex-shrink: 0;
}

.fd-prov-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid var(--fd-border);
}

.fd-prov-chip.mode-synced-workbench {
  color: var(--fd-success);
  background: color-mix(in srgb, var(--fd-success) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-success) 35%, transparent);
}

.fd-prov-chip.mode-workspace-local {
  color: var(--fd-accent);
  background: color-mix(in srgb, var(--fd-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-accent) 35%, transparent);
}

.fd-prov-chip.mode-template-draft {
  color: var(--fd-warning);
  background: color-mix(in srgb, var(--fd-warning) 14%, transparent);
  border-color: color-mix(in srgb, var(--fd-warning) 35%, transparent);
}

.fd-stage-viewport {
  flex: 1;
  min-height: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 26px 56px;
  overflow: hidden;
}

.fd-stage-frame {
  width: 100%;
  max-width: 980px;
  max-height: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.38), 0 0 0 1px var(--fd-border);
  animation: fdSlideFadeIn 190ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fdSlideFadeIn {
  from { opacity: 0.45; transform: translateY(4px) scale(0.995); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.fd-stage-pill {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--fd-surface) 90%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid var(--fd-border);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  z-index: 10;
}

.fd-stage-pill button {
  height: 26px;
  padding: 0 9px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--fd-text);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.fd-stage-pill button:hover:not(:disabled) {
  background: var(--fd-hover);
}

.fd-stage-pill button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.fd-stage-pill button.is-on {
  background: var(--fd-active);
  color: var(--fd-accent);
}

.fd-stage-counter {
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 0 6px;
  color: var(--fd-muted);
}

/* Speaker Notes Bar */
.fd-notes-bar {
  flex-shrink: 0;
  border-top: 1px solid var(--fd-border);
  background: var(--fd-surface);
  padding: 8px 18px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fd-notes-bar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
}

.fd-notes-bar textarea {
  width: 100%;
  min-height: 48px;
  max-height: 96px;
  resize: vertical;
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: var(--fd-bg);
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.5;
}

/* ---------- Right Slide Editor Drawer ---------- */
.fd-editor {
  width: 344px;
  flex-shrink: 0;
  background: var(--fd-surface);
  border-left: 1px solid var(--fd-border);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.fd-editor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--fd-border);
  gap: 8px;
}

.fd-editor-tabs {
  display: inline-flex;
  gap: 4px;
  background: var(--fd-bg);
  padding: 2px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
}

.fd-editor-tabs button {
  border: none;
  border-radius: 5px;
  padding: 4px 10px;
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.fd-editor-tabs button.is-active {
  background: var(--fd-elevated);
  color: var(--fd-text);
}

.fd-editor-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fd-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fd-field label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fd-muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fd-field input[type="text"],
.fd-field input[type="number"],
.fd-field select,
.fd-field textarea {
  width: 100%;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid var(--fd-border);
  background: var(--fd-bg);
  color: var(--fd-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 1.4;
}

.fd-field input:focus,
.fd-field select:focus,
.fd-field textarea:focus {
  outline: none;
  border-color: var(--fd-accent);
}

.fd-field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.fd-editor-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--fd-border);
}

.fd-editor-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 700;
  color: var(--fd-text);
}

.fd-editor-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px;
  border-radius: 8px;
  background: var(--fd-bg);
  border: 1px solid var(--fd-border);
}

.fd-editor-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 600;
  color: var(--fd-muted);
}

.fd-mini-btn {
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid var(--fd-border);
  background: transparent;
  color: var(--fd-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}

.fd-mini-btn:hover {
  background: var(--fd-hover);
  color: var(--fd-text);
}

.fd-mini-btn.is-danger:hover {
  color: var(--fd-danger);
  border-color: color-mix(in srgb, var(--fd-danger) 50%, transparent);
}

/* ---------- Toast & Prompt Modal ---------- */
.fd-toast {
  position: absolute;
  top: 58px;
  right: 18px;
  padding: 8px 14px;
  border-radius: 8px;
  background: var(--fd-elevated);
  color: var(--fd-text);
  border: 1px solid var(--fd-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
  font-size: 12.5px;
  z-index: 80;
}

.fd-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 16, 0.68);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9500;
  padding: 20px;
}

.fd-modal {
  width: min(680px, 94vw);
  max-height: 82vh;
  background: var(--fd-surface, #141b29);
  color: var(--fd-text, #f8fafc);
  border: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
  border-radius: 12px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.fd-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
  font-weight: 600;
  font-size: 14px;
}

.fd-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  flex: 1;
}

.fd-modal-body pre {
  margin: 0;
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.28);
  font-size: 12px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.fd-modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--fd-border, rgba(148, 163, 184, 0.25));
}

/* ---------- Fullscreen Present Mode ---------- */
.fyra-deck-present {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #05070c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.fd-present-stage {
  width: min(100vw, calc(100vh * 16 / 9));
  height: min(100vh, calc(100vw * 9 / 16));
  max-width: none;
  max-height: none;
  border-radius: 0;
  overflow: hidden;
  box-shadow: none;
}

.fd-present-hud {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid rgba(148, 163, 184, 0.25);
  color: #f8fafc;
  backdrop-filter: blur(12px);
  font-size: 12.5px;
  opacity: 0.34;
  transition: opacity 180ms ease;
}

.fd-present-hud:hover {
  opacity: 1;
}

.fd-present-hud button {
  border: none;
  background: transparent;
  color: #f8fafc;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
}

.fd-present-hud button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.14);
}

.fd-present-hud button:disabled {
  opacity: 0.35;
}

.fd-present-notes {
  position: fixed;
  bottom: 62px;
  left: 50%;
  transform: translateX(-50%);
  width: min(760px, 90vw);
  padding: 10px 16px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.28);
  color: #e2e8f0;
  font-size: 13px;
  line-height: 1.55;
}

.fd-present-progress {
  position: fixed;
  left: 0;
  bottom: 0;
  height: 3px;
  background: linear-gradient(90deg, #38bdf8, #3b82f6);
  transition: width 220ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* ==========================================================================
   Canonical 960x540 (16:9) Slide Canvas Renderer
   ========================================================================== */
.fd-slide-scaler {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  user-select: none;
}

.fd-slide-scaler.is-interactive {
  user-select: text;
}

.fd-slide-stage {
  position: absolute;
  top: 0;
  left: 0;
  width: 960px;
  height: 540px;
  transform-origin: top left;
  padding: 32px 40px 22px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* Theme 1: Executive Slate */
.fd-slide-stage[data-deck-theme="executive-slate"] {
  --sc-bg1: #0b1120;
  --sc-bg2: #121c33;
  --sc-surface: rgba(255, 255, 255, 0.045);
  --sc-surface-2: rgba(255, 255, 255, 0.075);
  --sc-border: rgba(148, 163, 184, 0.2);
  --sc-ink: #f8fafc;
  --sc-muted: #94a3b8;
  --sc-accent: #3b82f6;
  --sc-accent-soft: rgba(59, 130, 246, 0.16);
  --sc-success: #10b981;
  --sc-warning: #f59e0b;
  --sc-danger: #ef4444;
  --sc-grid: rgba(148, 163, 184, 0.065);
}

/* Theme 2: Blueprint Blue */
.fd-slide-stage[data-deck-theme="blueprint-blue"] {
  --sc-bg1: #071930;
  --sc-bg2: #0d284b;
  --sc-surface: rgba(56, 189, 248, 0.07);
  --sc-surface-2: rgba(56, 189, 248, 0.12);
  --sc-border: rgba(56, 189, 248, 0.25);
  --sc-ink: #f0f9ff;
  --sc-muted: #93c5fd;
  --sc-accent: #38bdf8;
  --sc-accent-soft: rgba(56, 189, 248, 0.19);
  --sc-success: #34d399;
  --sc-warning: #fbbf24;
  --sc-danger: #f87171;
  --sc-grid: rgba(56, 189, 248, 0.095);
}

/* Theme 3: Warm Paper */
.fd-slide-stage[data-deck-theme="warm-paper"] {
  --sc-bg1: #faf8f4;
  --sc-bg2: #f2ece2;
  --sc-surface: rgba(255, 255, 255, 0.88);
  --sc-surface-2: rgba(244, 239, 230, 0.9);
  --sc-border: rgba(24, 24, 27, 0.13);
  --sc-ink: #18181b;
  --sc-muted: #52525b;
  --sc-accent: #2563eb;
  --sc-accent-soft: rgba(37, 99, 235, 0.1);
  --sc-success: #059669;
  --sc-warning: #d97706;
  --sc-danger: #dc2626;
  --sc-grid: rgba(24, 24, 27, 0.045);
}

.fd-slide-stage {
  color: var(--sc-ink);
  background:
    linear-gradient(var(--sc-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--sc-grid) 1px, transparent 1px),
    radial-gradient(circle at 88% 12%, var(--sc-accent-soft), transparent 48%),
    linear-gradient(145deg, var(--sc-bg1), var(--sc-bg2));
  background-size: 32px 32px, 32px 32px, 100% 100%, 100% 100%;
}

.fd-sc-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--sc-border);
  flex-shrink: 0;
}

.fd-sc-title {
  margin: 0;
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.fd-sc-sub {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--sc-muted);
}

.fd-sc-period {
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  border: 1px solid var(--sc-border);
  white-space: nowrap;
}

.fd-sc-body {
  flex: 1;
  min-height: 0;
  position: relative;
  z-index: 2;
}

.fd-sc-footer {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--sc-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--sc-muted);
  flex-shrink: 0;
  z-index: 2;
}

/* Cover Layout */
.fd-cover-mesh {
  position: absolute;
  top: 0;
  right: 0;
  width: 420px;
  height: 280px;
  pointer-events: none;
  opacity: 0.72;
  z-index: 1;
}

.fd-cover {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
}

.fd-cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.fd-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--sc-border);
}

.fd-pill.is-accent {
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
}

.fd-pill.is-healthy {
  color: var(--sc-success);
  background: color-mix(in srgb, var(--sc-success) 15%, transparent);
  border-color: color-mix(in srgb, var(--sc-success) 38%, transparent);
}

.fd-pill.is-attention {
  color: var(--sc-warning);
  background: color-mix(in srgb, var(--sc-warning) 15%, transparent);
  border-color: color-mix(in srgb, var(--sc-warning) 38%, transparent);
}

.fd-pill.is-critical {
  color: var(--sc-danger);
  background: color-mix(in srgb, var(--sc-danger) 16%, transparent);
  border-color: color-mix(in srgb, var(--sc-danger) 42%, transparent);
}

.fd-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.fd-cover-hero h1 {
  margin: 0;
  font-size: 36px;
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.03em;
  max-width: 86%;
}

.fd-cover-hero p {
  margin: 10px 0 0;
  font-size: 15px;
  color: var(--sc-muted);
  max-width: 78%;
  line-height: 1.5;
}

.fd-cover-meta {
  display: flex;
  align-items: center;
  gap: 40px;
}

.fd-cover-meta-k {
  display: block;
  font-size: 10.5px;
  color: var(--sc-muted);
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.fd-cover-meta-v {
  font-size: 14px;
  font-weight: 600;
}

.fd-cover-highlights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.fd-cover-hl {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  font-size: 12px;
  line-height: 1.45;
}

.fd-cover-hl-bar {
  width: 3px;
  align-self: stretch;
  border-radius: 3px;
  background: var(--sc-accent);
  flex-shrink: 0;
}

.fd-cover-prov {
  font-size: 11px;
  color: var(--sc-muted);
  padding: 6px 10px;
  border-radius: 7px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
}

/* KPI Grid Layout */
.fd-kpi-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 18px;
}

.fd-kpi-hero {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 10px;
}

.fd-kpi-score-title {
  font-size: 14px;
  font-weight: 700;
}

.fd-kpi-summary {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--sc-muted);
}

.fd-kpi-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 14px;
}

.fd-kpi-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-top: 3px solid var(--sc-accent);
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.fd-kpi-card.tone-success { border-top-color: var(--sc-success); }
.fd-kpi-card.tone-warning { border-top-color: var(--sc-warning); }
.fd-kpi-card.tone-danger { border-top-color: var(--sc-danger); }

.fd-kpi-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fd-kpi-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sc-muted);
}

.fd-kpi-delta {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--sc-surface-2);
  color: var(--sc-ink);
}

.fd-kpi-value {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.fd-kpi-unit {
  font-size: 15px;
  font-weight: 500;
  color: var(--sc-muted);
  margin-left: 4px;
}

.fd-kpi-target {
  font-size: 11.5px;
  color: var(--sc-muted);
}

/* Progress Timeline Layout */
.fd-prog-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 1.65fr 0.88fr;
  gap: 16px;
}

.fd-prog-main {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
}

.fd-prog-overall {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--sc-accent-soft);
  border: 1px solid var(--sc-border);
}

.fd-prog-overall-bar {
  flex: 1;
  height: 7px;
  border-radius: 999px;
  background: var(--sc-border);
  overflow: hidden;
}

.fd-prog-overall-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-accent);
}

.fd-ms-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fd-ms-row {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 9px;
  padding: 9px 12px;
}

.fd-ms-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 12.5px;
}

.fd-ms-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-ms-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--sc-muted);
  white-space: nowrap;
}

.fd-ms-chip {
  padding: 1px 7px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 10.5px;
}

.fd-ms-chip.st-done { color: var(--sc-success); background: color-mix(in srgb, var(--sc-success) 16%, transparent); }
.fd-ms-chip.st-on-track { color: var(--sc-accent); background: var(--sc-accent-soft); }
.fd-ms-chip.st-at-risk { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 16%, transparent); }
.fd-ms-chip.st-delayed { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 16%, transparent); }

.fd-ms-tracks {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fd-gantt {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.fd-gantt-track {
  height: 6px;
  border-radius: 999px;
  background: var(--sc-surface-2);
  overflow: hidden;
}

.fd-gantt-planned {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-border);
}

.fd-gantt-actual {
  height: 100%;
  border-radius: 999px;
  background: var(--sc-accent);
}

.fd-gantt-actual.st-done { background: var(--sc-success); }
.fd-gantt-actual.st-at-risk { background: var(--sc-warning); }
.fd-gantt-actual.st-delayed { background: var(--sc-danger); }

.fd-ms-nums {
  font-size: 11.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.fd-ms-nums span {
  font-weight: 400;
  color: var(--sc-muted);
  font-size: 10.5px;
  margin-left: 3px;
}

.fd-ms-note {
  margin-top: 4px;
  font-size: 11px;
  color: var(--sc-muted);
}

.fd-prog-side {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-side-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
}

.fd-check-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.fd-check-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  line-height: 1.48;
}

/* Risk Matrix Layout */
.fd-risk-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 214px 1fr;
  gap: 16px;
}

.fd-risk-summary {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.fd-risk-legend {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 12px;
}

.fd-risk-legend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fd-risk-swatch {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  margin-right: 7px;
}

.fd-risk-cards {
  display: flex;
  flex-direction: column;
  gap: 9px;
  overflow: hidden;
}

.fd-risk-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-left: 3.5px solid var(--sc-accent);
  border-radius: 10px;
  padding: 10px 13px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fd-risk-card.sev-P0 { border-left-color: var(--sc-danger); }
.fd-risk-card.sev-P1 { border-left-color: var(--sc-warning); }

.fd-risk-card-top {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
}

.fd-sev-pill {
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 6px;
}

.fd-sev-pill.sev-P0 { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 18%, transparent); }
.fd-sev-pill.sev-P1 { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 18%, transparent); }
.fd-sev-pill.sev-P2 { color: var(--sc-accent); background: var(--sc-accent-soft); }

.fd-tag {
  font-size: 10.5px;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--sc-surface-2);
  color: var(--sc-muted);
}

.fd-risk-title {
  flex: 1;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fd-risk-detail {
  font-size: 11.5px;
  line-height: 1.45;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.fd-risk-detail span {
  color: var(--sc-muted);
}

.fd-risk-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--sc-muted);
}

.fd-risk-empty {
  height: 100%;
  border-radius: 12px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  padding: 24px;
}

/* Next Week Plan Layout */
.fd-plan-layout {
  height: 100%;
  display: grid;
  grid-template-columns: 1.38fr 0.92fr;
  gap: 16px;
}

.fd-plan-col,
.fd-esc-col {
  border-radius: 12px;
  padding: 14px 16px;
  border: 1px solid var(--sc-border);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fd-plan-col {
  background: var(--sc-surface);
}

.fd-esc-col {
  background: color-mix(in srgb, var(--sc-accent-soft) 75%, var(--sc-surface));
  border-color: color-mix(in srgb, var(--sc-accent) 34%, var(--sc-border));
}

.fd-plan-item,
.fd-esc-item {
  background: var(--sc-surface-2);
  border: 1px solid var(--sc-border);
  border-radius: 9px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fd-plan-item-top {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 600;
}

.fd-prio-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  white-space: nowrap;
}

.fd-prio-pill.p-high { color: var(--sc-danger); background: color-mix(in srgb, var(--sc-danger) 18%, transparent); }
.fd-prio-pill.p-medium { color: var(--sc-warning); background: color-mix(in srgb, var(--sc-warning) 18%, transparent); }
.fd-prio-pill.p-low { color: var(--sc-accent); background: var(--sc-accent-soft); }

.fd-plan-meta {
  font-size: 11px;
  color: var(--sc-muted);
}

/* Summary Split Layout */
.fd-summary-layout {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fd-split-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.fd-split-card {
  background: var(--sc-surface);
  border: 1px solid var(--sc-border);
  border-radius: 12px;
  padding: 15px 17px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fd-split-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fd-split-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 12.5px;
  line-height: 1.5;
}

.fd-split-num {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--sc-accent-soft);
  color: var(--sc-accent);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fd-ai-callout {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 10px;
  background: var(--sc-accent-soft);
  border: 1px solid color-mix(in srgb, var(--sc-accent) 42%, transparent);
  font-size: 12.5px;
  line-height: 1.5;
}

.fd-ai-badge {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--sc-accent);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.fd-callout-strip {
  padding: 8px 13px;
  border-radius: 8px;
  background: var(--sc-surface);
  border: 1px dashed var(--sc-border);
  font-size: 11.5px;
  color: var(--sc-muted);
}
`;
function useDeckStyles() {
  import_react2.default.useEffect(() => {
    if (typeof document === "undefined") return;
    mountedConsumers += 1;
    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ELEMENT_ID;
      styleEl.setAttribute("data-fyra-deck-ui", "1");
      styleEl.textContent = DECK_UI_STYLES;
      document.head.appendChild(styleEl);
    }
    return () => {
      mountedConsumers = Math.max(0, mountedConsumers - 1);
      if (mountedConsumers === 0) {
        const current = document.getElementById(STYLE_ELEMENT_ID);
        if (current && current.parentNode) {
          current.parentNode.removeChild(current);
        }
      }
    };
  }, []);
}

// packages/deck-ui/src/SlideRenderer.tsx
var VIRTUAL_WIDTH = 960;
function clampPct3(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}
function HealthRadialSvg({ score }) {
  const safe = clampPct3(score);
  const r = 58;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - safe / 100);
  const strokeVar = safe >= 80 ? "var(--sc-success)" : safe >= 60 ? "var(--sc-warning)" : "var(--sc-danger)";
  return /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 152 152", width: "148", height: "148", role: "img", "aria-label": `\u5065\u5EB7\u5EA6\u8BC4\u5206 ${safe} \u5206` }, /* @__PURE__ */ import_react3.default.createElement(
    "circle",
    {
      cx: "76",
      cy: "76",
      r: r + 9,
      fill: "none",
      stroke: "var(--sc-border)",
      strokeWidth: "1",
      strokeDasharray: "3 5",
      opacity: "0.7"
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "circle",
    {
      cx: "76",
      cy: "76",
      r,
      fill: "none",
      stroke: "var(--sc-border)",
      strokeWidth: "11"
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "circle",
    {
      cx: "76",
      cy: "76",
      r,
      fill: "none",
      stroke: strokeVar,
      strokeWidth: "11",
      strokeLinecap: "round",
      strokeDasharray: circumference.toFixed(2),
      strokeDashoffset: offset.toFixed(2),
      transform: "rotate(-90 76 76)",
      style: { transition: "stroke-dashoffset 420ms cubic-bezier(0.16, 1, 0.3, 1)" }
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "text",
    {
      x: "76",
      y: "74",
      textAnchor: "middle",
      fill: "var(--sc-ink)",
      fontSize: "38",
      fontWeight: "800",
      style: { fontVariantNumeric: "tabular-nums" }
    },
    safe
  ), /* @__PURE__ */ import_react3.default.createElement("text", { x: "76", y: "96", textAnchor: "middle", fill: "var(--sc-muted)", fontSize: "11.5", fontWeight: "500" }, "/ 100 \u5206"));
}
function RiskDonutSvg({ items }) {
  const p0 = items.filter((i) => i.severity === "P0").length;
  const p1 = items.filter((i) => i.severity === "P1").length;
  const p2 = items.filter((i) => i.severity === "P2").length;
  const total = p0 + p1 + p2;
  const r = 52;
  const c = 2 * Math.PI * r;
  const segments = [
    { key: "P0", count: p0, color: "var(--sc-danger)" },
    { key: "P1", count: p1, color: "var(--sc-warning)" },
    { key: "P2", count: p2, color: "var(--sc-accent)" }
  ].filter((seg) => seg.count > 0);
  let acc = 0;
  return /* @__PURE__ */ import_react3.default.createElement("svg", { viewBox: "0 0 144 144", width: "140", height: "140", role: "img", "aria-label": `\u98CE\u9669\u603B\u6570 ${total}` }, /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "72", cy: "72", r, fill: "none", stroke: "var(--sc-border)", strokeWidth: "14" }), total === 0 ? /* @__PURE__ */ import_react3.default.createElement(
    "circle",
    {
      cx: "72",
      cy: "72",
      r,
      fill: "none",
      stroke: "var(--sc-success)",
      strokeWidth: "14",
      opacity: "0.72"
    }
  ) : segments.map((seg) => {
    const len = seg.count / total * c;
    const rotation = acc / total * 360 - 90;
    acc += seg.count;
    return /* @__PURE__ */ import_react3.default.createElement(
      "circle",
      {
        key: seg.key,
        cx: "72",
        cy: "72",
        r,
        fill: "none",
        stroke: seg.color,
        strokeWidth: "14",
        strokeDasharray: `${len.toFixed(2)} ${(c - len).toFixed(2)}`,
        transform: `rotate(${rotation.toFixed(2)} 72 72)`
      }
    );
  }), /* @__PURE__ */ import_react3.default.createElement(
    "text",
    {
      x: "72",
      y: "71",
      textAnchor: "middle",
      fill: "var(--sc-ink)",
      fontSize: "32",
      fontWeight: "800",
      style: { fontVariantNumeric: "tabular-nums" }
    },
    total
  ), /* @__PURE__ */ import_react3.default.createElement("text", { x: "72", y: "91", textAnchor: "middle", fill: "var(--sc-muted)", fontSize: "11" }, total === 0 ? "\u96F6\u544A\u8B66" : "\u98CE\u9669\u9879"));
}
function CoverMeshSvg() {
  return /* @__PURE__ */ import_react3.default.createElement("svg", { className: "fd-cover-mesh", viewBox: "0 0 420 280", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("defs", null, /* @__PURE__ */ import_react3.default.createElement("linearGradient", { id: "fdMeshGrad", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "0%", stopColor: "var(--sc-accent)", stopOpacity: "0.32" }), /* @__PURE__ */ import_react3.default.createElement("stop", { offset: "100%", stopColor: "var(--sc-accent)", stopOpacity: "0" }))), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "330", cy: "60", r: "145", fill: "url(#fdMeshGrad)" }), /* @__PURE__ */ import_react3.default.createElement(
    "path",
    {
      d: "M 180 28 L 392 28 L 392 210",
      fill: "none",
      stroke: "var(--sc-border)",
      strokeWidth: "1",
      strokeDasharray: "4 4"
    }
  ), /* @__PURE__ */ import_react3.default.createElement("path", { d: "M 378 28 L 392 28 L 392 42", fill: "none", stroke: "var(--sc-accent)", strokeWidth: "2" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "290", cy: "96", r: "52", fill: "none", stroke: "var(--sc-border)", strokeWidth: "1" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "290", cy: "96", r: "88", fill: "none", stroke: "var(--sc-border)", strokeWidth: "1", opacity: "0.55" }));
}
function CheckIconSvg() {
  return /* @__PURE__ */ import_react3.default.createElement("svg", { width: "16", height: "16", viewBox: "0 0 16 16", style: { flexShrink: 0, marginTop: 2 }, "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "8", cy: "8", r: "7", fill: "color-mix(in srgb, var(--sc-success) 20%, transparent)" }), /* @__PURE__ */ import_react3.default.createElement(
    "path",
    {
      d: "M5 8.2 L7.1 10.3 L11.2 5.8",
      fill: "none",
      stroke: "var(--sc-success)",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  ));
}
function CoverSlideView({ slide }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-pill is-accent" }, slide.periodBadge), /* @__PURE__ */ import_react3.default.createElement("span", { className: `fd-pill is-${slide.verdictLevel}` }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-dot" }), slide.verdictLabel)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover-hero" }, /* @__PURE__ */ import_react3.default.createElement("h1", null, slide.title), slide.subtitle ? /* @__PURE__ */ import_react3.default.createElement("p", null, slide.subtitle) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover-meta" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-cover-meta-k" }, "\u6C47\u62A5\u5355\u5143 / \u90E8\u95E8"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-cover-meta-v" }, slide.department || "\u9879\u76EE\u7BA1\u7406\u56E2\u961F")), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-cover-meta-k" }, "\u4E3B\u8BB2 / \u6C47\u62A5\u4EBA"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-cover-meta-v" }, slide.presenter || "\u9879\u76EE\u8D1F\u8D23\u4EBA"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover-highlights" }, slide.highlights.slice(0, 3).map((item, idx) => /* @__PURE__ */ import_react3.default.createElement("div", { key: idx, className: "fd-cover-hl" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-cover-hl-bar" }), /* @__PURE__ */ import_react3.default.createElement("span", null, item)))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-cover-prov" }, slide.dataSourceNote));
}
function KpiGridSlideView({ slide }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-hero" }, /* @__PURE__ */ import_react3.default.createElement(HealthRadialSvg, { score: slide.score }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-score-title" }, slide.scoreLabel), /* @__PURE__ */ import_react3.default.createElement("p", { className: "fd-kpi-summary" }, slide.summary)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-cards" }, slide.metrics.slice(0, 4).map((metric) => {
    const arrow = metric.trend === "up" ? "\u2191" : metric.trend === "down" ? "\u2193" : "\u2192";
    return /* @__PURE__ */ import_react3.default.createElement("div", { key: metric.id, className: `fd-kpi-card tone-${metric.tone}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-card-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-kpi-label" }, metric.label), metric.delta ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-kpi-delta" }, arrow, " ", metric.delta) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-value" }, metric.value, metric.unit ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-kpi-unit" }, metric.unit) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-kpi-target" }, metric.target || "\u9636\u6BB5\u6267\u884C\u8FFD\u8E2A"));
  })));
}
function ProgressTimelineSlideView({ slide }) {
  const statusLabels = {
    done: "\u5DF2\u5B8C\u6210",
    "on-track": "\u6309\u8BA1\u5212",
    "at-risk": "\u6709\u98CE\u9669",
    delayed: "\u5DF2\u6EDE\u540E"
  };
  const overall = clampPct3(slide.overallPercent);
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-main" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-overall" }, /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontSize: 12.5, fontWeight: 600 } }, "\u603B\u4F53\u5F62\u8C61\u8FDB\u5EA6"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-overall-bar" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-overall-fill", style: { width: `${overall}%` } })), /* @__PURE__ */ import_react3.default.createElement("strong", { style: { fontSize: 18, color: "var(--sc-accent)", fontVariantNumeric: "tabular-nums" } }, overall, "%")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ms-list" }, slide.milestones.slice(0, 4).map((ms) => {
    const planned = clampPct3(ms.plannedPercent);
    const actual = clampPct3(ms.actualPercent);
    const delta = actual - planned;
    const deltaStr = delta === 0 ? "\u6301\u5E73" : `${delta > 0 ? "+" : ""}${delta}%`;
    return /* @__PURE__ */ import_react3.default.createElement("div", { key: ms.id, className: "fd-ms-row" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ms-head" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-ms-name" }, ms.name), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-ms-meta" }, /* @__PURE__ */ import_react3.default.createElement("span", null, ms.owner), /* @__PURE__ */ import_react3.default.createElement("span", null, "\xB7"), /* @__PURE__ */ import_react3.default.createElement("span", null, ms.dueDate), /* @__PURE__ */ import_react3.default.createElement("span", { className: `fd-ms-chip st-${ms.status}` }, statusLabels[ms.status] ?? ms.status))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ms-tracks" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-gantt" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-gantt-track", title: `\u8BA1\u5212\u8FDB\u5EA6 ${planned}%` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-gantt-planned", style: { width: `${planned}%` } })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-gantt-track", title: `\u5B9E\u9645\u8FDB\u5EA6 ${actual}%` }, /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: `fd-gantt-actual st-${ms.status}`,
        style: { width: `${actual}%` }
      }
    ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ms-nums" }, actual, "%", /* @__PURE__ */ import_react3.default.createElement("span", null, "\u8BA1\u5212 ", planned, "% (", deltaStr, ")"))), ms.note ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ms-note" }, ms.note) : null);
  }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-prog-side" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "fd-side-title" }, "\u672C\u671F\u5B8C\u6210\u4EAE\u70B9"), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "fd-check-list" }, slide.completedHighlights.slice(0, 5).map((item, idx) => /* @__PURE__ */ import_react3.default.createElement("li", { key: idx }, /* @__PURE__ */ import_react3.default.createElement(CheckIconSvg, null), /* @__PURE__ */ import_react3.default.createElement("span", null, item))))));
}
function RiskMatrixSlideView({ slide }) {
  const p0 = slide.items.filter((i) => i.severity === "P0").length;
  const p1 = slide.items.filter((i) => i.severity === "P1").length;
  const p2 = slide.items.filter((i) => i.severity === "P2").length;
  const statusLabels = {
    open: "\u5F85\u5904\u7F6E",
    mitigating: "\u7F13\u89E3\u4E2D",
    closed: "\u5DF2\u95ED\u73AF"
  };
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-summary" }, /* @__PURE__ */ import_react3.default.createElement(RiskDonutSvg, { items: slide.items }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-legend" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-risk-swatch", style: { background: "var(--sc-danger)" } }), "P0 \u963B\u65AD"), /* @__PURE__ */ import_react3.default.createElement("strong", null, p0)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-risk-swatch", style: { background: "var(--sc-warning)" } }), "P1 \u5173\u6CE8"), /* @__PURE__ */ import_react3.default.createElement("strong", null, p1)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-legend-row" }, /* @__PURE__ */ import_react3.default.createElement("span", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-risk-swatch", style: { background: "var(--sc-accent)" } }), "P2 \u5E38\u89C4"), /* @__PURE__ */ import_react3.default.createElement("strong", null, p2)))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-cards" }, slide.items.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-empty" }, /* @__PURE__ */ import_react3.default.createElement("svg", { width: "42", height: "42", viewBox: "0 0 42 42", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement(
    "path",
    {
      d: "M21 4 L35 10 V20 C35 29 29 35 21 38 C13 35 7 29 7 20 V10 Z",
      fill: "color-mix(in srgb, var(--sc-success) 16%, transparent)",
      stroke: "var(--sc-success)",
      strokeWidth: "2"
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    "path",
    {
      d: "M15 21.5 L19.2 25.7 L27.5 16.8",
      fill: "none",
      stroke: "var(--sc-success)",
      strokeWidth: "2.4",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  )), /* @__PURE__ */ import_react3.default.createElement("strong", { style: { fontSize: 15 } }, "\u5F53\u524D\u65E0\u672A\u95ED\u73AF\u98CE\u9669\u9879"), /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontSize: 12, color: "var(--sc-muted)" } }, "\u6240\u6709\u5DE5\u4F5C\u53F0\u9884\u8B66\u5747\u5DF2\u6E05\u96F6\uFF1B\u5982\u6709\u7EBF\u4E0B\u98CE\u9669\uFF0C\u53EF\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u6DFB\u52A0\u3002")) : slide.items.slice(0, 4).map((item) => /* @__PURE__ */ import_react3.default.createElement("div", { key: item.id, className: `fd-risk-card sev-${item.severity}` }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-card-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: `fd-sev-pill sev-${item.severity}` }, item.severity), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-tag" }, item.domain), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-risk-title" }, item.title), /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-tag" }, statusLabels[item.status] ?? item.status)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-detail" }, item.impact ? /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u5F71\u54CD\uFF1A"), item.impact) : null, item.mitigation ? /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u63AA\u65BD\uFF1A"), item.mitigation) : null), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-risk-foot" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u8D23\u4EFB\u4EBA\uFF1A", item.owner), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u76EE\u6807\u95ED\u73AF\uFF1A", item.dueDate))))));
}
function NextWeekPlanSlideView({ slide }) {
  const prioMap = { high: "\u9AD8\u4F18", medium: "\u4E2D\u4F18", low: "\u5E38\u89C4" };
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-col" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "fd-side-title" }, "\u4E0B\u5468\u91CD\u70B9\u63A8\u8FDB\u4E8B\u9879"), slide.priorities.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-meta" }, "\u6682\u65E0\u6392\u671F\u4EFB\u52A1\uFF0C\u53EF\u5728\u53F3\u4FA7\u7F16\u8F91\u5668\u6DFB\u52A0\u3002") : slide.priorities.slice(0, 4).map((prio) => /* @__PURE__ */ import_react3.default.createElement("div", { key: prio.id, className: "fd-plan-item" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-item-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: `fd-prio-pill p-${prio.priority}` }, prioMap[prio.priority] ?? prio.priority), /* @__PURE__ */ import_react3.default.createElement("span", null, prio.title)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-meta" }, "\u4EA4\u4ED8\u7269\uFF1A", prio.deliverable, " \xB7 ", prio.owner, " \xB7 ", prio.targetDate)))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-esc-col" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "fd-side-title" }, "\u9700\u51B3\u7B56 / \u534F\u8C03\u4E8B\u9879"), slide.escalations.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-meta" }, "\u672C\u671F\u65E0\u8DE8\u90E8\u95E8\u5347\u7EA7\u534F\u8C03\u4E8B\u9879\u3002") : slide.escalations.slice(0, 3).map((esc) => /* @__PURE__ */ import_react3.default.createElement("div", { key: esc.id, className: "fd-esc-item" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-item-top" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: `fd-prio-pill ${esc.urgency === "urgent" ? "p-high" : "p-medium"}` }, esc.urgency === "urgent" ? "\u7D27\u6025\u534F\u8C03" : "\u5E38\u89C4\u534F\u8C03"), /* @__PURE__ */ import_react3.default.createElement("span", null, esc.title)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-meta" }, "\u9700\u914D\u5408\u65B9\uFF1A", esc.needFrom), esc.context ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-plan-meta" }, esc.context) : null))));
}
function SummarySplitSlideView({ slide }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-summary-layout" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-split-grid" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-split-card" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "fd-side-title" }, slide.leftTitle), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "fd-split-list" }, slide.leftPoints.slice(0, 4).map((point, idx) => /* @__PURE__ */ import_react3.default.createElement("li", { key: idx }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-split-num" }, idx + 1), /* @__PURE__ */ import_react3.default.createElement("span", null, point))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-split-card" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "fd-side-title" }, slide.rightTitle), /* @__PURE__ */ import_react3.default.createElement("ul", { className: "fd-split-list" }, slide.rightPoints.slice(0, 4).map((point, idx) => /* @__PURE__ */ import_react3.default.createElement("li", { key: idx }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-split-num" }, idx + 1), /* @__PURE__ */ import_react3.default.createElement("span", null, point)))))), slide.aiObservation ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-ai-callout" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-ai-badge" }, "\u2726 AI \u54E8\u5175\u6D1E\u5BDF"), /* @__PURE__ */ import_react3.default.createElement("span", null, slide.aiObservation)) : null, slide.callout ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-callout-strip" }, slide.callout) : null);
}
function SlideRenderer({
  slide,
  theme,
  slideIndex,
  totalSlides,
  deck,
  interactive = true,
  className
}) {
  useDeckStyles();
  const wrapperRef = import_react3.default.useRef(null);
  const [scale, setScale] = import_react3.default.useState(1);
  import_react3.default.useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH);
      }
    };
    updateScale();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);
  let bodyNode = null;
  switch (slide.type) {
    case "cover":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(CoverSlideView, { slide });
      break;
    case "kpi-grid":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(KpiGridSlideView, { slide });
      break;
    case "progress-timeline":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(ProgressTimelineSlideView, { slide });
      break;
    case "risk-matrix":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(RiskMatrixSlideView, { slide });
      break;
    case "next-week-plan":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(NextWeekPlanSlideView, { slide });
      break;
    case "summary-split":
      bodyNode = /* @__PURE__ */ import_react3.default.createElement(SummarySplitSlideView, { slide });
      break;
  }
  const provenanceLabel = deck ? PROVENANCE_MODE_META[deck.provenance.mode].shortLabel : "FyraDeck";
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      ref: wrapperRef,
      className: `fd-slide-scaler${interactive ? " is-interactive" : ""}${className ? ` ${className}` : ""}`
    },
    /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        className: "fd-slide-stage",
        "data-deck-theme": theme,
        style: { transform: `scale(${scale})` }
      },
      slide.type === "cover" ? /* @__PURE__ */ import_react3.default.createElement(CoverMeshSvg, null) : null,
      slide.type !== "cover" ? /* @__PURE__ */ import_react3.default.createElement("header", { className: "fd-sc-header" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "fd-sc-title" }, slide.title), slide.subtitle ? /* @__PURE__ */ import_react3.default.createElement("p", { className: "fd-sc-sub" }, slide.subtitle) : null), deck?.period ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "fd-sc-period" }, deck.period) : null) : null,
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "fd-sc-body" }, bodyNode),
      /* @__PURE__ */ import_react3.default.createElement("footer", { className: "fd-sc-footer" }, /* @__PURE__ */ import_react3.default.createElement("span", null, deck?.workspaceName ?? "FyraX \u5DE5\u7A0B\u534F\u540C", " \xB7 ", provenanceLabel), /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontVariantNumeric: "tabular-nums" } }, slideIndex + 1, " / ", totalSlides))
    )
  );
}

// packages/deck-ui/src/DeckStudio.tsx
function isEditableElement(target) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return target.closest('[contenteditable="true"]') !== null;
}
function sanitizeFileName(raw) {
  const cleaned = raw.replace(/[<>:"/\\|?*\x00-\x1f]/g, "-").trim();
  return cleaned.length > 0 ? cleaned.slice(0, 72) : "fyra-deck";
}
function downloadBlob(content, mimeType, filename) {
  if (typeof document === "undefined" || typeof URL === "undefined") return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function openPrintWindow(html) {
  if (typeof window === "undefined") return false;
  const win = window.open("", "_blank", "noopener,noreferrer");
  if (!win) return false;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  window.setTimeout(() => {
    try {
      win.print();
    } catch {
    }
  }, 260);
  return true;
}
function cloneSlideWithNewId(slide) {
  const copy = JSON.parse(JSON.stringify(slide));
  copy.id = `${slide.type}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  copy.title = `${slide.title} (\u526F\u672C)`;
  return copy;
}
function DeckStudio({
  decks,
  activeDeckId,
  onSelectDeck,
  onChangeDeck,
  onCreateDeck,
  onDeleteDeck,
  onSyncWorkbench,
  syncing = false,
  onAiPolish,
  aiPolishing = false,
  onExportHtml,
  onExportMarkdown,
  statusBanner,
  className
}) {
  useDeckStyles();
  const [internalDeckId, setInternalDeckId] = import_react4.default.useState(decks[0]?.id);
  const resolvedDeckId = activeDeckId ?? internalDeckId ?? decks[0]?.id;
  const activeDeck = decks.find((d) => d.id === resolvedDeckId) ?? decks[0] ?? null;
  const [slideIndex, setSlideIndex] = import_react4.default.useState(0);
  const [filmstripOpen, setFilmstripOpen] = import_react4.default.useState(true);
  const [editorOpen, setEditorOpen] = import_react4.default.useState(false);
  const [notesOpen, setNotesOpen] = import_react4.default.useState(false);
  const [presentMode, setPresentMode] = import_react4.default.useState(false);
  const [presentNotesOpen, setPresentNotesOpen] = import_react4.default.useState(false);
  const [openMenu, setOpenMenu] = import_react4.default.useState(null);
  const [toast, setToast] = import_react4.default.useState(null);
  const [promptPreview, setPromptPreview] = import_react4.default.useState(null);
  const presentRef = import_react4.default.useRef(null);
  const toastTimerRef = import_react4.default.useRef(null);
  const showToast = import_react4.default.useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);
  import_react4.default.useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);
  const slideCount = activeDeck?.slides.length ?? 0;
  import_react4.default.useEffect(() => {
    if (slideCount === 0) {
      setSlideIndex(0);
    } else if (slideIndex >= slideCount) {
      setSlideIndex(slideCount - 1);
    }
  }, [activeDeck?.id, slideCount, slideIndex]);
  import_react4.default.useEffect(() => {
    if (!openMenu) return;
    const handlePointer = (ev) => {
      const target = ev.target;
      if (!target || !target.closest(".fd-popover-wrap")) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handlePointer);
    return () => document.removeEventListener("mousedown", handlePointer);
  }, [openMenu]);
  import_react4.default.useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && presentMode) {
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, [presentMode]);
  const enterPresentMode = import_react4.default.useCallback(() => {
    setOpenMenu(null);
    setPresentMode(true);
    window.setTimeout(() => {
      const el = presentRef.current;
      if (el && typeof el.requestFullscreen === "function") {
        el.requestFullscreen().catch(() => {
        });
      }
    }, 10);
  }, []);
  const exitPresentMode = import_react4.default.useCallback(() => {
    setPresentMode(false);
    setPresentNotesOpen(false);
    if (typeof document !== "undefined" && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {
      });
    }
  }, []);
  const goPrev = import_react4.default.useCallback(() => {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  }, []);
  const goNext = import_react4.default.useCallback(() => {
    setSlideIndex((prev) => Math.min(Math.max(0, slideCount - 1), prev + 1));
  }, [slideCount]);
  import_react4.default.useEffect(() => {
    const handleKeyDown = (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (isEditableElement(ev.target)) return;
      if (promptPreview !== null) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          setPromptPreview(null);
        }
        return;
      }
      if (ev.key === "ArrowRight" || ev.key === " " || ev.key === "PageDown") {
        ev.preventDefault();
        goNext();
      } else if (ev.key === "ArrowLeft" || ev.key === "PageUp") {
        ev.preventDefault();
        goPrev();
      } else if (ev.key === "Home") {
        ev.preventDefault();
        setSlideIndex(0);
      } else if (ev.key === "End") {
        ev.preventDefault();
        setSlideIndex(Math.max(0, slideCount - 1));
      } else if (ev.key === "f" || ev.key === "F") {
        ev.preventDefault();
        if (presentMode) exitPresentMode();
        else enterPresentMode();
      } else if (ev.key === "n" || ev.key === "N") {
        ev.preventDefault();
        if (presentMode) setPresentNotesOpen((v) => !v);
        else setNotesOpen((v) => !v);
      } else if (ev.key === "Escape") {
        if (presentMode) {
          ev.preventDefault();
          exitPresentMode();
        } else if (openMenu) {
          setOpenMenu(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enterPresentMode, exitPresentMode, goNext, goPrev, openMenu, presentMode, promptPreview, slideCount]);
  if (!activeDeck) {
    return /* @__PURE__ */ import_react4.default.createElement("div", { className: `fyra-deck-studio${className ? ` ${className}` : ""}` }, /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: 24
        }
      },
      /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u5C1A\u672A\u521B\u5EFA\u6C47\u62A5\u6F14\u793A\u6587\u7A3F"),
      onCreateDeck ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "fd-btn is-primary", onClick: onCreateDeck }, "+ \u521B\u5EFA\u7B2C\u4E00\u4EFD\u6C47\u62A5 PPT") : null
    ));
  }
  const activeSlide = activeDeck.slides[slideIndex] ?? activeDeck.slides[0];
  const selectDeck = (deckId) => {
    setInternalDeckId(deckId);
    setSlideIndex(0);
    setOpenMenu(null);
    onSelectDeck?.(deckId);
  };
  const updateSlideAt = (idx, nextSlide) => {
    const slides = activeDeck.slides.map((s, i) => i === idx ? nextSlide : s);
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const handleThemeChange = (theme) => {
    onChangeDeck({
      ...activeDeck,
      theme,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const handleAddSlide = (kind) => {
    const fresh = createEmptySlide(kind);
    const insertAt = Math.min(activeDeck.slides.length, slideIndex + 1);
    const slides = [
      ...activeDeck.slides.slice(0, insertAt),
      fresh,
      ...activeDeck.slides.slice(insertAt)
    ];
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    setSlideIndex(insertAt);
    setOpenMenu(null);
    showToast(`\u5DF2\u6DFB\u52A0\u300C${SLIDE_KIND_META[kind].label}\u300D`);
  };
  const handleMoveSlide = (idx, direction) => {
    const target = idx + direction;
    if (target < 0 || target >= activeDeck.slides.length) return;
    const slides = [...activeDeck.slides];
    const [moved] = slides.splice(idx, 1);
    slides.splice(target, 0, moved);
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (slideIndex === idx) setSlideIndex(target);
    else if (slideIndex === target) setSlideIndex(idx);
  };
  const handleDuplicateSlide = (idx) => {
    const source = activeDeck.slides[idx];
    if (!source) return;
    const duplicated = cloneSlideWithNewId(source);
    const slides = [
      ...activeDeck.slides.slice(0, idx + 1),
      duplicated,
      ...activeDeck.slides.slice(idx + 1)
    ];
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    setSlideIndex(idx + 1);
    showToast("\u5DF2\u590D\u5236\u5F53\u524D\u5E7B\u706F\u7247");
  };
  const handleDeleteSlide = (idx) => {
    if (activeDeck.slides.length <= 1) {
      showToast("\u81F3\u5C11\u4FDD\u7559 1 \u9875\u5E7B\u706F\u7247");
      return;
    }
    const slides = activeDeck.slides.filter((_, i) => i !== idx);
    onChangeDeck({
      ...activeDeck,
      slides,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (slideIndex >= slides.length) {
      setSlideIndex(slides.length - 1);
    }
  };
  const handleAiPolishTrigger = async (scope) => {
    setOpenMenu(null);
    const targetSlideId = scope === "slide" ? activeSlide?.id : void 0;
    const prompt = buildAiPolishPrompt(activeDeck, targetSlideId);
    if (onAiPolish) {
      await onAiPolish(activeDeck, targetSlideId, prompt);
      return;
    }
    setPromptPreview(prompt);
  };
  const handleExportHtml = () => {
    setOpenMenu(null);
    const html = exportDeckToHtml(activeDeck);
    if (onExportHtml) {
      onExportHtml(activeDeck, html);
    } else {
      downloadBlob(html, "text/html;charset=utf-8", `${sanitizeFileName(activeDeck.title)}.html`);
    }
    showToast("\u5DF2\u5BFC\u51FA\u72EC\u7ACB\u79BB\u7EBF HTML \u6F14\u793A\u5305");
  };
  const handlePrintPdf = () => {
    setOpenMenu(null);
    const html = exportDeckToHtml(activeDeck);
    const opened = openPrintWindow(html);
    if (!opened) {
      downloadBlob(html, "text/html;charset=utf-8", `${sanitizeFileName(activeDeck.title)}.html`);
      showToast("\u5F39\u7A97\u88AB\u62E6\u622A\uFF0C\u5DF2\u6539\u4E3A\u4E0B\u8F7D\u79BB\u7EBF HTML\uFF0C\u6253\u5F00\u540E\u70B9\u51FB\u201C\u6253\u5370 PDF\u201D\u5373\u53EF");
    } else {
      showToast("\u5DF2\u6253\u5F00 A4 \u6A2A\u7248 PDF \u6253\u5370\u9884\u89C8");
    }
  };
  const handleCopyMarkdown = async () => {
    setOpenMenu(null);
    const md = exportDeckToMarkdown(activeDeck);
    if (onExportMarkdown) {
      onExportMarkdown(activeDeck, md);
    }
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(md);
        showToast("\u5DF2\u590D\u5236 Markdown \u7B80\u62A5\u5230\u526A\u8D34\u677F");
        return;
      }
    } catch {
    }
    downloadBlob(md, "text/markdown;charset=utf-8", `${sanitizeFileName(activeDeck.title)}.md`);
    showToast("\u5DF2\u4E0B\u8F7D Markdown \u7B80\u62A5\u6587\u4EF6");
  };
  const provenanceMeta = PROVENANCE_MODE_META[activeDeck.provenance.mode];
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: `fyra-deck-studio${className ? ` ${className}` : ""}` }, /* @__PURE__ */ import_react4.default.createElement("header", { className: "fd-toolbar" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-toolbar-group" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `fd-btn is-icon${filmstripOpen ? " is-active" : ""}`,
      title: filmstripOpen ? "\u6536\u8D77\u7F29\u7565\u56FE\u680F" : "\u5C55\u5F00\u7F29\u7565\u56FE\u680F",
      "aria-label": "\u5207\u6362\u7F29\u7565\u56FE\u680F",
      onClick: () => setFilmstripOpen((v) => !v)
    },
    "\u2630"
  ), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-btn fd-deck-trigger",
      onClick: () => setOpenMenu((m) => m === "library" ? null : "library"),
      title: activeDeck.title
    },
    /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-deck-trigger-label" }, activeDeck.title),
    /* @__PURE__ */ import_react4.default.createElement("span", { style: { opacity: 0.65, fontSize: 10 } }, "\u25BE")
  ), openMenu === "library" ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover", role: "menu" }, decks.map((deck) => /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      key: deck.id,
      style: { display: "flex", alignItems: "center", gap: 4 }
    },
    /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: `fd-popover-item${deck.id === activeDeck.id ? " is-selected" : ""}`,
        onClick: () => selectDeck(deck.id)
      },
      /* @__PURE__ */ import_react4.default.createElement("span", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ import_react4.default.createElement("strong", { style: { display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, deck.title), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, deck.period, " \xB7 ", deck.slides.length, " \u9875 \xB7", " ", PROVENANCE_MODE_META[deck.provenance.mode].shortLabel))
    ),
    onDeleteDeck && decks.length > 1 ? /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: "fd-mini-btn is-danger",
        title: "\u5220\u9664\u8FD9\u4EFD\u6587\u7A3F",
        onClick: () => {
          setOpenMenu(null);
          onDeleteDeck(deck.id);
        }
      },
      "\xD7"
    ) : null
  ))) : null), onCreateDeck ? /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "fd-btn", onClick: onCreateDeck }, "+ \u65B0\u5EFA") : null, onSyncWorkbench ? /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-btn",
      disabled: syncing,
      onClick: () => void onSyncWorkbench()
    },
    syncing ? "\u540C\u6B65\u4E2D\u2026" : "\u21BB \u540C\u6B65\u5DE5\u4F5C\u53F0"
  ) : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-toolbar-group" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-segmented", role: "group", "aria-label": "\u6F14\u793A\u4E3B\u9898" }, DECK_THEMES.map((t) => /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      key: t,
      type: "button",
      className: activeDeck.theme === t ? "is-selected" : "",
      title: DECK_THEME_META[t].description,
      onClick: () => handleThemeChange(t)
    },
    DECK_THEME_META[t].label
  ))), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-divider" }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-btn is-ai",
      disabled: aiPolishing,
      onClick: () => setOpenMenu((m) => m === "ai" ? null : "ai")
    },
    aiPolishing ? "\u2726 \u6DA6\u8272\u4E2D\u2026" : "\u2726 AI \u6DA6\u8272"
  ), openMenu === "ai" ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover is-right", role: "menu" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-popover-item",
      onClick: () => void handleAiPolishTrigger("slide")
    },
    /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u6DA6\u8272\u5F53\u524D\u9875"), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, "\u9488\u5BF9\u7B2C ", slideIndex + 1, " \u9875\u63D0\u70BC\u7BA1\u7406\u5C42\u8868\u8FBE\u4E0E\u6F14\u8BB2\u5907\u6CE8"))
  ), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-popover-item",
      onClick: () => void handleAiPolishTrigger("deck")
    },
    /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u6DA6\u8272\u6574\u5957\u6C47\u62A5 (", activeDeck.slides.length, " \u9875)"), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, "\u7EDF\u4E00\u53E3\u5F84\u3001\u5F3A\u5316\u7ED3\u8BBA\u524D\u7F6E\uFF08\u4E25\u7981\u7F16\u9020\u5B9E\u7EE9\u6307\u6807\uFF09"))
  )) : null), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: `fd-btn${editorOpen ? " is-active" : ""}`,
      onClick: () => setEditorOpen((v) => !v)
    },
    "\u270E \u7F16\u8F91"
  ), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-btn",
      onClick: () => setOpenMenu((m) => m === "export" ? null : "export")
    },
    "\u5BFC\u51FA \u25BE"
  ), openMenu === "export" ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover is-right", role: "menu" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "fd-popover-item", onClick: handleExportHtml }, /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u5BFC\u51FA\u79BB\u7EBF HTML \u6F14\u793A\u5305"), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, "\u96F6\u5916\u94FE\u5355\u6587\u4EF6\uFF0C\u652F\u6301\u952E\u76D8\u7FFB\u9875\u4E0E\u5168\u5C4F"))), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "fd-popover-item", onClick: handlePrintPdf }, /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u6253\u5370 / \u5BFC\u51FA PDF (A4 \u6A2A\u7248)"), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, "\u6BCF\u9875\u81EA\u52A8\u5360\u6EE1\u6A2A\u5411\u7EB8\u9762\uFF0C\u77E2\u91CF\u6E05\u6670"))), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-popover-item",
      onClick: () => void handleCopyMarkdown()
    },
    /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u590D\u5236 Markdown \u7B80\u62A5"), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, "\u542B\u7ED3\u6784\u5316\u6307\u6807\u8868\u683C\u4E0E\u6F14\u8BB2\u8005\u5907\u6CE8"))
  )) : null), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", className: "fd-btn is-primary", onClick: enterPresentMode }, "\u25B6 \u653E\u6620 PPT ", /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-kbd" }, "F")))), toast ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-toast", role: "status" }, toast) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-workspace" }, filmstripOpen ? /* @__PURE__ */ import_react4.default.createElement("aside", { className: "fd-filmstrip", "aria-label": "\u5E7B\u706F\u7247\u7F29\u7565\u56FE\u76EE\u5F55" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-filmstrip-header" }, /* @__PURE__ */ import_react4.default.createElement("span", null, "\u5E7B\u706F\u7247 \xB7 ", activeDeck.slides.length, " \u9875"), /* @__PURE__ */ import_react4.default.createElement("span", null, "16:9")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-filmstrip-list" }, activeDeck.slides.map((slide, idx) => /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      key: slide.id,
      className: `fd-thumb-card${idx === slideIndex ? " is-active" : ""}`,
      role: "button",
      tabIndex: 0,
      onClick: () => setSlideIndex(idx),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSlideIndex(idx);
        }
      }
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-thumb-meta" }, /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-thumb-num" }, String(idx + 1).padStart(2, "0")), " ", SLIDE_KIND_META[slide.type].shortLabel), /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        className: "fd-thumb-actions",
        onClick: (e) => e.stopPropagation()
      },
      /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "fd-thumb-act",
          title: "\u4E0A\u79FB",
          disabled: idx === 0,
          onClick: () => handleMoveSlide(idx, -1)
        },
        "\u2191"
      ),
      /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "fd-thumb-act",
          title: "\u4E0B\u79FB",
          disabled: idx === activeDeck.slides.length - 1,
          onClick: () => handleMoveSlide(idx, 1)
        },
        "\u2193"
      ),
      /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "fd-thumb-act",
          title: "\u590D\u5236\u9875",
          onClick: () => handleDuplicateSlide(idx)
        },
        "\u29C9"
      ),
      /* @__PURE__ */ import_react4.default.createElement(
        "button",
        {
          type: "button",
          className: "fd-thumb-act",
          title: "\u5220\u9664\u9875",
          disabled: activeDeck.slides.length <= 1,
          onClick: () => handleDeleteSlide(idx)
        },
        "\xD7"
      )
    )),
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-thumb-preview" }, /* @__PURE__ */ import_react4.default.createElement(
      SlideRenderer,
      {
        slide,
        theme: activeDeck.theme,
        slideIndex: idx,
        totalSlides: activeDeck.slides.length,
        deck: activeDeck,
        interactive: false
      }
    ))
  ))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-filmstrip-footer" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-btn",
      style: { width: "100%" },
      onClick: () => setOpenMenu((m) => m === "add-slide" ? null : "add-slide")
    },
    "+ \u6DFB\u52A0\u9875"
  ), openMenu === "add-slide" ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-popover is-up", role: "menu" }, SLIDE_KINDS.map((kind) => /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      key: kind,
      type: "button",
      className: "fd-popover-item",
      onClick: () => handleAddSlide(kind)
    },
    /* @__PURE__ */ import_react4.default.createElement("span", null, /* @__PURE__ */ import_react4.default.createElement("strong", null, SLIDE_KIND_META[kind].label), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-popover-sub" }, SLIDE_KIND_META[kind].description))
  ))) : null))) : null, /* @__PURE__ */ import_react4.default.createElement("section", { className: "fd-stage-column", "aria-label": "16:9 \u6F14\u793A\u821E\u53F0" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-stage-ribbon" }, /* @__PURE__ */ import_react4.default.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 8, minWidth: 0 } }, /* @__PURE__ */ import_react4.default.createElement("span", { className: `fd-prov-chip mode-${activeDeck.provenance.mode}` }, provenanceMeta.shortLabel), /* @__PURE__ */ import_react4.default.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, statusBanner || activeDeck.provenance.note)), /* @__PURE__ */ import_react4.default.createElement("span", { style: { whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } }, "\u5065\u5EB7\u5EA6 ", activeDeck.healthScore, "/100")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-stage-viewport" }, activeSlide ? /* @__PURE__ */ import_react4.default.createElement("div", { key: activeSlide.id, className: "fd-stage-frame" }, /* @__PURE__ */ import_react4.default.createElement(
    SlideRenderer,
    {
      slide: activeSlide,
      theme: activeDeck.theme,
      slideIndex,
      totalSlides: activeDeck.slides.length,
      deck: activeDeck,
      interactive: true
    }
  )) : null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-stage-pill", role: "toolbar", "aria-label": "\u7FFB\u9875\u4E0E\u89C6\u56FE\u63A7\u5236" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      disabled: slideIndex <= 0,
      onClick: goPrev,
      title: "\u4E0A\u4E00\u9875 (\u2190)"
    },
    "\u2190"
  ), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-stage-counter" }, slideIndex + 1, " / ", activeDeck.slides.length), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      disabled: slideIndex >= activeDeck.slides.length - 1,
      onClick: goNext,
      title: "\u4E0B\u4E00\u9875 (\u2192 / \u7A7A\u683C)"
    },
    "\u2192"
  ), /* @__PURE__ */ import_react4.default.createElement("span", { className: "fd-divider" }), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: notesOpen ? "is-on" : "",
      onClick: () => setNotesOpen((v) => !v),
      title: "\u6F14\u8BB2\u8005\u5907\u6CE8 (N)"
    },
    "\u5907\u6CE8"
  ), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: enterPresentMode, title: "\u5168\u5C4F\u653E\u6620 (F)" }, "\u5168\u5C4F"))), notesOpen && activeSlide ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-notes-bar" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-notes-bar-head" }, /* @__PURE__ */ import_react4.default.createElement("span", null, "\u6F14\u8BB2\u8005\u5907\u6CE8 \xB7 \u7B2C ", slideIndex + 1, " \u9875"), /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "fd-mini-btn",
      onClick: () => setNotesOpen(false)
    },
    "\u6536\u8D77"
  )), /* @__PURE__ */ import_react4.default.createElement(
    "textarea",
    {
      value: activeSlide.notes ?? "",
      placeholder: "\u5728\u6B64\u8BB0\u5F55\u672C\u9875\u5BA3\u8BB2\u53E3\u64AD\u8981\u70B9\uFF0C\u6309 F \u8FDB\u5165\u653E\u6620\u6A21\u5F0F\u540E\u6309 N \u53EF\u968F\u65F6\u547C\u51FA\u67E5\u770B\u2026",
      onChange: (e) => updateSlideAt(slideIndex, { ...activeSlide, notes: e.target.value })
    }
  )) : null), editorOpen && activeSlide ? /* @__PURE__ */ import_react4.default.createElement(
    SlideEditorDrawer,
    {
      deck: activeDeck,
      slide: activeSlide,
      onChangeDeck,
      onChangeSlide: (nextSlide) => updateSlideAt(slideIndex, nextSlide),
      onClose: () => setEditorOpen(false)
    }
  ) : null), promptPreview !== null ? /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      className: "fd-modal-backdrop",
      onClick: () => setPromptPreview(null),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "AI \u6DA6\u8272\u63D0\u793A\u8BCD"
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-modal", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-modal-head" }, /* @__PURE__ */ import_react4.default.createElement("span", null, "\u2726 AI \u6DA6\u8272\u63D0\u793A\u8BCD\uFF08\u96F6\u5BC6\u94A5\u5B89\u5168\u8FC7\u6EE4\uFF09"), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: "fd-mini-btn",
        onClick: () => setPromptPreview(null)
      },
      "\u5173\u95ED"
    )), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-modal-body" }, /* @__PURE__ */ import_react4.default.createElement("pre", null, promptPreview)), /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-modal-foot" }, /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: "fd-btn",
        onClick: () => setPromptPreview(null)
      },
      "\u5173\u95ED"
    ), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        className: "fd-btn is-primary",
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(promptPreview);
            showToast("\u5DF2\u590D\u5236 AI \u6DA6\u8272\u63D0\u793A\u8BCD\uFF0C\u53EF\u7C98\u8D34\u53D1\u9001\u7ED9 FyraX AI \u52A9\u7406");
          } catch {
            showToast("\u8BF7\u624B\u52A8\u5168\u9009\u590D\u5236\u63D0\u793A\u8BCD\u5185\u5BB9");
          }
          setPromptPreview(null);
        }
      },
      "\u590D\u5236\u63D0\u793A\u8BCD"
    )))
  ) : null, presentMode && activeSlide ? /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      ref: presentRef,
      className: "fyra-deck-present",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "\u5168\u5C4F\u653E\u6620\u6A21\u5F0F"
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-present-stage" }, /* @__PURE__ */ import_react4.default.createElement(
      SlideRenderer,
      {
        slide: activeSlide,
        theme: activeDeck.theme,
        slideIndex,
        totalSlides: activeDeck.slides.length,
        deck: activeDeck,
        interactive: false
      }
    )),
    presentNotesOpen ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-present-notes" }, /* @__PURE__ */ import_react4.default.createElement("strong", null, "\u6F14\u8BB2\u8005\u5907\u6CE8\uFF1A"), activeSlide.notes && activeSlide.notes.trim().length > 0 ? activeSlide.notes : "\u672C\u9875\u6682\u65E0\u6F14\u8BB2\u8005\u5907\u6CE8\u3002") : null,
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "fd-present-hud" }, /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", disabled: slideIndex <= 0, onClick: goPrev }, "\u2190 \u4E0A\u4E00\u9875"), /* @__PURE__ */ import_react4.default.createElement("span", { style: { padding: "0 6px", fontVariantNumeric: "tabular-nums" } }, slideIndex + 1, " / ", activeDeck.slides.length), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        disabled: slideIndex >= activeDeck.slides.length - 1,
        onClick: goNext
      },
      "\u4E0B\u4E00\u9875 \u2192"
    ), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        onClick: () => setPresentNotesOpen((v) => !v)
      },
      "\u5907\u6CE8 (N)"
    ), /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", onClick: exitPresentMode }, "\u9000\u51FA (Esc)")),
    /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        className: "fd-present-progress",
        style: {
          width: `${((slideIndex + 1) / Math.max(1, activeDeck.slides.length) * 100).toFixed(2)}%`
        }
      }
    )
  ) : null);
}

// plugins/engineering-weekly-report/src/client/index.tsx
var PLUGIN_NAME = "@bimcc/fyra-plugin-weekly-report";
var PANEL_ID = "fyra-scenario:weekly-report";
var STORAGE_KEY = "fyrax:weekly-report:decks:v1";
var API_BASE = "/api/fyra-weekly-report";
var LOCALE_NS = "bimccWeeklyReport";
var FETCH_TIMEOUT_MS = 4e3;
var AUTOSAVE_DEBOUNCE_MS = 450;
var LOCALE_ZH = {
  "sidebar.title": "\u5DE5\u7A0B\u5468\u62A5",
  "sidebar.tooltip": "\u6253\u5F00\u5DE5\u7A0B\u5468\u62A5 PPT \u6C47\u62A5\u6F14\u64AD\u5BA4",
  "status.loadedHost": "\u5DF2\u8FDE\u63A5\u672C\u5730\u5468\u62A5\u5B58\u50A8\u670D\u52A1",
  "status.loadedLocal": "\u79BB\u7EBF\u672C\u5730\u6A21\u5F0F\uFF08\u81EA\u52A8\u4FDD\u5B58\u81F3\u6D4F\u89C8\u5668\u5DE5\u4F5C\u533A\uFF09",
  "status.syncedLive": "\u5DF2\u540C\u6B65\u5DE5\u4F5C\u53F0\u5B9E\u7EE9\u6570\u636E\uFF0C\u672A\u63A5\u5165\u7EF4\u5EA6\u4FDD\u6301\u53EF\u7F16\u8F91\u6807\u6CE8",
  "status.syncedDraft": "\u5DF2\u540C\u6B65\u5DE5\u4F5C\u7A7A\u95F4\u4FE1\u606F\uFF08\u672A\u62C9\u53D6\u5230\u5B9E\u65F6\u5F85\u529E/\u9884\u8B66\u63A5\u53E3\uFF0C\u4FDD\u7559\u53EF\u7F16\u8F91\u6A21\u677F\u8349\u7A3F\uFF09",
  "status.aiDispatched": "\u5DF2\u5C06\u6DA6\u8272\u63D0\u793A\u8BCD\u53D1\u9001\u81F3 FyraX AI \u52A9\u624B\uFF0C\u8BF7\u67E5\u770B\u5BF9\u8BDD\u4FA7\u680F\u6216\u7C98\u8D34\u4F7F\u7528",
  "status.createdDeck": "\u5DF2\u521B\u5EFA\u672C\u5468\u5DE5\u7A0B\u5468\u62A5\u6F14\u793A\u6587\u7A3F",
  "status.saved": "\u5DF2\u81EA\u52A8\u4FDD\u5B58",
  "status.deletedDeck": "\u5DF2\u5220\u9664\u9009\u5B9A\u5468\u62A5\u6587\u7A3F"
};
var LOCALE_EN = {
  "sidebar.title": "Weekly Report",
  "sidebar.tooltip": "Open Engineering Weekly Report PPT Studio",
  "status.loadedHost": "Connected to local profile deck storage",
  "status.loadedLocal": "Offline local mode (auto-saved to browser workspace)",
  "status.syncedLive": "Synced live workbench signals; unlinked dimensions remain editable",
  "status.syncedDraft": "Synced workspace identity (no live workbench feed available; kept as editable template draft)",
  "status.aiDispatched": "Polish prompt sent to FyraX AI Assistant (also copied to clipboard as fallback)",
  "status.createdDeck": "Created new weekly engineering report deck",
  "status.saved": "Auto-saved",
  "status.deletedDeck": "Deleted selected weekly report deck"
};
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readStringField(obj, keys) {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === "string" && val.trim().length > 0) return val.trim();
  }
  return void 0;
}
function readNumberField(obj, keys) {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === "number" && Number.isFinite(val)) return val;
  }
  return void 0;
}
function isSafeHttpOrigin(raw) {
  if (typeof raw !== "string" || raw.trim().length === 0) return false;
  try {
    const parsed = new URL(raw.trim());
    return (parsed.protocol === "https:" || parsed.protocol === "http:") && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}
async function readFyraxAccountMetadata() {
  if (typeof window === "undefined") return { signedIn: false };
  const account = window.fyraxAccount;
  if (!isRecord(account)) return { signedIn: false };
  let snapshot = void 0;
  try {
    if (typeof account.getSnapshot === "function") {
      snapshot = await Promise.resolve(account.getSnapshot());
    } else if (typeof account.getState === "function") {
      snapshot = await Promise.resolve(account.getState());
    }
  } catch {
    return { signedIn: false };
  }
  if (!isRecord(snapshot)) return { signedIn: false };
  const user = isRecord(snapshot.user) ? snapshot.user : null;
  const activeWorkspaceId = typeof snapshot.activeWorkspaceId === "string" ? snapshot.activeWorkspaceId : null;
  const workspaces = Array.isArray(snapshot.workspaces) ? snapshot.workspaces : [];
  let activeWorkspaceName;
  for (const ws of workspaces) {
    if (!isRecord(ws)) continue;
    if (activeWorkspaceId && ws.id === activeWorkspaceId) {
      activeWorkspaceName = readStringField(ws, ["name", "code"]);
      break;
    }
  }
  if (!activeWorkspaceName && isRecord(snapshot.activeWorkspace)) {
    activeWorkspaceName = readStringField(snapshot.activeWorkspace, ["name", "code"]);
  }
  if (!activeWorkspaceName) {
    activeWorkspaceName = readStringField(snapshot, ["workspaceName"]) ?? (user ? readStringField(user, ["tenantName"]) : void 0);
  }
  const userName = (user ? readStringField(user, ["displayName", "username"]) : void 0) ?? readStringField(snapshot, ["userName", "displayName"]);
  const department = (user ? readStringField(user, ["tenantName"]) : void 0) ?? activeWorkspaceName;
  const rawOrigin = readStringField(snapshot, ["origin"]);
  const origin = isSafeHttpOrigin(rawOrigin) ? rawOrigin.replace(/\/+$/, "") : void 0;
  const signedIn = snapshot.status === "signed-in" || Boolean(userName || activeWorkspaceName);
  return {
    signedIn,
    workspaceName: activeWorkspaceName,
    department,
    userName,
    origin
  };
}
async function fetchJsonWithTimeout(url, init = {}, timeoutMs = FETCH_TIMEOUT_MS) {
  if (typeof fetch !== "function") return null;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller && typeof window !== "undefined" ? window.setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, {
      ...init,
      signal: controller ? controller.signal : init.signal
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    if (timer !== null && typeof window !== "undefined") {
      window.clearTimeout(timer);
    }
  }
}
function extractArray(payload, keys) {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) return [];
  for (const key of keys) {
    if (Array.isArray(payload[key])) return payload[key];
  }
  if (isRecord(payload.data)) {
    for (const key of keys) {
      if (Array.isArray(payload.data[key])) return payload.data[key];
    }
  }
  return [];
}
function parseTodos(raw) {
  const items = extractArray(raw, ["todos", "items", "list", "records"]);
  const out = [];
  items.forEach((entry, idx) => {
    if (!isRecord(entry)) return;
    const title = readStringField(entry, ["title", "name", "content", "subject"]);
    if (!title) return;
    out.push({
      id: readStringField(entry, ["id", "taskId"]) ?? `todo-${idx + 1}`,
      title,
      status: readStringField(entry, ["status", "state"]),
      priority: readStringField(entry, ["priority", "level"]),
      owner: readStringField(entry, ["owner", "assignee", "assigneeName", "ownerName"]),
      dueDate: readStringField(entry, ["dueDate", "deadline", "dueAt"]),
      domain: readStringField(entry, ["domain", "category", "module"]),
      plannedPercent: readNumberField(entry, ["plannedPercent", "plannedProgress"]),
      actualPercent: readNumberField(entry, ["actualPercent", "progress", "actualProgress"]),
      deliverable: readStringField(entry, ["deliverable"]),
      note: readStringField(entry, ["note", "description", "summary"])
    });
  });
  return out;
}
function parseNotifications(raw) {
  const items = extractArray(raw, ["notifications", "alerts", "items", "list"]);
  const out = [];
  items.forEach((entry, idx) => {
    if (!isRecord(entry)) return;
    const title = readStringField(entry, ["title", "subject", "message"]);
    if (!title) return;
    out.push({
      id: readStringField(entry, ["id", "notificationId"]) ?? `notif-${idx + 1}`,
      title,
      body: readStringField(entry, ["body", "content", "summary", "description"]),
      level: readStringField(entry, ["level", "severity", "priority"]),
      domain: readStringField(entry, ["domain", "category", "source"]),
      owner: readStringField(entry, ["owner", "senderName", "assignee"]),
      dueDate: readStringField(entry, ["dueDate", "deadline"]),
      createdAt: readStringField(entry, ["createdAt", "timestamp"]),
      read: typeof entry.read === "boolean" ? entry.read : typeof entry.isRead === "boolean" ? entry.isRead : void 0
    });
  });
  return out;
}
function parseSummaryExtras(raw) {
  const root = isRecord(raw) && isRecord(raw.data) ? raw.data : isRecord(raw) ? raw : {};
  const recentRaw = extractArray(root, ["recentItems", "recent", "activities"]);
  const recentItems = [];
  recentRaw.forEach((entry, idx) => {
    if (!isRecord(entry)) return;
    const title = readStringField(entry, ["title", "name"]);
    if (!title) return;
    recentItems.push({
      id: readStringField(entry, ["id"]) ?? `recent-${idx + 1}`,
      title,
      kind: readStringField(entry, ["kind", "type"]),
      updatedAt: readStringField(entry, ["updatedAt", "timestamp"]),
      owner: readStringField(entry, ["owner", "author"]),
      appName: readStringField(entry, ["appName", "source"]),
      summary: readStringField(entry, ["summary", "description"])
    });
  });
  const appsRaw = extractArray(root, ["apps", "applications"]);
  const apps = [];
  appsRaw.forEach((entry, idx) => {
    if (!isRecord(entry)) return;
    const appName = readStringField(entry, ["name", "title"]);
    if (!appName) return;
    apps.push({
      id: readStringField(entry, ["id", "key"]) ?? `app-${idx + 1}`,
      name: appName,
      status: readStringField(entry, ["status", "availability"]),
      category: readStringField(entry, ["category"])
    });
  });
  const metricsSource = isRecord(root.projectMetrics) ? root.projectMetrics : isRecord(root.metrics) ? root.metrics : null;
  let projectMetrics;
  if (metricsSource) {
    const candidate = {
      overallProgressPercent: readNumberField(metricsSource, ["overallProgressPercent", "overallProgress"]),
      plannedProgressPercent: readNumberField(metricsSource, ["plannedProgressPercent", "plannedProgress"]),
      safetyIncidents: readNumberField(metricsSource, ["safetyIncidents"]),
      qualityPassRate: readNumberField(metricsSource, ["qualityPassRate"]),
      costVariancePercent: readNumberField(metricsSource, ["costVariancePercent"]),
      activeMilestones: readNumberField(metricsSource, ["activeMilestones"]),
      completedMilestones: readNumberField(metricsSource, ["completedMilestones"])
    };
    if (Object.values(candidate).some((v) => v !== void 0)) {
      projectMetrics = candidate;
    }
  }
  return {
    recentItems,
    apps,
    projectMetrics,
    todos: parseTodos(root),
    notifications: parseNotifications(root)
  };
}
function readLocalDecks() {
  if (typeof window === "undefined" || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const result = [];
    for (const item of parsed) {
      const check = validateDeck(item);
      result.push(
        check.valid ? check.deck : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: "executive-slate" })
      );
    }
    return result;
  } catch {
    return [];
  }
}
function writeLocalDecks(decks) {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
  } catch {
  }
}
function createInitialDeck(meta) {
  return buildWeeklyReportFromWorkbench({
    pluginId: PLUGIN_NAME,
    theme: "executive-slate",
    workspaceName: meta?.workspaceName,
    department: meta?.department,
    userName: meta?.userName
  });
}
function WeeklyReportSidebarIcon({ size = 18 }) {
  return /* @__PURE__ */ import_react5.default.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      "data-fyrax-weekly-report-icon": ""
    },
    /* @__PURE__ */ import_react5.default.createElement("rect", { x: "3", y: "4", width: "18", height: "12.5", rx: "2.2" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M12 16.5V20.5" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M8.5 20.5H15.5" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M7.5 12.2L10.3 9.4L12.7 11.4L16.5 7.6" }),
    /* @__PURE__ */ import_react5.default.createElement("path", { d: "M14.2 7.6H16.5V9.9" })
  );
}
function WeeklyReportWorkspace() {
  const [decks, setDecks] = import_react5.default.useState(() => {
    const cached = readLocalDecks();
    return cached.length > 0 ? cached : [createInitialDeck()];
  });
  const [activeDeckId, setActiveDeckId] = import_react5.default.useState(() => {
    const cached = readLocalDecks();
    return cached[0]?.id;
  });
  const [syncing, setSyncing] = import_react5.default.useState(false);
  const [aiPolishing, setAiPolishing] = import_react5.default.useState(false);
  const [statusBanner, setStatusBanner] = import_react5.default.useState(null);
  const saveTimerRef = import_react5.default.useRef(null);
  const bannerTimerRef = import_react5.default.useRef(null);
  const hostReachableRef = import_react5.default.useRef(false);
  const setTransientBanner = import_react5.default.useCallback((message, durationMs = 5e3) => {
    setStatusBanner(message);
    if (typeof window === "undefined") return;
    if (bannerTimerRef.current !== null) {
      window.clearTimeout(bannerTimerRef.current);
    }
    bannerTimerRef.current = window.setTimeout(() => {
      setStatusBanner(null);
      bannerTimerRef.current = null;
    }, durationMs);
  }, []);
  import_react5.default.useEffect(() => {
    return () => {
      if (typeof window !== "undefined") {
        if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
        if (bannerTimerRef.current !== null) window.clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);
  import_react5.default.useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      const [meta, hostResp] = await Promise.all([
        readFyraxAccountMetadata(),
        fetchJsonWithTimeout(`${API_BASE}/decks`, { method: "GET" })
      ]);
      if (cancelled) return;
      if (isRecord(hostResp) && Array.isArray(hostResp.decks) && hostResp.decks.length > 0) {
        const normalized = hostResp.decks.map((item) => {
          const check = validateDeck(item);
          return check.valid ? check.deck : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: "executive-slate" });
        });
        hostReachableRef.current = true;
        setDecks(normalized);
        setActiveDeckId((prev) => prev && normalized.some((d) => d.id === prev) ? prev : normalized[0]?.id);
        writeLocalDecks(normalized);
        return;
      }
      if (meta.workspaceName || meta.userName) {
        setDecks((prev) => {
          if (prev.length === 1 && prev[0].provenance.mode === "template-draft" && prev[0].workspaceName === "\u5DE5\u7A0B\u9879\u76EE\u534F\u540C\u5DE5\u4F5C\u7A7A\u95F4") {
            const enriched = createInitialDeck(meta);
            enriched.id = prev[0].id;
            writeLocalDecks([enriched]);
            return [enriched];
          }
          return prev;
        });
      }
    };
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);
  import_react5.default.useEffect(() => {
    if (typeof window === "undefined") return;
    const handleFocus = () => {
      if (!hostReachableRef.current || saveTimerRef.current !== null) return;
      void fetchJsonWithTimeout(`${API_BASE}/decks`, { method: "GET" }).then((hostResp) => {
        if (!isRecord(hostResp) || !Array.isArray(hostResp.decks) || hostResp.decks.length === 0) return;
        const normalized = hostResp.decks.map((item) => {
          const check = validateDeck(item);
          return check.valid ? check.deck : normalizeDeck(item, { pluginId: PLUGIN_NAME, theme: "executive-slate" });
        });
        setDecks(normalized);
        writeLocalDecks(normalized);
      });
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);
  const persistDeckToHost = import_react5.default.useCallback((deck) => {
    void fetchJsonWithTimeout(`${API_BASE}/decks/save`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ deck })
    }).then((resp) => {
      if (isRecord(resp) && resp.ok === true) {
        hostReachableRef.current = true;
      }
    });
  }, []);
  const handleChangeDeck = import_react5.default.useCallback(
    (nextDeck) => {
      setDecks((prev) => {
        const updated = prev.some((d) => d.id === nextDeck.id) ? prev.map((d) => d.id === nextDeck.id ? nextDeck : d) : [nextDeck, ...prev];
        writeLocalDecks(updated);
        return updated;
      });
      if (typeof window !== "undefined") {
        if (saveTimerRef.current !== null) {
          window.clearTimeout(saveTimerRef.current);
        }
        saveTimerRef.current = window.setTimeout(() => {
          saveTimerRef.current = null;
          persistDeckToHost(nextDeck);
        }, AUTOSAVE_DEBOUNCE_MS);
      }
    },
    [persistDeckToHost]
  );
  const handleCreateDeck = import_react5.default.useCallback(() => {
    void readFyraxAccountMetadata().then((meta) => {
      const fresh = createInitialDeck(meta);
      setDecks((prev) => {
        const next = [fresh, ...prev];
        writeLocalDecks(next);
        return next;
      });
      setActiveDeckId(fresh.id);
      persistDeckToHost(fresh);
      setTransientBanner(LOCALE_ZH["status.createdDeck"]);
    });
  }, [persistDeckToHost, setTransientBanner]);
  const handleDeleteDeck = import_react5.default.useCallback(
    (deckId) => {
      setDecks((prev) => {
        const remaining = prev.filter((d) => d.id !== deckId);
        const next = remaining.length > 0 ? remaining : [createInitialDeck()];
        writeLocalDecks(next);
        setActiveDeckId((curr) => curr === deckId ? next[0]?.id : curr);
        return next;
      });
      void fetchJsonWithTimeout(`${API_BASE}/decks/delete`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: deckId })
      });
      setTransientBanner(LOCALE_ZH["status.deletedDeck"]);
    },
    [setTransientBanner]
  );
  const handleSyncWorkbench = import_react5.default.useCallback(async () => {
    setSyncing(true);
    try {
      const meta = await readFyraxAccountMetadata();
      let todos = [];
      let notifications = [];
      let recentItems = [];
      let apps = [];
      let projectMetrics;
      if (meta.origin) {
        const reqInit = { method: "GET", credentials: "include" };
        const [summaryRaw, todosRaw, notifsRaw] = await Promise.all([
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/summary`, reqInit),
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/todos`, reqInit),
          fetchJsonWithTimeout(`${meta.origin}/api/v1/me/workbench/notifications`, reqInit)
        ]);
        const summaryExtras = parseSummaryExtras(summaryRaw);
        todos = parseTodos(todosRaw);
        if (todos.length === 0) todos = summaryExtras.todos;
        notifications = parseNotifications(notifsRaw);
        if (notifications.length === 0) notifications = summaryExtras.notifications;
        recentItems = summaryExtras.recentItems;
        apps = summaryExtras.apps;
        projectMetrics = summaryExtras.projectMetrics;
      }
      const hasLiveSignals = todos.length > 0 || notifications.length > 0 || recentItems.length > 0 || apps.length > 0 || projectMetrics !== void 0;
      const summaryInput = {
        pluginId: PLUGIN_NAME,
        workspaceName: meta.workspaceName,
        department: meta.department,
        userName: meta.userName,
        theme: decks.find((d) => d.id === activeDeckId)?.theme ?? "executive-slate",
        ...hasLiveSignals ? {
          syncedAt: (/* @__PURE__ */ new Date()).toISOString(),
          todos,
          notifications,
          recentItems,
          apps,
          projectMetrics
        } : {}
      };
      const hostResp = await fetchJsonWithTimeout(`${API_BASE}/decks/generate`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(summaryInput)
      });
      let generated;
      if (isRecord(hostResp) && hostResp.ok === true && isRecord(hostResp.deck)) {
        const check = validateDeck(hostResp.deck);
        generated = check.valid ? check.deck : buildWeeklyReportFromWorkbench(summaryInput);
        hostReachableRef.current = true;
      } else {
        generated = buildWeeklyReportFromWorkbench(summaryInput);
        persistDeckToHost(generated);
      }
      setDecks((prev) => {
        const next = [generated, ...prev.filter((d) => d.id !== generated.id)];
        writeLocalDecks(next);
        return next;
      });
      setActiveDeckId(generated.id);
      if (hasLiveSignals) {
        setTransientBanner(
          `\u5DF2\u540C\u6B65\u5DE5\u4F5C\u53F0\u5B9E\u7EE9\uFF1A${todos.length} \u9879\u5F85\u529E\u3001${notifications.length} \u6761\u9884\u8B66\u901A\u77E5\uFF08\u672A\u63A5\u5165\u7EF4\u5EA6\u4FDD\u6301\u53EF\u7F16\u8F91\u6807\u6CE8\uFF09`,
          6500
        );
      } else if (meta.workspaceName || meta.userName) {
        setTransientBanner(
          `\u5DF2\u8BC6\u522B\u5DE5\u4F5C\u7A7A\u95F4\u300C${meta.workspaceName ?? "\u9ED8\u8BA4\u5DE5\u4F5C\u7A7A\u95F4"}\u300D${meta.userName ? `\uFF08${meta.userName}\uFF09` : ""}\uFF0C\u672A\u83B7\u53D6\u5230\u5B9E\u65F6\u5DE5\u4F5C\u53F0\u63A5\u53E3\uFF0C\u5DF2\u751F\u6210\u8BDA\u5B9E\u6807\u6CE8\u7684\u53EF\u7F16\u8F91\u6A21\u677F\u8349\u7A3F`,
          6500
        );
      } else {
        setTransientBanner(LOCALE_ZH["status.syncedDraft"], 6500);
      }
    } finally {
      setSyncing(false);
    }
  }, [activeDeckId, decks, persistDeckToHost, setTransientBanner]);
  const handleAiPolish = import_react5.default.useCallback(
    async (deck, slideId, prebuiltPrompt) => {
      setAiPolishing(true);
      try {
        const prompt = prebuiltPrompt || buildAiPolishPrompt(deck, slideId);
        if (typeof window !== "undefined" && typeof CustomEvent === "function") {
          window.dispatchEvent(
            new CustomEvent("fyrax:activate-ai-assistant", {
              detail: {
                prompt,
                source: "weekly-report",
                deckId: deck.id,
                slideId
              }
            })
          );
        }
        try {
          if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            await navigator.clipboard.writeText(prompt);
          }
        } catch {
        }
        setTransientBanner(LOCALE_ZH["status.aiDispatched"], 6e3);
      } finally {
        setAiPolishing(false);
      }
    },
    [setTransientBanner]
  );
  return /* @__PURE__ */ import_react5.default.createElement("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", minHeight: 0 } }, /* @__PURE__ */ import_react5.default.createElement(
    DeckStudio,
    {
      decks,
      activeDeckId,
      onSelectDeck: setActiveDeckId,
      onChangeDeck: handleChangeDeck,
      onCreateDeck: handleCreateDeck,
      onDeleteDeck: handleDeleteDeck,
      onSyncWorkbench: handleSyncWorkbench,
      syncing,
      onAiPolish: handleAiPolish,
      aiPolishing,
      statusBanner
    }
  ));
}
function registerSlotCleanly(slots, slotName, options, component, disposers) {
  if (!slots) return;
  if (typeof slots.inject === "function" && typeof slots.register === "function") {
    const disposeInject = slots.inject(slotName, () => {
      const disposeReg = slots.register(options, component);
      if (typeof disposeReg === "function") {
        disposers.push(disposeReg);
        return disposeReg;
      }
      return void 0;
    });
    if (typeof disposeInject === "function") {
      disposers.push(disposeInject);
    }
    return;
  }
  if (typeof slots.register === "function") {
    const disposeReg = slots.register(options, component);
    if (typeof disposeReg === "function") {
      disposers.push(disposeReg);
    }
  }
}
function createClientPlugin() {
  return {
    name: PLUGIN_NAME,
    inject: ["slots", "layout", "locale"],
    apply(ctx) {
      const disposers = [];
      let disposed = false;
      const disposeAll = () => {
        if (disposed) return;
        disposed = true;
        while (disposers.length > 0) {
          const fn = disposers.pop();
          if (!fn) continue;
          try {
            fn();
          } catch {
          }
        }
      };
      if (typeof ctx.locale?.register === "function") {
        const dZh = ctx.locale.register(LOCALE_NS, "zh", LOCALE_ZH);
        if (typeof dZh === "function") disposers.push(dZh);
        const dEn = ctx.locale.register(LOCALE_NS, "en", LOCALE_EN);
        if (typeof dEn === "function") disposers.push(dEn);
      }
      const boundT = typeof ctx.locale?.bind === "function" ? ctx.locale.bind(LOCALE_NS) : null;
      const t = (key, fallback) => {
        if (!boundT) return fallback;
        try {
          const resolved = boundT(key);
          return typeof resolved === "string" && resolved.trim().length > 0 && resolved !== key ? resolved : fallback;
        } catch {
          return fallback;
        }
      };
      registerSlotCleanly(
        ctx.slots,
        "sidebar.panellist",
        {
          name: "sidebar.panellist",
          id: PANEL_ID,
          order: -8,
          label: () => t("sidebar.title", "\u5DE5\u7A0B\u5468\u62A5"),
          locale: LOCALE_NS
        },
        WeeklyReportSidebarIcon,
        disposers
      );
      registerSlotCleanly(
        ctx.slots,
        "main",
        {
          name: "main",
          key: PANEL_ID,
          locale: LOCALE_NS
        },
        WeeklyReportWorkspace,
        disposers
      );
      if (typeof ctx.on === "function") {
        ctx.on("dispose", disposeAll);
      }
      return disposeAll;
    }
  };
}
var index_default = createClientPlugin;
    })(require, module, exports);
    return typeof module.exports.createClientPlugin === 'function'
      ? module.exports.createClientPlugin(React)
      : (module.exports.default ?? module.exports);
  },
});
