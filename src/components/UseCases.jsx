import React, { useState } from 'react'
import { CheckCircle2, XCircle, Sparkles, Zap, Users, Code2, Lightbulb, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

export default function UseCases() {
  const [hoveredGood, setHoveredGood] = useState(null)
  const [hoveredBad, setHoveredBad] = useState(null)

  const goodCases = [
    {
      icon: Code2,
      title: '改进现有项目(1→n)',
      description: 'OpenSpec 专门为此设计。双文件夹模型(specs/ 存放当前状态,changes/ 存放提议更新)让复杂的功能演进变得清晰可管理。',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Sparkles,
      title: '需要高质量的场景',
      description: '当你需要准确的实现、清晰的文档、可追溯的决策、团队协作时,OpenSpec 能提供规范化的支持。',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Zap,
      title: '使用 AI 编码助手',
      description: 'OpenSpec 的核心就是帮助 AI 更好地理解和实现你的需求。如果你已经在用 Claude Code、Cursor 等工具,OpenSpec 会让你的效率翻倍。',
      color: 'from-purple-400 to-pink-500',
    },
  ]

  const badCases = [
    {
      icon: Lightbulb,
      title: '原型快速验证',
      description: '如果你只是想快速试试一个想法,直接让 AI 写可能更快。OpenSpec 的流程会增加一些前期时间(虽然能节省后期时间)。',
      color: 'from-orange-400 to-red-400',
    },
    {
      icon: Clock,
      title: '一次性脚本',
      description: '写个几十行的小工具脚本,不需要 OpenSpec 的完整流程。',
      color: 'from-red-400 to-pink-400',
    },
    {
      icon: Users,
      title: '探索阶段项目',
      description: '如果你连大概想要什么都不知道,OpenSpec 帮不了你。它的价值在于帮你把想法变成清晰的规范,而不是帮你想出想法。',
      color: 'from-yellow-400 to-orange-400',
    },
  ]

  return (
    <section id="usecases" className="section-container relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/30 via-white to-blue-50/30 -z-10"></div>
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title text-center"
        >
          适用场景
        </motion.h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          了解 OpenSpec 适合和不适合的场景,让你做出正确的选择
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Good Cases */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="flex items-center mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <CheckCircle2 className="w-8 h-8 text-green-600 mr-3" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900">✅ 适合使用</h3>
            </motion.div>
            <div className="space-y-4">
              {goodCases.map((useCase, index) => {
                const Icon = useCase.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -5 }}
                    onHoverStart={() => setHoveredGood(index)}
                    onHoverEnd={() => setHoveredGood(null)}
                    className="relative card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${useCase.color} opacity-0`}
                      animate={{ opacity: hoveredGood === index ? 0.1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Icon with animation */}
                    <motion.div
                      className="absolute -right-4 -top-4 opacity-10"
                      animate={{ 
                        rotate: hoveredGood === index ? 360 : 0,
                        scale: hoveredGood === index ? 1.2 : 1
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-24 h-24 text-green-600" />
                    </motion.div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <motion.div
                          animate={{ 
                            scale: hoveredGood === index ? [1, 1.2, 1] : 1,
                            rotate: hoveredGood === index ? [0, 10, -10, 0] : 0
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-6 h-6 text-green-600" />
                        </motion.div>
                        <h4 className="font-bold text-lg text-green-900">{useCase.title}</h4>
                      </div>
                      <motion.p 
                        className="text-gray-700 text-sm leading-relaxed"
                        animate={{ x: hoveredGood === index ? 5 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {useCase.description}
                      </motion.p>
                    </div>

                    {/* Shine effect on hover */}
                    {hoveredGood === index && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.6 }}
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Bad Cases */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="flex items-center mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <XCircle className="w-8 h-8 text-red-600 mr-3" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900">❌ 不适合使用</h3>
            </motion.div>
            <div className="space-y-4">
              {badCases.map((useCase, index) => {
                const Icon = useCase.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -5 }}
                    onHoverStart={() => setHoveredBad(index)}
                    onHoverEnd={() => setHoveredBad(null)}
                    className="relative card bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 hover:border-red-400 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${useCase.color} opacity-0`}
                      animate={{ opacity: hoveredBad === index ? 0.1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Icon with animation */}
                    <motion.div
                      className="absolute -right-4 -top-4 opacity-10"
                      animate={{ 
                        rotate: hoveredBad === index ? -360 : 0,
                        scale: hoveredBad === index ? 1.2 : 1
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-24 h-24 text-red-600" />
                    </motion.div>

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-2">
                        <motion.div
                          animate={{ 
                            scale: hoveredBad === index ? [1, 1.2, 1] : 1,
                            rotate: hoveredBad === index ? [0, -10, 10, 0] : 0
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-6 h-6 text-red-600" />
                        </motion.div>
                        <h4 className="font-bold text-lg text-red-900">{useCase.title}</h4>
                      </div>
                      <motion.p 
                        className="text-gray-700 text-sm leading-relaxed"
                        animate={{ x: hoveredBad === index ? 5 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {useCase.description}
                      </motion.p>
                    </div>

                    {/* Shine effect on hover */}
                    {hoveredBad === index && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 0.6 }}
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
          className="mt-12 card bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-300 text-center relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-5"
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <p className="text-lg text-gray-800 relative z-10">
            <motion.span 
              className="font-bold inline-block"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              💡
            </motion.span>
            <span className="font-bold"> 建议:</span> 对于中大型项目的功能迭代,
            OpenSpec 能显著提升开发质量和团队协作效率
          </p>
        </motion.div>
      </div>
    </section>
  )
}
