import React from 'react'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">关于 OpenSpec</h3>
            <p className="text-sm leading-relaxed">
              OpenSpec 是一个轻量级命令行工具,帮助开发者和 AI 助手建立规范驱动的开发流程。
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">技术栈</h3>
            <ul className="text-sm space-y-1">
              <li>• React 18</li>
              <li>• Vite</li>
              <li>• TailwindCSS</li>
              <li>• Lucide Icons</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p className="flex items-center justify-center">
            Made with <Heart className="w-4 h-4 mx-1 text-red-500" /> for better AI coding
          </p>
          <p className="mt-2 text-gray-500">© 2025 OpenSpec Demo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
