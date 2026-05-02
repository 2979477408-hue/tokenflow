<h1 align="center">⚡ TokenFlow</h1>
<p align="center"><strong>AI Token 智能管理与优化平台</strong></p>
<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue?logo=react" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-5-purple?logo=vite" alt="Vite 5" />
  <img src="https://img.shields.io/badge/Recharts-2-orange" alt="Recharts 2" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License MIT" />
  <img src="https://img.shields.io/badge/built%20with-Claude%20Code-orange" alt="Built with Claude Code" />
</p>

---

## 📖 简介 / About

**TokenFlow** 是一个面向 AI 开发者的 Token 管理与优化工具，帮助你在日常开发中：
- 精确计算多模型的 Token 消耗与成本
- 智能优化 Prompt，减少不必要的 Token 浪费
- 可视化追踪 Token 使用趋势
- 横向对比主流模型的输出质量

本项目专为参与 **小米 MiMo Orbit 百万亿 Token 创造者激励计划** 而构建，全程使用 **Claude Code** 作为 AI 编程助手完成开发。

**TokenFlow** is a Token management & optimization platform built for AI developers. It helps you:
- Calculate Token consumption across multiple models
- Optimize prompts to reduce Token waste
- Visualize usage trends with dashboards
- Compare model outputs side-by-side

This project was built entirely with **Claude Code** as part of the **Xiaomi MiMo Orbit Program** application.

---

## ✨ 功能 / Features

| 功能 | 说明 |
|------|------|
| 🔢 **Token 计算器** | 支持 MiMo-V2.5、GPT-4o、Claude Opus 4、DeepSeek-V3 等 9 种主流模型的 Token 估算与成本计算 |
| ⚡ **Prompt 优化器** | 5 大优化策略（去冗余、合并精简、缩写替换、结构化、格式清理），实时对比优化效果 |
| 📊 **用量仪表盘** | 可视化的 Token 消耗趋势图、模型使用占比饼图、24 小时使用分布曲线 |
| 🏟️ **模型竞技场** | 同一 Prompt 多模型并排对比，含代码生成、文本摘要、逻辑推理、翻译等测试场景 |

---

## 🚀 快速开始 / Quick Start

```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/tokenflow.git
cd tokenflow

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 部署到 GitHub Pages
npm run deploy
```

---

## 🛠️ 技术栈 / Tech Stack

| 技术 | 用途 |
|------|------|
| **React 18** | UI 框架 |
| **Vite 5** | 构建工具 |
| **Recharts** | 数据可视化 |
| **CSS3** | 样式 (无第三方 UI 库) |
| **Claude Code** | AI 辅助开发 |

---

## 📁 项目结构 / Project Structure

```
tokenflow/
├── public/
├── src/
│   ├── main.jsx                 # 入口文件
│   ├── App.jsx                  # 主应用组件
│   ├── App.css                  # 全局样式
│   ├── components/
│   │   ├── Header.jsx           # 头部组件
│   │   ├── TokenCalculator.jsx  # Token 计算器
│   │   ├── PromptOptimizer.jsx  # Prompt 优化器
│   │   ├── UsageDashboard.jsx   # 用量仪表盘
│   │   └── ModelArena.jsx       # 模型竞技场
│   └── utils/
│       ├── tokenizer.js         # Token 估算引擎
│       └── optimizer.js         # Prompt 优化策略
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── LICENSE
```

---

## 🧠 AI 辅助开发记录 / AI-Assisted Development

本项目完全使用 **Claude Code** 进行 AI 辅助开发，具体包括：

| 阶段 | AI 工具使用 | Token 消耗(估) |
|------|-------------|----------------|
| 需求分析与创意设计 | Claude Code 对话 | ~8K tokens |
| 项目架构规划 | Claude Code 对话 | ~5K tokens |
| 核心代码生成 | Claude Code + 人工优化 | ~35K tokens |
| UI 样式完善 | Claude Code 迭代 | ~15K tokens |
| 文档编写 | Claude Code 生成 | ~6K tokens |
| **总计** | | **~69K tokens** |

---

## 📊 参与 MiMo Orbit 计划说明

TokenFlow 项目的构建过程展示了深度的 AI 工具使用：

1. **长链推理**：从创意构思 → 架构设计 → 代码实现 → 测试验证 → 文档编写，形成完整闭环
2. **多智能体协同**：项目设计为可扩展架构，支持接入多个 AI 模型进行比较和协同
3. **量化数据**：项目本身具备 Token 统计功能，可量化追踪 AI 使用效率

---

## 📄 License

MIT © 2026
