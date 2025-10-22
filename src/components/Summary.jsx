import React from 'react'
import { Lightbulb, Workflow, Award, Target } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Summary() {
  return (
    <section id="summary" className="section-container relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-white to-pink-50/30 -z-10"></div>
      <div className="max-w-5xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title text-center"
        >
          总结
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Core Problem */}
          <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200">
            <div className="flex items-center mb-4">
              <Lightbulb className="w-7 h-7 text-red-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">解决的核心问题</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              AI 编码助手很强大,但当需求模糊时,它会变得不可预测。
              OpenSpec 通过引入<span className="font-bold text-red-700">规范驱动的工作流</span>,
              确保在写代码前,人和 AI 就要做什么达成一致。
            </p>
          </div>

          {/* Workflow */}
          <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
            <div className="flex items-center mb-4">
              <Workflow className="w-7 h-7 text-blue-600 mr-3" />
              <h3 className="text-xl font-bold text-gray-900">四步工作流</h3>
            </div>
            <ol className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">1.</span>
                <span><span className="font-semibold">起草提案</span> - 明确需求,AI 询问关键问题</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">2.</span>
                <span><span className="font-semibold">审查对齐</span> - 人和 AI 共同审查,反复迭代</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">3.</span>
                <span><span className="font-semibold">实现任务</span> - AI 按批准的规范写代码</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-blue-600 mr-2">4.</span>
                <span><span className="font-semibold">归档更新</span> - 变更归档,规范文档自动更新</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Core Values */}
        <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 mb-12">
          <div className="flex items-center mb-4">
            <Award className="w-7 h-7 text-green-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">核心价值</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="font-semibold text-green-900 mb-2">✓ 准确性</div>
              <p className="text-gray-700 text-sm">需求明确后,AI 实现准确</p>
            </div>
            <div>
              <div className="font-semibold text-green-900 mb-2">✓ 可追溯性</div>
              <p className="text-gray-700 text-sm">每个决策都有记录</p>
            </div>
            <div>
              <div className="font-semibold text-green-900 mb-2">✓ 文档化</div>
              <p className="text-gray-700 text-sm">规范自动生成,与代码同步</p>
            </div>
            <div>
              <div className="font-semibold text-green-900 mb-2">✓ 团队友好</div>
              <p className="text-gray-700 text-sm">清晰的提案便于协作和交接</p>
            </div>
          </div>
        </div>

        {/* Personal Experience */}
        <div className="card bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
          <div className="flex items-center mb-4">
            <Target className="w-7 h-7 text-purple-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">开发者体验</h3>
          </div>
          <div className="space-y-4 text-gray-700">
            <p className="leading-relaxed">
              这才是 <span className="font-bold text-purple-700">AI 时代应该有的开发方式</span>。
              不是让 AI 瞎猜,而是:
            </p>
            <ol className="space-y-2 pl-4">
              <li className="flex items-start">
                <span className="font-bold text-purple-600 mr-2">1.</span>
                <span>我说清楚想要什么</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-purple-600 mr-2">2.</span>
                <span>AI 帮我把想法变成规范</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-purple-600 mr-2">3.</span>
                <span>我们一起审查确认</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-purple-600 mr-2">4.</span>
                <span>AI 精确实现</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-purple-600 mr-2">5.</span>
                <span>留下完整文档</span>
              </li>
            </ol>
            <div className="bg-purple-100 border-l-4 border-purple-600 p-4 rounded">
              <p className="font-medium text-purple-900">
                💡 这个流程可能比直接写代码多花 10 分钟,但节省的是几小时的返工和几周后"这代码到底为什么这么写"的困惑。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
