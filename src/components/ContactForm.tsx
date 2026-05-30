'use client'
import { useState, type FormEvent } from 'react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  if (sent) return (
    <div className="text-center py-16">
      <div className="text-5xl mb-4">✅</div>
      <h3 className="text-2xl font-bold mb-2">提交成功！</h3>
      <p className="text-gray-500 dark:text-gray-400">我们会在24小时内与你联系</p>
    </div>
  )

  return (
    <form onSubmit={handle} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">姓名 *</label>
          <input required type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow" placeholder="你的姓名" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">手机号 *</label>
          <input required type="tel" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow" placeholder="你的手机号" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">公司名称</label>
        <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow" placeholder="你的公司（选填）" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">项目需求 *</label>
        <select required className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow">
          <option value="">请选择</option>
          <option>企业官网建设</option>
          <option>微信小程序开发</option>
          <option>后台管理系统</option>
          <option>数据可视化大屏</option>
          <option>API接口开发</option>
          <option>AI应用集成</option>
          <option>其他</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5">需求描述</label>
        <textarea rows={4} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow resize-none" placeholder="描述你的项目需求、预算范围和时间要求..." />
      </div>
      <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 disabled:opacity-60 transition-colors shadow-lg shadow-primary-600/25">
        {loading ? '提交中...' : '提交需求'}
      </button>
    </form>
  )
}
