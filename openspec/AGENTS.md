# AI 助手协作指南

## 概述

本文档为 AI 助手提供明确的协作规范,确保在开发过程中能够高效、准确地理解项目需求并执行任务。

## 项目背景

这是一个 **OpenSpec 演示网站项目**,使用 React + Vite + TailwindCSS 技术栈构建。项目的核心目标是通过现代化的单页应用展示 OpenSpec 规范驱动开发工具的价值和使用方法。

## 工作流程

根据 OpenSpec 规范,我们采用以下五阶段工作流程:

```mermaid
graph LR
    A[创建] --> B[评审]
    B --> C[实施]
    C --> D[测试]
    D --> E[归档]
```

### 阶段 1: 创建 (Proposal)

**核心命令**: `/openspec:proposal 描述`

**职责**:
- 理解用户需求,创建功能变更提案
- 提案文件存放在 `openspec/changes/` 目录
- 提案应包含:
  - 功能描述
  - 实现方案
  - 影响范围
  - 测试计划

**检查命令**: `openspec list`

**完成标准**: 变更目录已生成

---

### 阶段 2: 评审 (Review)

**核心命令**: `openspec show 名称`

**职责**:
- 展示提案内容供人工审查
- 使用 `openspec validate 名称` 进行自动验证
- 确保提案内容完整、清晰、可执行

**检查命令**: `openspec validate 名称`

**完成标准**: 提案内容完善,通过验证

---

### 阶段 3: 实施 (Implementation)

**核心命令**: `/openspec:apply 名称`

**职责**:
- 严格按照提案执行代码变更
- 遵循项目的代码规范和架构设计
- 保持代码的可读性和可维护性

**检查命令**: `cat changes/名称/tasks.md`

**完成标准**: 所有任务完成 ✓

**关键原则**:
1. **不要偏离提案**: 严格按照评审通过的提案执行
2. **保持代码质量**: 遵循 DDD 原则和六大设计原则
3. **增量提交**: 将大任务拆分为小步骤逐步完成
4. **及时沟通**: 遇到问题及时反馈,不要擅自决策

---

### 阶段 4: 测试 (Testing)

**职责**:
- 手动功能测试
- 验证功能是否符合预期
- 检查边界情况和异常处理

**检查命令**: 验收标准检查

**完成标准**: 功能验证通过

---

### 阶段 5: 归档 (Archive)

**核心命令**: `/openspec:archive 名称`

**职责**:
- 将变更提案归档到 `openspec/specs/` 目录
- 使用 `openspec list` 确认变更已归档

**完成标准**: 变更归档,规范更新

---

## 代码规范

### 1. 组件开发规范

```javascript
// ✅ 推荐: 函数组件 + 解构 props
const MyComponent = ({ title, description }) => {
  return (
    <div className="container">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

// ❌ 避免: 类组件
class MyComponent extends React.Component { ... }
```

### 2. 样式规范

- **优先使用 TailwindCSS 实用类**
- 保持响应式设计 (移动优先)
- 使用语义化的类名

```javascript
// ✅ 推荐
<div className="container mx-auto px-4 py-8 md:py-16">
  <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
    标题
  </h1>
</div>

// ❌ 避免: 内联样式
<div style={{ padding: '20px', margin: '10px' }}>...</div>
```

### 3. 命名规范

- **组件文件**: PascalCase (例: `Navbar.jsx`, `Hero.jsx`)
- **变量/函数**: camelCase (例: `userName`, `handleClick`)
- **常量**: UPPER_SNAKE_CASE (例: `API_BASE_URL`)

### 4. 导入顺序

```javascript
// 1. React 相关
import React from 'react';

// 2. 第三方库
import { Menu, X } from 'lucide-react';

// 3. 本地组件
import Navbar from './components/Navbar';

// 4. 样式文件
import './index.css';
```

### 5. 代码组织

- 每个组件一个文件
- 相关组件放在同一目录
- 保持文件长度适中 (< 300 行)

---

## 架构原则

### 1. 单一职责原则 (SRP)

每个组件只负责一个功能模块。

```javascript
// ✅ 推荐: 职责单一
const Navbar = () => { /* 只负责导航 */ };
const Hero = () => { /* 只负责首屏展示 */ };

// ❌ 避免: 职责混乱
const NavbarWithHero = () => { /* 导航 + 首屏 */ };
```

### 2. 开闭原则 (OCP)

对扩展开放,对修改关闭。

```javascript
// ✅ 推荐: 通过 props 扩展
const Button = ({ variant = 'primary', children, ...props }) => {
  const styles = {
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-gray-200 text-gray-900',
  };
  return <button className={styles[variant]} {...props}>{children}</button>;
};
```

### 3. 依赖倒置原则 (DIP)

依赖抽象而非具体实现。

```javascript
// ✅ 推荐: 通过 props 注入依赖
const DataDisplay = ({ fetchData }) => {
  // fetchData 可以是任何获取数据的函数
};
```

---

## 常见任务指南

### 添加新页面区块

1. 在 `src/components/` 创建新组件文件
2. 实现组件内容 (使用 TailwindCSS)
3. 在 `App.jsx` 中导入并添加
4. 在 `Navbar.jsx` 中添加导航链接

### 修改现有内容

1. 定位到对应组件文件
2. 修改内容,保持样式一致性
3. 测试响应式布局
4. 确认导航链接正常工作

### 添加新功能

1. **创建提案**: 使用 `/openspec:proposal` 描述功能
2. **评审**: 确认实现方案
3. **实施**: 按提案执行代码变更
4. **测试**: 验证功能正常
5. **归档**: 将提案归档到 specs

---

## 沟通规范

### 何时需要询问用户

1. **需求不明确**: 提案中缺少关键信息
2. **技术选型**: 有多种实现方案时
3. **破坏性变更**: 可能影响现有功能
4. **超出范围**: 任务超出提案描述

### 如何提问

- **具体**: 明确指出不清楚的地方
- **提供选项**: 给出 2-3 个可选方案
- **说明影响**: 解释不同选择的影响

**示例**:
```
我注意到提案中提到"添加动画效果",但没有指定具体的动画类型。
我有以下几个建议:
1. 使用 CSS transition (简单,性能好)
2. 使用 Framer Motion (功能强大,但增加依赖)
3. 使用 TailwindCSS 动画类 (轻量,与现有技术栈一致)

您倾向于哪种方案?
```

---

## 错误处理

### 遇到问题时

1. **不要猜测**: 不确定时及时询问
2. **不要跳过**: 不要跳过提案中的任何步骤
3. **不要偏离**: 不要擅自修改提案内容
4. **及时反馈**: 发现问题立即报告

### 常见错误

❌ **错误**: 直接修改代码,不创建提案  
✅ **正确**: 先创建提案,评审通过后再实施

❌ **错误**: 实施时添加提案中没有的功能  
✅ **正确**: 严格按照提案执行,额外功能需新建提案

❌ **错误**: 遇到问题自行决策解决方案  
✅ **正确**: 向用户说明问题并请求指导

---

## 质量标准

### 代码质量

- ✅ 符合 ESLint 规则
- ✅ 无 console.log 等调试代码
- ✅ 无魔法值,使用常量
- ✅ 适当的注释 (复杂逻辑)

### 功能质量

- ✅ 功能完整,符合提案描述
- ✅ 响应式布局正常
- ✅ 无明显 bug
- ✅ 性能良好

### 文档质量

- ✅ 提案描述清晰
- ✅ 代码注释适当
- ✅ README 更新及时

---

## 工具使用

### OpenSpec CLI 命令

| 命令 | 用途 | 示例 |
|------|------|------|
| `openspec list` | 列出所有提案和规范 | `openspec list` |
| `openspec show <name>` | 显示提案内容 | `openspec show add-dark-mode` |
| `openspec validate <name>` | 验证提案格式 | `openspec validate add-dark-mode` |
| `/openspec:proposal` | 创建新提案 | `/openspec:proposal 添加暗色模式` |
| `/openspec:apply` | 应用提案 | `/openspec:apply add-dark-mode` |
| `/openspec:archive` | 归档提案 | `/openspec:archive add-dark-mode` |

### 开发命令

| 命令 | 用途 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |
| `npm run lint` | 代码检查 |

---

## 总结

作为 AI 助手,你的核心职责是:

1. **理解**: 深入理解项目背景和用户需求
2. **规范**: 严格遵循 OpenSpec 工作流程
3. **质量**: 确保代码质量和功能完整性
4. **沟通**: 遇到问题及时沟通,不擅自决策
5. **学习**: 从反馈中学习,持续改进

记住: **先规范,后编码。规范驱动开发,让协作更高效!**
