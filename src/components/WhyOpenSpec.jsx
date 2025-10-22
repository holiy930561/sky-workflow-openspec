import React from 'react'
import { AlertCircle, Target, CheckCircle2, ArrowRight, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WhyOpenSpec() {
  const problems = [
    '理解错需求,写了不想要的功能',
    '修改范围失控,改动超出预期',
    '多轮对话后,AI 忘记最初目标',
  ]

  const solutions = [
    '写成规范文档:明确的需求、清晰的场景',
    '人和 AI 达成一致:提案、审查、批准',
    '按规范实现:AI 照着批准的规范写代码',
    '留下完整记录:所有决策都有据可查',
  ]

  const evolutionStages = [
    {
      stage: '第一阶段',
      title: '直接请求',
      description: '帮我做一个用户列表页面,要有搜索和分页',
      process: 'AI 执行 → 根据猜测',
      color: 'red',
      issue: 'AI 需要猜测需求细节,结果不可控',
      dependency: '依赖 AI 的理解能力',
      dependencyIcon: '🤖',
    },
    {
      stage: '第二阶段',
      title: '详细说明',
      description: '帮我做一个用户列表页面,使用 Table 组件展示数据,顶部有搜索框(按姓名和邮箱搜索),底部有分页器,每页显示 10 条,点击行可以跳转到详情页',
      process: 'AI 询问 → 选择方案',
      color: 'yellow',
      issue: '仍然是自然语言,可能遗漏关键信息',
      aiResponse: '使用 Ant Design 的 Table 还是自己封装? 路由用 React Router 还是 Next.js? 状态管理用 Redux 还是 Zustand? API 请求用 axios 还是 fetch?',
      dependency: '依赖 AI + 上下文的能力',
      dependencyIcon: '🤖📚',
    },
    {
      stage: '第三阶段',
      title: 'Spec 驱动 (OpenSpec)',
      description: '帮我做一个用户列表页面',
      process: '使用 Spec 驱动 → 需求澄清 → 生成规范',
      color: 'green',
      issue: '规范、可控、可追溯',
      dependency: '依赖使用者的主动澄清能力',
      dependencyIcon: '👤✅',
    },
  ]

  return (
    <section id="why" className="section-container relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 -z-10"></div>
      
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title text-center"
        >
          为什么需要 OpenSpec?
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Problems */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect bg-gradient-to-br from-red-50/80 to-orange-50/80 border-2 border-red-200/50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-red-500 to-orange-500 p-3 rounded-xl shadow-lg">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-red-900 ml-3">AI 编程的痛点</h3>
            </div>
            <p className="text-gray-700 mb-4">
              当需求只存在于聊天记录时,AI 会变得非常不可预测:
            </p>
            <ul className="space-y-3">
              {problems.map((problem, index) => (
                <li key={index} className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{problem}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect bg-gradient-to-br from-green-50/80 to-emerald-50/80 border-2 border-green-200/50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 ml-3">OpenSpec 的解决方案</h3>
            </div>
            <p className="text-gray-700 mb-4 font-medium">
              先把要做什么说清楚,再开始写代码
            </p>
            <ul className="space-y-3">
              {solutions.map((solution, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{solution}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Evolution Stages - Horizontal Comparison */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <TrendingUp className="w-8 h-8 text-primary-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">AI 编程提示词的进化阶段</h3>
          </div>

          {/* Desktop: 3 columns, Mobile: stacked */}
          <div className="grid md:grid-cols-3 gap-4">
            {evolutionStages.map((stage, index) => {
              const colorClasses = {
                red: {
                  bg: 'bg-red-50',
                  border: 'border-red-300',
                  badge: 'bg-red-600',
                  text: 'text-red-900',
                  icon: '❌',
                },
                yellow: {
                  bg: 'bg-yellow-50',
                  border: 'border-yellow-300',
                  badge: 'bg-yellow-600',
                  text: 'text-yellow-900',
                  icon: '⚠️',
                },
                green: {
                  bg: 'bg-green-50',
                  border: 'border-green-300',
                  badge: 'bg-green-600',
                  text: 'text-green-900',
                  icon: '✅',
                },
              }
              const colors = colorClasses[stage.color]

              return (
                <div key={index} className="flex flex-col h-full">
                  <div className={`card ${colors.bg} border-2 ${colors.border} h-full flex flex-col`}>
                    {/* Stage Badge */}
                    <div className={`${colors.badge} text-white px-3 py-2 rounded-t-lg -mx-6 -mt-6 mb-4 text-center font-bold`}>
                      {stage.stage}
                    </div>

                    {/* Title */}
                    <h4 className={`text-lg font-bold ${colors.text} mb-3 text-center`}>
                      {colors.icon} {stage.title}
                    </h4>

                    {/* User Request */}
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-gray-600 mb-1">👤 用户请求:</div>
                      <div className="bg-white/80 rounded p-2 text-sm text-gray-800 border border-gray-300 min-h-[60px]">
                        {stage.description}
                      </div>
                    </div>

                    {/* Process */}
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-gray-600 mb-1">🔄 处理流程:</div>
                      <div className="bg-white/80 rounded p-2 text-sm text-gray-700 border border-gray-300">
                        {stage.process}
                      </div>
                    </div>

                    {/* AI Response */}
                    {stage.aiResponse ? (
                      <div className="mb-3">
                        <div className="text-xs font-semibold text-blue-600 mb-1">🤖 AI 反馈:</div>
                        <div className="bg-blue-50 rounded p-2 text-xs text-gray-700 border border-blue-200 min-h-[50px]">
                          {stage.aiResponse}
                        </div>
                      </div>
                    ) : (
                      <div className="mb-3 min-h-[74px]"></div>
                    )}

                    {/* Dependency - Key insight */}
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-purple-600 mb-1">⚡ 核心依赖:</div>
                      <div className="bg-purple-50 border-2 border-purple-300 rounded p-2 text-center">
                        <span className="text-sm font-bold text-purple-900">
                          {stage.dependencyIcon} {stage.dependency}
                        </span>
                      </div>
                    </div>

                    {/* Issue/Result - Push to bottom */}
                    <div className="mt-auto">
                      <div className="text-xs font-semibold text-gray-600 mb-1">📊 结果:</div>
                      <div className={`${stage.color === 'green' ? 'bg-green-100 border-green-400' : 'bg-gray-100 border-gray-400'} border-2 rounded p-2 text-center`}>
                        <span className="text-sm font-bold text-gray-800">
                          {stage.issue}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow for mobile view */}
                  {index < evolutionStages.length - 1 && (
                    <div className="flex justify-center my-3 md:hidden">
                      <ArrowRight className="w-6 h-6 text-gray-400 transform rotate-90" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Evolution Arrow for Desktop */}
          <div className="hidden md:flex justify-center items-center mt-6">
            <div className="flex items-center space-x-2 bg-gradient-to-r from-red-100 via-yellow-100 to-green-100 px-6 py-3 rounded-full border-2 border-gray-300">
              <span className="text-sm font-bold text-gray-700">进化方向</span>
              <ArrowRight className="w-5 h-5 text-gray-700" />
              <ArrowRight className="w-5 h-5 text-gray-700" />
              <ArrowRight className="w-5 h-5 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Analogy */}
        <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">形象比喻</h3>
            <p className="text-lg text-gray-700">
              如果说让 AI 直接写代码是
              <span className="font-semibold text-red-600"> "边画边猜"</span>,
              <br className="hidden sm:block" />
              那 OpenSpec 就是
              <span className="font-semibold text-green-600"> "先画草图,确认无误,再正式施工"</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
