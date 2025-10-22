import React from 'react'
import { Package, Zap, Layers, History } from 'lucide-react'

export default function WhatIsOpenSpec() {
  const features = [
    {
      icon: Zap,
      title: '轻量级设计',
      items: ['不需要 API 密钥', '不需要复杂配置', '几条命令就能用起来'],
    },
    {
      icon: Package,
      title: '工具兼容性强',
      items: ['Claude Code', 'Cursor', 'GitHub Copilot', 'Windsurf 等'],
    },
    {
      icon: Layers,
      title: '为现有项目设计',
      items: ['专门为改进现有代码(1→n)设计', '而不仅仅是从零开始(0→1)', '双文件夹模型管理变更'],
    },
    {
      icon: History,
      title: '变更可追溯',
      items: ['提案文档(为什么做、做什么)', '设计决策(技术选型的理由)', '任务清单(分步骤实现)', '规范文档(系统应该如何工作)'],
    },
  ]

  return (
    <section id="what" className="section-container bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title text-center">OpenSpec 是什么?</h2>

        {/* Definition */}
        <div className="card bg-gradient-to-r from-primary-500 to-blue-600 text-white mb-12 text-center">
          <h3 className="text-2xl font-bold mb-3">一句话解释</h3>
          <p className="text-lg leading-relaxed">
            OpenSpec 是一个<span className="font-bold underline">命令行工具</span>,
            它帮你和 AI 助手建立一套<span className="font-bold underline">规范驱动的开发流程</span>,
            确保在写代码前,人和 AI 就"要做什么"达成一致。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="card hover:border-primary-300 border-2 border-transparent transition-all">
                <div className="flex items-center mb-4">
                  <div className="bg-primary-100 p-3 rounded-lg mr-3">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                </div>
                <ul className="space-y-2">
                  {feature.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
