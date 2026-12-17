// plugins/engineering-weekly-report/src/host/index.ts
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";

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
</script>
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

// plugins/engineering-weekly-report/src/host/index.ts
var name = "bimcc-weekly-report";
var inject = [];
var PLUGIN_PACKAGE_NAME = "@bimcc/fyra-plugin-weekly-report";
var API_PREFIX = "/api/fyra-weekly-report";
var DEFAULT_STORAGE_DIR = ".fyrax/plugins/weekly-report";
var DEFAULT_THEME = "executive-slate";
var DEFAULT_MAX_DECKS = 50;
var MAX_REQUEST_BYTES = 2 * 1024 * 1024;
var FORBIDDEN_KEYS2 = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function isPlainRecord2(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
function containsForbiddenKey(value, seen = /* @__PURE__ */ new Set()) {
  if (typeof value !== "object" || value === null) return false;
  if (seen.has(value)) return true;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      return value.some((item) => containsForbiddenKey(item, seen));
    }
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_KEYS2.has(key)) return true;
      if (containsForbiddenKey(value[key], seen)) return true;
    }
    return false;
  } finally {
    seen.delete(value);
  }
}
function cloneDeck(deck) {
  return JSON.parse(JSON.stringify(deck));
}
function normalizeTheme(theme, fallback) {
  return typeof theme === "string" && DECK_THEMES.includes(theme) ? theme : fallback;
}
function clampMaxDecks(value, fallback) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.min(500, Math.floor(value)));
}
function sanitizeExportFilename(title, ext) {
  const cleaned = title.replace(/[<>:"/\\|?*\x00-\x1f]/g, "-").trim();
  const base = cleaned.length > 0 ? cleaned.slice(0, 72) : "engineering-weekly-report";
  return `${base}.${ext}`;
}
function resolveSafeStorageDir(profileDir, storageDir) {
  if (typeof profileDir !== "string" || profileDir.trim().length === 0) {
    return null;
  }
  const normalizedRel = storageDir.trim();
  if (normalizedRel.length === 0) {
    throw new Error(`${name}: storageDir must be a non-empty relative path`);
  }
  if (normalizedRel.includes("\0")) {
    throw new Error(`${name}: storageDir contains forbidden null byte`);
  }
  if (isAbsolute(normalizedRel) || /^[a-zA-Z]:[\\/]?/.test(normalizedRel) || normalizedRel.startsWith("\\\\") || normalizedRel.startsWith("/")) {
    throw new Error(`${name}: storageDir must be relative to the profile directory (received "${storageDir}")`);
  }
  const rootDir = resolve(profileDir);
  const candidate = resolve(rootDir, normalizedRel);
  const rel = relative(rootDir, candidate);
  if (rel === "" || rel === ".." || rel.startsWith(`..${join("a", "b").slice(1, 2)}`) || rel.startsWith("../") || rel.startsWith("..\\") || isAbsolute(rel)) {
    throw new Error(`${name}: storageDir "${storageDir}" escapes profile root "${rootDir}"`);
  }
  return candidate;
}
var WeeklyReportHostStore = class {
  persistenceDir;
  storeFilePath;
  defaultTheme;
  maxDecks;
  decks = [];
  initialized = false;
  constructor(options = {}) {
    this.defaultTheme = normalizeTheme(options.defaultTheme, DEFAULT_THEME);
    this.maxDecks = clampMaxDecks(options.maxDecks, DEFAULT_MAX_DECKS);
    const relStorageDir = options.storageDir ?? DEFAULT_STORAGE_DIR;
    this.persistenceDir = resolveSafeStorageDir(options.profileDir, relStorageDir);
    this.storeFilePath = this.persistenceDir ? join(this.persistenceDir, "decks.json") : null;
  }
  ensureInitialized() {
    if (this.initialized) return;
    this.initialized = true;
    if (this.storeFilePath && existsSync(this.storeFilePath)) {
      try {
        const raw = readFileSync(this.storeFilePath, "utf8");
        const parsed = JSON.parse(raw);
        const rawList = Array.isArray(parsed) ? parsed : isPlainRecord2(parsed) && Array.isArray(parsed.decks) ? parsed.decks : [];
        const loaded = [];
        const seenIds = /* @__PURE__ */ new Set();
        for (const item of rawList) {
          if (containsForbiddenKey(item)) continue;
          const check = validateDeck(item);
          const normalized = check.valid ? cloneDeck(check.deck) : normalizeDeck(item, { pluginId: PLUGIN_PACKAGE_NAME, theme: this.defaultTheme });
          if (seenIds.has(normalized.id)) continue;
          seenIds.add(normalized.id);
          loaded.push(normalized);
        }
        this.decks = this.sortAndTrim(loaded);
      } catch {
        this.decks = [];
      }
    }
    if (this.decks.length === 0) {
      const seed = buildWeeklyReportFromWorkbench({
        id: "weekly-initial-draft",
        pluginId: PLUGIN_PACKAGE_NAME,
        theme: this.defaultTheme
      });
      this.decks = [seed];
      this.persist();
    }
  }
  sortAndTrim(list) {
    const sorted = [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return sorted.slice(0, this.maxDecks);
  }
  persist() {
    if (!this.persistenceDir || !this.storeFilePath) return;
    mkdirSync(this.persistenceDir, { recursive: true });
    const payload = {
      schema: "fyra.deck-store.v1",
      plugin: PLUGIN_PACKAGE_NAME,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      decks: this.decks
    };
    const serialized = `${JSON.stringify(payload, null, 2)}
`;
    const tmpPath = `${this.storeFilePath}.${Date.now().toString(36)}.${randomBytes(6).toString("hex")}.tmp`;
    try {
      writeFileSync(tmpPath, serialized, "utf8");
      renameSync(tmpPath, this.storeFilePath);
    } catch (error) {
      try {
        if (existsSync(tmpPath)) rmSync(tmpPath, { force: true });
      } catch {
      }
      throw error;
    }
  }
  list() {
    this.ensureInitialized();
    return this.decks.map(cloneDeck);
  }
  get(deckId) {
    this.ensureInitialized();
    if (!deckId || deckId.trim().length === 0) {
      return this.decks[0] ? cloneDeck(this.decks[0]) : null;
    }
    const found = this.decks.find((d) => d.id === deckId);
    return found ? cloneDeck(found) : null;
  }
  save(candidate) {
    this.ensureInitialized();
    if (containsForbiddenKey(candidate)) {
      return { ok: false, errors: [{ path: "$", message: "Forbidden prototype-pollution key detected" }] };
    }
    const validation = validateDeck(candidate);
    if (!validation.valid) {
      return { ok: false, errors: validation.errors };
    }
    const nextDeck = {
      ...cloneDeck(validation.deck),
      pluginId: validation.deck.pluginId || PLUGIN_PACKAGE_NAME,
      updatedAt: validation.deck.updatedAt || (/* @__PURE__ */ new Date()).toISOString()
    };
    const remaining = this.decks.filter((d) => d.id !== nextDeck.id);
    this.decks = this.sortAndTrim([nextDeck, ...remaining]);
    this.persist();
    return { ok: true, deck: cloneDeck(nextDeck), decks: this.list() };
  }
  delete(deckId) {
    this.ensureInitialized();
    const before = this.decks.length;
    this.decks = this.decks.filter((d) => d.id !== deckId);
    const deleted = this.decks.length !== before;
    if (deleted) {
      this.persist();
    }
    return { deleted, decks: this.list() };
  }
  generate(input = {}) {
    this.ensureInitialized();
    const built = buildWeeklyReportFromWorkbench({
      ...input,
      pluginId: PLUGIN_PACKAGE_NAME,
      theme: normalizeTheme(input.theme, this.defaultTheme)
    });
    const saved = this.save(built);
    if (!saved.ok) {
      const normalized = normalizeDeck(built, {
        pluginId: PLUGIN_PACKAGE_NAME,
        theme: this.defaultTheme
      });
      const remaining = this.decks.filter((d) => d.id !== normalized.id);
      this.decks = this.sortAndTrim([normalized, ...remaining]);
      this.persist();
      return { deck: cloneDeck(normalized), decks: this.list() };
    }
    return { deck: saved.deck, decks: saved.decks };
  }
  updateSlide(deckId, selector, patch) {
    this.ensureInitialized();
    if (containsForbiddenKey(patch)) {
      throw new Error("Slide update payload contains forbidden keys");
    }
    const current = this.get(deckId);
    if (!current) {
      throw new Error(deckId ? `Weekly report deck not found: ${deckId}` : "No weekly report decks available");
    }
    let targetIndex = -1;
    if (typeof selector.slideId === "string" && selector.slideId.trim().length > 0) {
      targetIndex = current.slides.findIndex((s) => s.id === selector.slideId.trim());
    } else if (typeof selector.slideIndex === "number" && Number.isInteger(selector.slideIndex)) {
      if (selector.slideIndex >= 0 && selector.slideIndex < current.slides.length) {
        targetIndex = selector.slideIndex;
      }
    }
    if (targetIndex === -1) {
      throw new Error("Target slide not found; provide a valid slide_id or 0-based slide_index");
    }
    const existingSlide = current.slides[targetIndex];
    const safeData = isPlainRecord2(patch.data) ? { ...patch.data } : {};
    delete safeData.id;
    delete safeData.type;
    const mergedSlideCandidate = {
      ...existingSlide,
      ...safeData,
      id: existingSlide.id,
      type: existingSlide.type,
      ...typeof patch.title === "string" && patch.title.trim().length > 0 ? { title: patch.title.trim() } : {},
      ...typeof patch.subtitle === "string" ? { subtitle: patch.subtitle } : {},
      ...typeof patch.notes === "string" ? { notes: patch.notes } : {}
    };
    const updatedCandidate = {
      ...current,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      slides: current.slides.map((s, idx) => idx === targetIndex ? mergedSlideCandidate : s)
    };
    const normalized = normalizeDeck(updatedCandidate, current);
    const validation = validateDeck(normalized);
    if (!validation.valid) {
      throw new Error(`Invalid slide update: ${validation.errors.map((e) => `${e.path}: ${e.message}`).join("; ")}`);
    }
    const saved = this.save(validation.deck);
    if (!saved.ok) {
      throw new Error(`Failed to persist slide update: ${saved.errors.map((e) => `${e.path}: ${e.message}`).join("; ")}`);
    }
    return {
      deck: saved.deck,
      slide: saved.deck.slides[targetIndex],
      slideIndex: targetIndex
    };
  }
  exportDeck(deckId, format = "html") {
    const deck = this.get(deckId);
    if (!deck) return null;
    if (format === "markdown") {
      return {
        deck,
        format: "markdown",
        contentType: "text/markdown; charset=utf-8",
        filename: sanitizeExportFilename(deck.title, "md"),
        content: exportDeckToMarkdown(deck)
      };
    }
    return {
      deck,
      format: "html",
      contentType: "text/html; charset=utf-8",
      filename: sanitizeExportFilename(deck.title, "html"),
      content: exportDeckToHtml(deck)
    };
  }
};
function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
async function readJsonBody(request) {
  let rawText;
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, response: jsonResponse({ ok: false, error: "Unable to read request body" }, 400) };
  }
  if (new TextEncoder().encode(rawText).byteLength > MAX_REQUEST_BYTES) {
    return { ok: false, response: jsonResponse({ ok: false, error: "Request payload exceeds 2 MiB limit" }, 413) };
  }
  if (rawText.trim().length === 0) {
    return { ok: true, data: {} };
  }
  try {
    const parsed = JSON.parse(rawText);
    if (containsForbiddenKey(parsed)) {
      return { ok: false, response: jsonResponse({ ok: false, error: "Forbidden key detected in JSON body" }, 400) };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, response: jsonResponse({ ok: false, error: "Malformed JSON body" }, 400) };
  }
}
function createRouteSpecs(store) {
  return [
    {
      path: `${API_PREFIX}/decks`,
      methods: ["GET"],
      requestBody: "buffered",
      fetch: async () => jsonResponse({ ok: true, decks: store.list() })
    },
    {
      path: `${API_PREFIX}/decks/save`,
      methods: ["POST"],
      requestBody: "buffered",
      fetch: async (request) => {
        const parsed = await readJsonBody(request);
        if (!parsed.ok) return parsed.response;
        const candidate = isPlainRecord2(parsed.data) && "deck" in parsed.data ? parsed.data.deck : parsed.data;
        const result = store.save(candidate);
        if (!result.ok) {
          return jsonResponse({ ok: false, error: "Invalid fyra.deck.v1 deck payload", details: result.errors }, 400);
        }
        return jsonResponse({ ok: true, deck: result.deck, decks: result.decks });
      }
    },
    {
      path: `${API_PREFIX}/decks/delete`,
      methods: ["POST"],
      requestBody: "buffered",
      fetch: async (request) => {
        const parsed = await readJsonBody(request);
        if (!parsed.ok) return parsed.response;
        const id = isPlainRecord2(parsed.data) && typeof parsed.data.id === "string" ? parsed.data.id.trim() : "";
        if (id.length === 0) {
          return jsonResponse({ ok: false, error: 'Missing required string field "id"' }, 400);
        }
        const result = store.delete(id);
        return jsonResponse({ ok: true, deleted: result.deleted, decks: result.decks });
      }
    },
    {
      path: `${API_PREFIX}/decks/generate`,
      methods: ["POST"],
      requestBody: "buffered",
      fetch: async (request) => {
        const parsed = await readJsonBody(request);
        if (!parsed.ok) return parsed.response;
        const rawInput = isPlainRecord2(parsed.data) && isPlainRecord2(parsed.data.input) ? parsed.data.input : isPlainRecord2(parsed.data) ? parsed.data : {};
        const result = store.generate(rawInput);
        return jsonResponse({ ok: true, deck: result.deck, decks: result.decks });
      }
    },
    {
      path: `${API_PREFIX}/decks/export`,
      methods: ["POST"],
      requestBody: "buffered",
      fetch: async (request) => {
        const parsed = await readJsonBody(request);
        if (!parsed.ok) return parsed.response;
        const body = isPlainRecord2(parsed.data) ? parsed.data : {};
        const id = typeof body.id === "string" && body.id.trim().length > 0 ? body.id.trim() : void 0;
        const format = body.format === "markdown" ? "markdown" : "html";
        const exported = store.exportDeck(id, format);
        if (!exported) {
          return jsonResponse({ ok: false, error: "Requested weekly report deck not found" }, 404);
        }
        return jsonResponse({
          ok: true,
          id: exported.deck.id,
          format: exported.format,
          contentType: exported.contentType,
          filename: exported.filename,
          content: exported.content
        });
      }
    }
  ];
}
function createAgentTools(store) {
  const listTool = {
    name: "weekly_report_list",
    host: "independent",
    description: "List locally saved Engineering Weekly Report PPT decks (id, title, period, healthScore, provenanceMode, slideCount, updatedAt). Read-only.",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        limit: {
          type: "integer",
          description: "Maximum number of recent decks to return (defaults to 20)."
        }
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        required: ["count", "decks"],
        properties: {
          count: { type: "integer" },
          decks: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: [
                "id",
                "title",
                "period",
                "workspaceName",
                "healthStatus",
                "healthScore",
                "provenanceMode",
                "slideCount",
                "updatedAt"
              ],
              properties: {
                id: { type: "string" },
                title: { type: "string" },
                period: { type: "string" },
                workspaceName: { type: "string" },
                healthStatus: { type: "string" },
                healthScore: { type: "integer" },
                provenanceMode: { type: "string" },
                slideCount: { type: "integer" },
                updatedAt: { type: "string" }
              }
            }
          }
        }
      },
      render: (_args, value) => {
        const res = value;
        if (res.count === 0) {
          return [{ type: "text", text: "No weekly report decks saved yet." }];
        }
        const lines = res.decks.map(
          (d) => `- [${d.id}] ${d.title} (${d.period}, ${d.slideCount} slides, health ${d.healthScore}/100)`
        );
        return [{ type: "text", text: `Saved weekly report decks (${res.count}):
${lines.join("\n")}` }];
      }
    },
    isConcurrencySafe: () => true,
    execute: async (args) => {
      const rawLimit = isPlainRecord2(args) && typeof args.limit === "number" ? Math.floor(args.limit) : 20;
      const limit = Math.max(1, Math.min(100, Number.isFinite(rawLimit) ? rawLimit : 20));
      const decks = store.list().slice(0, limit).map((d) => ({
        id: d.id,
        title: d.title,
        period: d.period,
        workspaceName: d.workspaceName,
        healthStatus: d.healthStatus,
        healthScore: d.healthScore,
        provenanceMode: d.provenance.mode,
        slideCount: d.slides.length,
        updatedAt: d.updatedAt
      }));
      return { count: decks.length, decks };
    }
  };
  const readTool = {
    name: "weekly_report_read",
    host: "independent",
    description: "Read the full fyra.deck.v1 JSON document of a locally saved Engineering Weekly Report deck by deck_id, or the most recently updated deck when deck_id is omitted. Read-only.",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        deck_id: {
          type: "string",
          description: "Deck identifier to read. Omit to read the latest saved weekly report."
        }
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        required: ["found", "deck"],
        properties: {
          found: { type: "boolean" },
          deck: {
            oneOf: [
              { type: "object", additionalProperties: true },
              { type: "null" }
            ]
          }
        }
      },
      render: (_args, value) => {
        const res = value;
        if (!res.found || !res.deck) {
          return [{ type: "text", text: "Weekly report deck not found." }];
        }
        return [
          {
            type: "text",
            text: `Deck "${res.deck.title}" (${res.deck.id}, ${res.deck.slides.length} slides):
${JSON.stringify(res.deck, null, 2)}`
          }
        ];
      }
    },
    isConcurrencySafe: () => true,
    execute: async (args) => {
      const deckId = isPlainRecord2(args) && typeof args.deck_id === "string" ? args.deck_id.trim() : void 0;
      const deck = store.get(deckId);
      return { found: deck !== null, deck };
    }
  };
  const generateTool = {
    name: "weekly_report_generate",
    host: "independent",
    description: "Generate and persist a 6-slide Engineering Weekly Report PPT deck locally from structured workspace KPIs, milestones, todos, and risk alerts. Local plugin storage only \u2014 never mutates external FyraBase or ERP systems (canApply: false for external systems).",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        workspaceName: { type: "string", description: "Project or workspace display name." },
        department: { type: "string", description: "Reporting department or team name." },
        userName: { type: "string", description: "Presenter or author name." },
        period: { type: "string", description: 'Reporting week label, e.g. "2026 \u5E74\u7B2C 16 \u5468".' },
        title: { type: "string", description: "Optional custom cover title." },
        subtitle: { type: "string", description: "Optional custom subtitle." },
        theme: {
          type: "string",
          enum: ["executive-slate", "blueprint-blue", "warm-paper"],
          description: "Visual presentation theme."
        },
        todos: {
          type: "array",
          description: "Structured task/milestone items with id, title, status, priority, owner, dueDate, plannedPercent, actualPercent.",
          items: { type: "object", additionalProperties: true }
        },
        notifications: {
          type: "array",
          description: "Risk or alert items with id, title, body, level (P0/P1/P2/critical/warning), domain, owner, dueDate.",
          items: { type: "object", additionalProperties: true }
        },
        recentItems: {
          type: "array",
          description: "Recent deliverables or progress updates with id, title, kind, owner, appName, summary.",
          items: { type: "object", additionalProperties: true }
        },
        apps: {
          type: "array",
          description: "Workspace applications with id, name, status.",
          items: { type: "object", additionalProperties: true }
        },
        projectMetrics: {
          type: "object",
          additionalProperties: true,
          description: "Optional quantitative project metrics (overallProgressPercent, plannedProgressPercent, safetyIncidents, qualityPassRate, costVariancePercent)."
        }
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        required: [
          "ok",
          "canApply",
          "mutationScope",
          "deckId",
          "title",
          "period",
          "healthStatus",
          "healthScore",
          "provenanceMode",
          "slideCount",
          "slides"
        ],
        properties: {
          ok: { type: "boolean" },
          canApply: { type: "boolean" },
          mutationScope: { type: "string" },
          deckId: { type: "string" },
          title: { type: "string" },
          period: { type: "string" },
          healthStatus: { type: "string" },
          healthScore: { type: "integer" },
          provenanceMode: { type: "string" },
          slideCount: { type: "integer" },
          slides: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id", "type", "title"],
              properties: {
                id: { type: "string" },
                type: { type: "string" },
                title: { type: "string" }
              }
            }
          }
        }
      },
      render: (_args, value) => {
        const res = value;
        return [
          {
            type: "text",
            text: `Generated weekly report deck "${res.title}" (id: ${res.deckId}, ${res.period}, ${res.slideCount} slides, health ${res.healthScore}/100, provenance: ${res.provenanceMode}). Saved locally only (external system canApply=false).`
          }
        ];
      }
    },
    isConcurrencySafe: () => false,
    execute: async (args) => {
      const input = isPlainRecord2(args) ? args : {};
      const { deck } = store.generate(input);
      return {
        ok: true,
        canApply: false,
        mutationScope: "local-deck-store",
        deckId: deck.id,
        title: deck.title,
        period: deck.period,
        healthStatus: deck.healthStatus,
        healthScore: deck.healthScore,
        provenanceMode: deck.provenance.mode,
        slideCount: deck.slides.length,
        slides: deck.slides.map((s) => ({ id: s.id, type: s.type, title: s.title }))
      };
    }
  };
  const updateSlideTool = {
    name: "weekly_report_update_slide",
    host: "independent",
    description: "Update title, subtitle, speaker notes, or structured slide data fields on one slide of a locally saved Engineering Weekly Report deck. Identify the slide by slide_id or 0-based slide_index; local plugin storage only.",
    parameters: {
      type: "object",
      additionalProperties: false,
      properties: {
        deck_id: {
          type: "string",
          description: "Target deck ID. Omit to update the latest saved weekly report."
        },
        slide_id: {
          type: "string",
          description: 'Target slide ID (e.g. "slide-3-progress"). Provide slide_id or slide_index.'
        },
        slide_index: {
          type: "integer",
          description: "0-based slide index (e.g. 2 for slide 3). Used when slide_id is omitted."
        },
        title: { type: "string", description: "Updated slide title." },
        subtitle: { type: "string", description: "Updated slide subtitle." },
        notes: { type: "string", description: "Updated presenter speaker notes." },
        data: {
          type: "object",
          additionalProperties: true,
          description: "Slide-type-specific fields to merge (e.g. highlights, summary, metrics, milestones, items, priorities, escalations, leftPoints, rightPoints, aiObservation, callout). Slide id and type remain immutable."
        }
      }
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        required: ["ok", "canApply", "deckId", "slideId", "slideIndex", "slideType", "title", "updatedAt"],
        properties: {
          ok: { type: "boolean" },
          canApply: { type: "boolean" },
          deckId: { type: "string" },
          slideId: { type: "string" },
          slideIndex: { type: "integer" },
          slideType: { type: "string" },
          title: { type: "string" },
          updatedAt: { type: "string" }
        }
      },
      render: (_args, value) => {
        const res = value;
        return [
          {
            type: "text",
            text: `Updated slide #${res.slideIndex + 1} (${res.slideId}) of deck ${res.deckId}: "${res.title}".`
          }
        ];
      }
    },
    isConcurrencySafe: () => false,
    execute: async (args) => {
      const rec = isPlainRecord2(args) ? args : {};
      const deckId = typeof rec.deck_id === "string" && rec.deck_id.trim().length > 0 ? rec.deck_id.trim() : void 0;
      const slideId = typeof rec.slide_id === "string" && rec.slide_id.trim().length > 0 ? rec.slide_id.trim() : void 0;
      const slideIndex = typeof rec.slide_index === "number" ? rec.slide_index : void 0;
      const patch = {
        ...typeof rec.title === "string" ? { title: rec.title } : {},
        ...typeof rec.subtitle === "string" ? { subtitle: rec.subtitle } : {},
        ...typeof rec.notes === "string" ? { notes: rec.notes } : {},
        ...isPlainRecord2(rec.data) ? { data: rec.data } : {}
      };
      const updated = store.updateSlide(deckId, { slideId, slideIndex }, patch);
      return {
        ok: true,
        canApply: false,
        deckId: updated.deck.id,
        slideId: updated.slide.id,
        slideIndex: updated.slideIndex,
        slideType: updated.slide.type,
        title: updated.slide.title,
        updatedAt: updated.deck.updatedAt
      };
    }
  };
  return [listTool, readTool, generateTool, updateSlideTool];
}
function runDisposers(disposers) {
  while (disposers.length > 0) {
    const fn = disposers.pop();
    if (!fn) continue;
    try {
      fn();
    } catch {
    }
  }
}
function registerRoutesOnConnection(connection, routes) {
  const registerFn = connection?.fetch?.register;
  if (typeof registerFn !== "function") return null;
  const localDisposers = [];
  for (const route of routes) {
    const d = registerFn.call(connection.fetch, route);
    if (typeof d === "function") {
      localDisposers.push(() => {
        void d();
      });
    }
  }
  return () => runDisposers(localDisposers);
}
function registerRoutesOnFallbackServer(server, routes) {
  if (!server) return null;
  const localDisposers = [];
  for (const route of routes) {
    if (typeof server.register === "function") {
      const d = server.register({
        method: route.methods[0],
        methods: route.methods,
        path: route.path,
        handler: route.fetch
      });
      if (typeof d === "function") localDisposers.push(d);
    } else if (route.methods.includes("GET") && typeof server.get === "function") {
      const d = server.get(route.path, route.fetch);
      if (typeof d === "function") localDisposers.push(d);
    } else if (route.methods.includes("POST") && typeof server.post === "function") {
      const d = server.post(route.path, route.fetch);
      if (typeof d === "function") localDisposers.push(d);
    }
  }
  return localDisposers.length > 0 ? () => runDisposers(localDisposers) : null;
}
function registerToolsOnRegistry(tools, definitions) {
  if (typeof tools?.register !== "function") return null;
  const localDisposers = [];
  for (const def of definitions) {
    const d = tools.register(def);
    if (typeof d === "function") localDisposers.push(d);
  }
  return () => runDisposers(localDisposers);
}
function apply(ctx, config = {}) {
  const profileContext = ctx.get?.("profileContext") ?? ctx.profileContext;
  const store = new WeeklyReportHostStore({
    profileDir: profileContext?.dir,
    storageDir: config.storageDir ?? DEFAULT_STORAGE_DIR,
    defaultTheme: config.defaultTheme ?? DEFAULT_THEME,
    maxDecks: config.maxDecks ?? DEFAULT_MAX_DECKS
  });
  const disposers = [];
  let disposed = false;
  const disposeAll = () => {
    if (disposed) return;
    disposed = true;
    runDisposers(disposers);
  };
  const routes = createRouteSpecs(store);
  const toolDefs = createAgentTools(store);
  let routesBoundToConnection = false;
  if (typeof ctx.inject === "function") {
    const disposeInject = ctx.inject(["connection"], (scope) => {
      if (disposed) return;
      const conn = scope?.connection ?? scope?.get?.("connection");
      const cleanup = registerRoutesOnConnection(conn, routes);
      if (cleanup) {
        routesBoundToConnection = true;
        disposers.push(cleanup);
        if (typeof scope?.on === "function") {
          scope.on("dispose", cleanup);
        }
        return cleanup;
      }
      return void 0;
    });
    if (typeof disposeInject === "function") disposers.push(disposeInject);
  } else {
    const conn = ctx.connection ?? ctx.get?.("connection");
    const cleanup = registerRoutesOnConnection(conn, routes);
    if (cleanup) {
      routesBoundToConnection = true;
      disposers.push(cleanup);
    }
  }
  if (!routesBoundToConnection) {
    const fallbackServer = ctx.server ?? ctx.get?.("server");
    const cleanup = registerRoutesOnFallbackServer(fallbackServer, routes);
    if (cleanup) disposers.push(cleanup);
  }
  if (typeof ctx.inject === "function") {
    const disposeToolsInject = ctx.inject(["tools"], (scope) => {
      if (disposed) return;
      const registry = scope?.tools ?? scope?.get?.("tools");
      const cleanup = registerToolsOnRegistry(registry, toolDefs);
      if (cleanup) {
        disposers.push(cleanup);
        if (typeof scope?.on === "function") {
          scope.on("dispose", cleanup);
        }
        return cleanup;
      }
      return void 0;
    });
    if (typeof disposeToolsInject === "function") disposers.push(disposeToolsInject);
  } else {
    const registry = ctx.tools ?? ctx.get?.("tools");
    const cleanup = registerToolsOnRegistry(registry, toolDefs);
    if (cleanup) disposers.push(cleanup);
  }
  if (typeof ctx.on === "function") {
    ctx.on("dispose", disposeAll);
  }
  return disposeAll;
}
export {
  API_PREFIX,
  PLUGIN_PACKAGE_NAME,
  WeeklyReportHostStore,
  apply,
  inject,
  name,
  resolveSafeStorageDir
};
