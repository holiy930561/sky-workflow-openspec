import React, { useState } from 'react'
import { Target, FileSearch, History, RefreshCw, BookOpen, TrendingUp, Zap } from 'lucide-react'

export default function Advantages() {
  const [activeTab, setActiveTab] = useState(0)

  const advantages = [
    {
      icon: Target,
      title: '需求明确性',
      subtitle: '一次到位,不再返工',
      description: '在写代码前把需求说清楚,避免反复修改的麻烦',
      color: 'blue',
      emoji: '🎯',
      stats: { label: '减少返工', value: '80%' },
      example: {
        before: '我：给我加个功能\nAI：好的(开始写)\n我：等等,不是这样\nAI：好的(改代码)\n我：还要加这个\nAI：好的(再改)',
        after: '我：/openspec:proposal 功能\nAI：请先回答5个问题...\n我：(回答详细需求)\nAI：生成完整提案\n我：审查通过\nAI：开始实现(一次到位)',
      },
    },
    {
      icon: FileSearch,
      title: '技术决策有据可查',
      subtitle: '6个月后依然清晰',
      description: '每个设计选择都有记录,团队成员随时可以查阅',
      color: 'green',
      emoji: '📋',
      stats: { label: '文档完整度', value: '100%' },
      points: [
        '为什么选择这个技术方案?',
        '为什么用这种数据结构?',
        '为什么采用这个设计模式?',
      ],
    },
    {
      icon: History,
      title: '可追溯的完整历史',
      subtitle: '演进过程一目了然',
      description: '每个功能变更都有完整记录,形成项目知识库',
      color: 'purple',
      emoji: '📚',
      stats: { label: '知识沉淀', value: '持续积累' },
      points: [
        '什么时候加的?(时间戳)',
        '为什么加?(业务需求)',
        '怎么实现的?(详细步骤)',
        '遇到什么问题?(bug 及修复)',
      ],
    },
    {
      icon: RefreshCw,
      title: '迭代友好',
      subtitle: '灵活调整,快速响应',
      description: '在归档前发现的问题,可以直接修复,保持变更完整性',
      color: 'orange',
      emoji: '🔄',
      stats: { label: '迭代效率', value: '提升 60%' },
      points: [
        '不需要创建新提案',
        '修复记录在同一变更中',
        '保持变更的完整性',
      ],
    },
    {
      icon: BookOpen,
      title: '规范即文档',
      subtitle: '自动生成,同步更新',
      description: '归档后,项目自动拥有高质量的文档,与代码同步演进',
      color: 'pink',
      emoji: '📖',
      stats: { label: '文档维护成本', value: '降低 90%' },
      points: [
        '结构化(需求、场景)',
        '可验证(通过测试确保实现符合规范)',
        '易维护(与代码同步演进)',
      ],
    },
  ]

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-300',
      text: 'text-blue-900',
      icon: 'bg-blue-100 text-blue-600',
      gradient: 'from-blue-500 to-blue-600',
      stat: 'bg-blue-600',
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-300',
      text: 'text-green-900',
      icon: 'bg-green-100 text-green-600',
      gradient: 'from-green-500 to-green-600',
      stat: 'bg-green-600',
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-300',
      text: 'text-purple-900',
      icon: 'bg-purple-100 text-purple-600',
      gradient: 'from-purple-500 to-purple-600',
      stat: 'bg-purple-600',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-300',
      text: 'text-orange-900',
      icon: 'bg-orange-100 text-orange-600',
      gradient: 'from-orange-500 to-orange-600',
      stat: 'bg-orange-600',
    },
    pink: {
      bg: 'bg-pink-50',
      border: 'border-pink-300',
      text: 'text-pink-900',
      icon: 'bg-pink-100 text-pink-600',
      gradient: 'from-pink-500 to-pink-600',
      stat: 'bg-pink-600',
    },
  }

  return (
    <section id="advantages" className="section-container bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title text-center">核心优势</h2>
        <p className="text-center text-gray-600 mb-8 text-lg">
          OpenSpec 带来的不仅是流程规范,更是开发质量的全面提升
        </p>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {advantages.map((advantage, index) => {
            const colors = colorClasses[advantage.color]
            const isActive = activeTab === index
            return (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  isActive
                    ? `bg-gradient-to-r ${colors.gradient} text-white shadow-lg`
                    : `${colors.bg} ${colors.text} hover:shadow-md`
                }`}
              >
                <span className="mr-2">{advantage.emoji}</span>
                {advantage.title}
              </button>
            )
          })}
        </div>

        {/* Active Advantage Display */}
        {advantages.map((advantage, index) => {
          if (activeTab !== index) return null
          const Icon = advantage.icon
          const colors = colorClasses[advantage.color]

          return (
            <div key={index} className="animate-fade-in">
              {/* Main Card */}
              <div className={`card ${colors.bg} border-2 ${colors.border} mb-6`}>
                <div className="flex flex-col md:flex-row items-start gap-6">
                  {/* Icon & Stats */}
                  <div className="flex-shrink-0 text-center">
                    <div className={`${colors.icon} p-6 rounded-2xl inline-block mb-4`}>
                      <Icon className="w-16 h-16" />
                    </div>
                    <div className={`bg-gradient-to-r ${colors.gradient} text-white px-6 py-3 rounded-lg shadow-lg`}>
                      <div className="text-xs font-semibold opacity-90">{advantage.stats.label}</div>
                      <div className="text-2xl font-bold">{advantage.stats.value}</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <span className="text-4xl mr-3">{advantage.emoji}</span>
                      <div>
                        <h3 className={`text-2xl font-bold ${colors.text}`}>{advantage.title}</h3>
                        <p className="text-gray-600 font-medium">{advantage.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-lg mb-4">{advantage.description}</p>

                    {/* Points */}
                    {advantage.points && (
                      <div className="bg-white/70 rounded-lg p-4 border-2 border-gray-200">
                        <div className="font-semibold text-gray-800 mb-3 flex items-center">
                          <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                          关键特性:
                        </div>
                        <ul className="grid md:grid-cols-2 gap-3">
                          {advantage.points.map((point, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className={`${colors.text} mr-2 font-bold text-lg`}>✓</span>
                              <span className="text-gray-700">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Example Comparison */}
              {advantage.example && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="card bg-red-50 border-2 border-red-300 hover:shadow-xl transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                        ❌ 传统方式
                      </div>
                      <TrendingUp className="w-5 h-5 text-red-600 ml-auto transform rotate-180" />
                    </div>
                    <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono bg-white/50 p-4 rounded-lg border border-red-200">
                      {advantage.example.before}
                    </pre>
                    <div className="mt-4 text-sm text-red-700 font-semibold">
                      ⚠️ 反复修改,效率低下
                    </div>
                  </div>
                  <div className="card bg-green-50 border-2 border-green-300 hover:shadow-xl transition-shadow">
                    <div className="flex items-center mb-4">
                      <div className="bg-green-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                        ✅ OpenSpec 方式
                      </div>
                      <TrendingUp className="w-5 h-5 text-green-600 ml-auto" />
                    </div>
                    <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono bg-white/50 p-4 rounded-lg border border-green-200">
                      {advantage.example.after}
                    </pre>
                    <div className="mt-4 text-sm text-green-700 font-semibold">
                      ✓ 一次到位,高效准确
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {/* Navigation Hint */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          💡 点击上方标签切换查看不同优势
        </div>
      </div>
    </section>
  )
}
