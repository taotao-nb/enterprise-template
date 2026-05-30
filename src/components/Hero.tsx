import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 dark:from-primary-950/30 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-xs font-medium mb-6">
          🚀 AI驱动开发，交付速度提升300%
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
          用<span className="text-primary-600">技术</span>驱动
          <br className="md:hidden" />企业<span className="text-primary-600">数字化</span>增长
        </h1>
        <p className="mt-6 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          从企业官网到管理系统，从小程序到数据平台。我们采用AI辅助开发，<br className="hidden md:block" />
          同等质量下交付速度快3倍，价格低20%。
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/25">
            免费获取方案 →
          </Link>
          <Link href="/cases" className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            查看成功案例
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
          {[
            { n: '200+', label: '完成项目' },
            { n: '98%', label: '客户满意度' },
            { n: '3x', label: '交付速度' },
            { n: '24h', label: '响应时间' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-600">{s.n}</div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
