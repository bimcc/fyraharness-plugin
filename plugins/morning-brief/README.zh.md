# 每日晨会 · 一页纸简报 (`@bimcc/fyra-plugin-morning-brief`)

> 专为工程项目团队早会打造的 3 页精炼 PPT 简报插件（适配 FyraX 与 DeepSeek Harness `>=0.3.0-rc.2`）—— 同步今日待办、红黄牌预警与跨专业阻塞点，3 分钟高效开完晨会。

## 核心能力

- **3 页极简晨会节奏（`fyra.deck.v1`）**
  1. **今日定调封面**：日期周期、就绪状态与 3 条核心对齐要点
  2. **今日开工态势一览**：今日就绪指数 + 在途待办、红黄牌预警、在线应用、昨日成果 4 项实时卡片
  3. **红黄牌与阻塞清单**：按 `P0 → P1 → P2` 排序，直接锁定今日责任人与截止时间
- **诚实数据源标注与离线可用**
  - 自动读取 `window.fyraxAccount` 活跃工作空间与值班负责人信息，并在连接工作台接口时汇总今日待办与预警；
  - 离线状态下绝不捏造数据，清晰标注为 `模板草稿`（`template-draft`），并自动保存至本地 Profile 目录（`.fyrax/plugins/morning-brief/decks.json`）与浏览器工作区。
- **全屏投影 & 离线导出**
  - 默认启用 **蓝图 (`blueprint-blue`)** 工程主题，并支持一键切换深岩 / 纸白；
  - 按 `F` 键直接全屏放映早会，一键导出单文件 HTML、打印 A4 横版 PDF 或复制 Markdown 晨会纪要。

## FyraX AI 助手工具联动

宿主插件提供 3 个本地晨会工具（仅操作本地文稿存储，不修改外部业务系统，`canApply: false`）：

| 工具名称 | 作用 |
| --- | --- |
| `morning_brief_list` | 列出已保存的每日晨会简报 |
| `morning_brief_read` | 读取指定或最新一份晨会简报的完整 JSON 内容 |
| `morning_brief_generate` | 根据今日待办、告警与卡点生成并保存 3 页晨会 PPT |

## 开源许可

Apache-2.0 — BIMCC FyraX Platform Team
