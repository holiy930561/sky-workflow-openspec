import React from 'react'
import { FileEdit, Eye, Code, TestTube, Archive, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Workflow() {
  const steps = [
    {
      number: 1,
      icon: FileEdit,
      title: '创建',
      subtitle: '起草提案',
      coreCommand: '/openspec:proposal 描述',
      checkCommand: 'openspec list',
      completion: '变更目录已生成',
      description: '你告诉 AI 想要什么功能,AI 会:',
      points: [
        '询问关键细节(避免误解)',
        '生成完整提案文档',
        '列出实现任务清单',
      ],
      highlight: '这一步不写代码,只是把需求说清楚',
      color: 'blue',
    },
    {
      number: 2,
      icon: Eye,
      title: '评审',
      subtitle: '人和 AI 达成一致',
      coreCommand: 'openspec show 名称',
      checkCommand: 'openspec validate 名称',
      completion: '提案内容完善',
      description: '你和 AI 一起审查提案:',
      points: [
        '需求对不对?',
        '技术方案合理吗?',
        '有没有遗漏的地方?',
      ],
      highlight: '可以反复修改,直到完全满意',
      color: 'green',
    },
    {
      number: 3,
      icon: Code,
      title: '实施',
      subtitle: 'AI 按规范写代码',
      coreCommand: '/openspec:apply 名称',
      checkCommand: 'cat changes/名称/tasks.md',
      completion: '所有任务完成 ✓',
      description: '提案批准后,AI 开始写代码:',
      points: [
        '严格按照规范实现',
        '逐个完成任务清单',
        '标记完成进度',
      ],
      highlight: '如果发现问题,可以随时修复,重新测试',
      color: 'purple',
    },
    {
      number: 4,
      icon: TestTube,
      title: '测试',
      subtitle: '验证功能正常',
      coreCommand: '手动功能测试',
      checkCommand: '验收标准检查',
      completion: '功能验证通过',
      description: '功能实现后进行测试:',
      points: [
        '手动功能测试',
        '验收标准检查',
        '确认符合预期',
      ],
      highlight: '确保功能质量,避免遗漏问题',
      color: 'indigo',
    },
    {
      number: 5,
      icon: Archive,
      title: '归档',
      subtitle: '更新项目文档',
      coreCommand: '/openspec:archive 名称',
      checkCommand: 'openspec list',
      completion: '变更归档,规范更新',
      description: '功能完成并测试通过后:',
      points: [
        '变更归档保存',
        '规范合并到项目文档',
        '系统状态更新',
      ],
      highlight: '整个项目有了清晰的"演进历史"',
      color: 'orange',
    },
  ]

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: 'bg-blue-100 text-blue-600',
      number: 'bg-blue-600',
      highlight: 'bg-blue-100 text-blue-800',
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: 'bg-green-100 text-green-600',
      number: 'bg-green-600',
      highlight: 'bg-green-100 text-green-800',
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      icon: 'bg-purple-100 text-purple-600',
      number: 'bg-purple-600',
      highlight: 'bg-purple-100 text-purple-800',
    },
    indigo: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      icon: 'bg-indigo-100 text-indigo-600',
      number: 'bg-indigo-600',
      highlight: 'bg-indigo-100 text-indigo-800',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      icon: 'bg-orange-100 text-orange-600',
      number: 'bg-orange-600',
      highlight: 'bg-orange-100 text-orange-800',
    },
  }

  return (
    <section id="workflow" className="section-container relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-white to-blue-50/30 -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title text-center"
        >
          五步工作流程
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12 text-lg"
        >
          OpenSpec 遵循一个清晰的五步工作流,确保每个环节都可控
        </motion.p>

        {/* Workflow Steps - Grid Layout for Desktop */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            const colors = colorClasses[step.color]

            return (
              <motion.div 
                key={step.number} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col h-full"
              >
                <div className={`glass-effect ${colors.bg} border-2 ${colors.border} h-full flex flex-col rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden`}>
                  {/* Number Badge - Top */}
                  <div className={`${colors.number} text-white px-3 py-3 text-center font-bold flex items-center justify-center`}>
                    <span className="text-2xl mr-2">{step.number}</span>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-1 text-center">{step.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 text-center">{step.subtitle}</p>

                    {/* Commands */}
                    <div className="mb-3 space-y-2">
                      <div className="bg-white/80 px-3 py-2 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">核心命令</p>
                        <code className="text-xs font-mono text-gray-800">{step.coreCommand}</code>
                      </div>
                      <div className="bg-white/80 px-3 py-2 rounded-lg border border-gray-200">
                        <p className="text-xs text-gray-500 mb-1">检查命令</p>
                        <code className="text-xs font-mono text-gray-800">{step.checkCommand}</code>
                      </div>
                    </div>

                    {/* Completion */}
                    <div className={`${colors.highlight} px-3 py-2 rounded-lg text-center mb-3`}>
                      <span className="text-xs font-medium">✓ {step.completion}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-700 mb-2 font-medium">{step.description}</p>

                    {/* Points */}
                    <ul className="space-y-1 flex-1">
                      {step.points.map((point, idx) => (
                        <li key={idx} className="flex items-start text-xs">
                          <span className="text-gray-600 mr-2">•</span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Arrow for mobile view */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-3 lg:hidden">
                    <ArrowRight className="w-6 h-6 text-gray-400 transform rotate-90" />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Flow Arrow for Desktop */}
        <div className="hidden lg:flex justify-center items-center mt-8">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-100 via-green-100 to-orange-100 px-6 py-3 rounded-full border-2 border-gray-300 shadow-lg">
            <span className="text-sm font-bold text-gray-700">工作流方向</span>
            <ArrowRight className="w-5 h-5 text-gray-700" />
            <ArrowRight className="w-5 h-5 text-gray-700" />
            <ArrowRight className="w-5 h-5 text-gray-700" />
          </div>
        </div>
      </div>
    </section>
  )
}
