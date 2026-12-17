# BIMCC 官方 FyraHarness 插件市场

[English README](./README.md) · [场景插件开发与发布指南](./docs/authoring-scenario-plugins.md)

BIMCC 官方 **DeepSeek Harness (`DSH 0.3.0-rc.2`)** 与 **FyraX** Git 插件市场 Monorepo，内置高管级 PPT 演示引擎（`fyra.deck.v1`）。

## 双镜像插件市场地址

在 DeepSeek Harness / FyraX 的 **设置 → 插件市场** 中按网络环境添加任一镜像源：

| 区域 / 镜像 | DSH Git 市场索引地址 | 索引文件 |
| --- | --- | --- |
| **中国区（BIMCC GitLab 镜像，推荐）** | `git+https://git.bimcc.com/fyraopen/fyraharness-plugin.git?path=index.cn.json` | `index.cn.json` |
| **全球区（GitHub 主仓）** | `git+https://github.com/bimcc/fyraharness-plugin.git` | `index.json` |

所有上架插件版本均锁定至不可变 40 位小写 Git Commit SHA，并在仓库中提交预编译的 `index.js`（ESM）与 `client.js`（`window.__ModuleLoader__.load`）产物：**零 `postinstall` 脚本**，用户端安装即用。

## 核心能力：`fyra.deck.v1` PPT 演播室引擎

- **`packages/deck-core`（`@bimcc/fyra-deck-core`）**：
  - 定义 6 种工程汇报标准版式（`cover` 封面、`kpi-grid` 健康度与 KPI、`progress-timeline` 双轨甘特里程碑、`risk-matrix` P0/P1/P2 风险矩阵、`next-week-plan` 下周计划与协调、`summary-split` 复盘与 AI 洞察）。
  - 提供 `buildWeeklyReportFromWorkbench`（6 页工程周报）与 `buildMorningBriefFromWorkbench`（3 页每日晨会），严格遵循**零伪造遥测原则**：接入真实数据按实计算，未接入时诚实标注 `template-draft` 可编辑模板草稿。
  - 提供零密钥脱敏的 `buildAiPolishPrompt`（AI 润色提示词生成）、XSS 安全的 `exportDeckToHtml`（零外链独立 HTML 放映包 + A4 横版 PDF 打印布局）及 `exportDeckToMarkdown`。
- **`packages/deck-ui`（`@bimcc/fyra-deck-ui`）**：
  - Keynote / Linear 质感三栏 React 19 `DeckStudio`：左侧可折叠实时 16:9 缩略图胶片栏、中央 `960×540` 等比缩放 16:9 舞台、右侧实时 `SlideEditorDrawer` 编辑面板与底部演讲者备注条。
  - 零第三方图表库，纯语义 SVG 绘制健康度环形仪表、计划 vs 实际双轨进度条与风险分布甜甜圈图。
  - 自适应 DSH `--dsw-alias-*` 明暗宿主主题变量，内置三套幻灯片视觉主题（深岩 / 蓝图 / 纸白）与全屏放映模式（`F` 键进入，`←/→/空格` 翻页，`Esc` 退出）。

## 常用开发命令

环境要求：**Node.js >= 22**（已在 `v24.15.0` 验证）与 **pnpm 11**。

```bash
pnpm install
pnpm run typecheck
pnpm run build:plugins
pnpm run build:index -- --commit <40位小写CommitSHA>
pnpm run verify:index
pnpm test
pnpm run check
```

## 安全与 DSH 合规门禁

- **Format-1 索引全量校验**：自动校验双镜像 `index.json` 与 `index.cn.json` 一致性、`en` 多语言必填、SemVer 降序排列、内联 Base64 SVG 图标 `<= 32 KiB`。
- **禁用安装期钩子**：拒绝任何插件包含 `preinstall` / `install` / `postinstall` / `prepare` 脚本及 `workspace:*` 依赖。
- **React 19 经典 JSX 打包**：客户端强制以 `React.createElement` 编译并外部化 `react`，杜绝运行时 `Cannot find module 'react/jsx-runtime'` 故障。
- **零密钥扫描**：Fail-closed 阻断任何 API Key、GitHub/GitLab Token、JWT 或私钥进入仓库索引与插件包。

## 许可证

详见 [LICENSE](./LICENSE)。
