import React, { useState } from 'react'
import { Terminal, Copy, Check, Download, Rocket, FileText, Sparkles, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

export default function QuickStart() {
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [hoveredStep, setHoveredStep] = useState(null)

  const steps = [
    {
      icon: Download,
      title: '1. 安装',
      time: '1分钟',
      command: 'npm install -g @fission-ai/openspec@latest',
      description: '使用 npm 全局安装 OpenSpec',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
    },
    {
      icon: Rocket,
      title: '2. 初始化项目',
      time: '2分钟',
      command: 'cd your-project\nopenspec init',
      description: '在你的项目目录中初始化 OpenSpec,选择你使用的 AI 工具',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: FileText,
      title: '3. 填充项目信息',
      time: '2分钟',
      command: '# 让 AI 帮你填写 openspec/project.md\n# 描述项目背景和技术栈',
      description: '完善项目文档,帮助 AI 更好地理解你的项目',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
    },
    {
      icon: Sparkles,
      title: '4. 创建第一个提案',
      time: '开始使用',
      command: '/openspec:proposal [你想要的功能]',
      description: '在你的 AI 编码助手中使用命令创建提案',
      alternative: 'I want to add [功能描述]. Please create an OpenSpec proposal.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50',
    },
  ]

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section id="quickstart" className="section-container relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-white to-purple-50/30 -z-10"></div>
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title text-center"
        >
          快速开始
        </motion.h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          5 分钟即可上手 OpenSpec,开始你的规范驱动开发之旅
        </p>

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredStep(index)}
                onHoverEnd={() => setHoveredStep(null)}
                className={`relative card bg-gradient-to-br ${step.bgColor} border-2 border-transparent hover:border-opacity-50 transition-all duration-300 overflow-hidden`}
                style={{
                  borderImage: hoveredStep === index ? `linear-gradient(135deg, ${step.color}) 1` : 'none'
                }}
              >
                {/* Animated background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0`}
                  animate={{ opacity: hoveredStep === index ? 0.05 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Large background icon */}
                <motion.div
                  className="absolute -right-8 -top-8 opacity-5"
                  animate={{ 
                    rotate: hoveredStep === index ? 360 : 0,
                    scale: hoveredStep === index ? 1.2 : 1
                  }}
                  transition={{ duration: 0.8 }}
                >
                  <Icon className="w-40 h-40 text-gray-900" />
                </motion.div>

                <div className="relative z-10 flex items-start">
                  {/* Icon Badge */}
                  <motion.div
                    className={`relative flex-shrink-0 mr-4`}
                    animate={{ 
                      scale: hoveredStep === index ? [1, 1.1, 1] : 1,
                      rotate: hoveredStep === index ? [0, 5, -5, 0] : 0
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    {/* Time badge */}
                    <div className="absolute -bottom-2 -right-2 bg-white px-2 py-1 rounded-full text-xs font-bold text-gray-700 shadow-md border-2 border-white">
                      {step.time}
                    </div>
                  </motion.div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{step.description}</p>

                    {/* Command Block */}
                    <div className="relative group">
                      <motion.div 
                        className="code-block relative"
                        whileHover={{ scale: 1.01 }}
                      >
                        <pre className="whitespace-pre-wrap">{step.command}</pre>
                        
                        {/* Copy button */}
                        <motion.button
                          onClick={() => copyToClipboard(step.command, index)}
                          className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          title="复制代码"
                        >
                          <motion.div
                            initial={false}
                            animate={{ rotate: copiedIndex === index ? 360 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            {copiedIndex === index ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-300" />
                            )}
                          </motion.div>
                        </motion.button>

                        {/* Copied notification */}
                        {copiedIndex === index && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute top-2 right-14 bg-green-500 text-white text-xs px-3 py-1 rounded-md"
                          >
                            已复制!
                          </motion.div>
                        )}
                      </motion.div>
                    </div>

                    {/* Alternative */}
                    {step.alternative && (
                      <motion.div 
                        className="mt-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ delay: 0.2 }}
                      >
                        <p className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-yellow-500" />
                          或者使用自然语言:
                        </p>
                        <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 text-sm text-gray-700 italic border-l-4 border-yellow-400">
                          {step.alternative}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Progress indicator */}
                {index < steps.length - 1 && (
                  <motion.div
                    className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 z-20"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
