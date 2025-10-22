# OpenSpec 演示网站项目

## 项目概述

这是一个现代化的单页应用(SPA),用于展示和学习 OpenSpec 规范驱动开发工具。通过直观的界面和清晰的内容组织,帮助开发者理解 OpenSpec 的核心概念、工作流程和最佳实践。

## 项目目标

- 📖 **教育性**: 帮助开发者和 AI 助手理解 OpenSpec 的价值和使用方法
- 🎨 **展示性**: 通过现代化的 UI 设计展示 OpenSpec 的专业性
- 🚀 **实用性**: 提供快速上手指南和实际使用案例
- 💡 **启发性**: 激发开发者采用规范驱动开发的兴趣

## 技术架构

### 前端技术栈

- **React 18**: 现代化的 UI 框架,使用函数组件和 Hooks
- **Vite**: 快速的构建工具,提供极速的开发体验
- **TailwindCSS**: 实用优先的 CSS 框架,快速构建响应式界面
- **Lucide React**: 简洁美观的图标库

### 设计原则

1. **组件化**: 每个页面区块都是独立的 React 组件,易于维护和复用
2. **响应式**: 支持移动端、平板和桌面端的完美展示
3. **可访问性**: 遵循 Web 可访问性标准
4. **性能优化**: 使用 Vite 的代码分割和懒加载特性

## 项目结构

```
openspec-demo/
├── src/
│   ├── components/          # React 组件目录
│   │   ├── Navbar.jsx      # 顶部导航栏
│   │   ├── Hero.jsx        # 首页 Hero 区域
│   │   ├── WhyOpenSpec.jsx # 为什么需要 OpenSpec
│   │   ├── WhatIsOpenSpec.jsx # OpenSpec 是什么
│   │   ├── Workflow.jsx    # 工作流程展示
│   │   ├── Advantages.jsx  # 核心优势
│   │   ├── UseCases.jsx    # 适用场景
│   │   ├── QuickStart.jsx  # 快速开始指南
│   │   ├── Summary.jsx     # 总结
│   │   └── Footer.jsx      # 页脚
│   ├── App.jsx             # 主应用组件
│   ├── main.jsx            # 应用入口
│   └── index.css           # 全局样式
├── openspec/               # OpenSpec 规范目录
│   ├── project.md          # 项目描述与上下文
│   ├── AGENTS.md           # AI 助手说明书
│   ├── changes/            # 功能变更提案
│   └── specs/              # 稳定规范文档
├── index.html              # HTML 模板
├── package.json            # 项目配置
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # TailwindCSS 配置
└── README.md               # 项目文档
```

## 核心功能

### 1. 内容展示

- **为什么需要 OpenSpec**: 阐述 AI 编程中的痛点和解决方案
- **OpenSpec 是什么**: 介绍核心概念和特点
- **工作流程**: 详细展示四步工作流程(创建、评审、实施、测试、归档)
- **核心优势**: 说明 OpenSpec 带来的价值
- **适用场景**: 帮助用户判断是否适合使用
- **快速开始**: 提供 5 分钟上手指南

### 2. 交互功能

- 平滑滚动导航
- 代码块复制功能
- 响应式布局
- 动画效果

## 目标用户

1. **开发者**: 希望提高 AI 协作效率的软件工程师
2. **团队负责人**: 寻求规范化开发流程的技术管理者
3. **AI 助手**: 需要理解项目规范的 AI 编程助手
4. **学习者**: 对规范驱动开发感兴趣的技术爱好者

## 开发环境

- **Node.js**: >= 16.0.0
- **包管理器**: pnpm (推荐) / npm / yarn
- **浏览器**: 现代浏览器 (Chrome, Firefox, Safari, Edge)

## 部署方式

- **开发环境**: Vite Dev Server (http://localhost:3000)
- **生产环境**: 静态文件部署 (Vercel, Netlify, GitHub Pages 等)

## 维护指南

### 添加新章节

1. 在 `src/components/` 创建新组件
2. 在 `App.jsx` 中导入并添加到页面
3. 在 `Navbar.jsx` 中添加导航链接

### 更新内容

1. 直接修改对应组件的内容
2. 保持统一的设计风格和排版
3. 确保响应式布局正常工作

### 样式调整

- 使用 TailwindCSS 的实用类
- 自定义样式在 `index.css` 中添加
- 主题配置在 `tailwind.config.js` 中修改

## 未来规划

- [ ] 添加交互式演示
- [ ] 集成真实的 OpenSpec CLI 示例
- [ ] 多语言支持
- [ ] 暗色模式
- [ ] 更多实际案例展示
- [ ] 视频教程集成
