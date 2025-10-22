# 功能变更提案目录

此目录用于存放**正在评审和实施中**的功能变更提案。

## 目录说明

- 每个提案都是一个独立的子目录
- 提案目录名称应简洁明了,使用 kebab-case 命名
- 提案完成并归档后,会移动到 `../specs/` 目录

## 提案结构

每个提案目录通常包含:

```
changes/
└── feature-name/
    ├── proposal.md    # 功能提案描述
    ├── tasks.md       # 任务清单
    └── notes.md       # 实施笔记 (可选)
```

## 工作流程

1. **创建**: 使用 `/openspec:proposal 描述` 创建新提案
2. **评审**: 使用 `openspec show 名称` 查看提案内容
3. **验证**: 使用 `openspec validate 名称` 验证提案格式
4. **实施**: 使用 `/openspec:apply 名称` 开始实施
5. **归档**: 使用 `/openspec:archive 名称` 归档到 specs

## 示例

```bash
# 创建新提案
/openspec:proposal 添加暗色模式支持

# 查看提案
openspec show add-dark-mode

# 验证提案
openspec validate add-dark-mode

# 实施提案
/openspec:apply add-dark-mode

# 归档提案
/openspec:archive add-dark-mode
```

## 注意事项

- ⚠️ 不要直接修改此目录下的文件,应通过 OpenSpec CLI 操作
- ⚠️ 提案实施完成后,记得及时归档
- ⚠️ 保持提案目录整洁,避免堆积过多未完成的提案
