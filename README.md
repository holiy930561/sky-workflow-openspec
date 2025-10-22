# OpenSpec 演示网站

这是一个现代化的单页应用,用于展示和学习 OpenSpec 规范驱动开发工具。

## 📚 关于 OpenSpec

OpenSpec 是一个轻量级命令行工具,帮助开发者和 AI 助手建立规范驱动的开发流程,确保在写代码前就达成一致。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动并自动打开浏览器。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 🛠️ 技术栈

- **React 18** - UI 框架
- **Vite** - 构建工具
- **TailwindCSS** - CSS 框架
- **Lucide React** - 图标库

## 📂 项目结构

```
openspec-demo/
├── src/
│   ├── components/          # React 组件
│   │   ├── Navbar.jsx      # 导航栏
│   │   ├── Hero.jsx        # 首页 Hero 区域
│   │   ├── WhyOpenSpec.jsx # 为什么需要 OpenSpec
│   │   ├── WhatIsOpenSpec.jsx # OpenSpec 是什么
│   │   ├── Workflow.jsx    # 工作流程
│   │   ├── Advantages.jsx  # 核心优势
│   │   ├── UseCases.jsx    # 适用场景
│   │   ├── QuickStart.jsx  # 快速开始
│   │   ├── Summary.jsx     # 总结
│   │   └── Footer.jsx      # 页脚
│   ├── App.jsx             # 主应用组件
│   ├── main.jsx            # 应用入口
│   └── index.css           # 全局样式
├── openspec/               # OpenSpec 规范目录
│   ├── project.md          # 项目描述与上下文 (AI 理解你)
│   ├── AGENTS.md           # AI 助手说明书 (AI 如何协作)
│   ├── changes/            # 功能变更提案 (提案阶段)
│   └── specs/              # 稳定规范 (生效后的文档)
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # TailwindCSS 配置
└── README.md               # 项目文档
```

## ✨ 功能特性

- ✅ 响应式设计,支持移动端和桌面端
- ✅ 流畅的滚动导航
- ✅ 现代化的 UI 设计
- ✅ 代码块复制功能
- ✅ 动画效果
- ✅ 清晰的内容组织

## 📖 内容章节

1. **首页** - OpenSpec 简介和核心特性
2. **为什么需要 OpenSpec** - AI 编程痛点和解决方案
3. **OpenSpec 是什么** - 核心概念和特点
4. **工作流程** - 四步工作流详解
5. **核心优势** - OpenSpec 带来的价值
6. **适用场景** - 适合和不适合的场景
7. **快速开始** - 5 分钟上手指南
8. **总结** - 核心要点回顾

## 🔄 OpenSpec 工作流程

本项目采用 OpenSpec 规范驱动开发流程,确保 AI 助手和开发者高效协作。

### 工作流程概览

| 阶段 | 核心命令 | 检查命令 | 完成标准 |
|------|---------|---------|---------|
| **创建** | `/openspec:proposal 描述` | `openspec list` | 变更目录已生成 |
| **评审** | `openspec show 名称` | `openspec validate 名称` | 提案内容完善 |
| **实施** | `/openspec:apply 名称` | `cat changes/名称/tasks.md` | 所有任务完成 ✓ |
| **测试** | 手动功能测试 | 验收标准检查 | 功能验证通过 |
| **归档** | `/openspec:archive 名称` | `openspec list` | 变更归档,规范更新 |

### 快速开始

```bash
# 1. 创建功能提案
/openspec:proposal 添加暗色模式支持

# 2. 查看并验证提案
openspec show add-dark-mode
openspec validate add-dark-mode

# 3. 实施提案
/openspec:apply add-dark-mode

# 4. 检查任务进度
cat openspec/changes/add-dark-mode/tasks.md

# 5. 归档完成的提案
/openspec:archive add-dark-mode
```

### 目录说明

- **`openspec/project.md`**: 项目描述与上下文,帮助 AI 理解项目背景
- **`openspec/AGENTS.md`**: AI 助手协作指南,定义工作规范和流程
- **`openspec/changes/`**: 存放正在评审和实施中的功能变更提案
- **`openspec/specs/`**: 存放已完成并归档的稳定规范文档

详细说明请查看 [openspec/AGENTS.md](openspec/AGENTS.md)

## 🔗 相关链接

- [OpenSpec GitHub](https://github.com/fission-codes/openspec)
- [原文链接](https://www.aivi.fyi/llms/introduce-OpenSpec)

## 📝 许可证

MIT License
