const features = [
  {
    icon: '⚡',
    title: '极速交付',
    desc: 'AI辅助开发，模板化复用，企业官网3-5个工作日交付，比传统开发快3倍。',
  },
  {
    icon: '🎨',
    title: '定制设计',
    desc: '拒绝千篇一律的模板，每个项目量身定制UI设计，打造独特品牌形象。',
  },
  {
    icon: '📱',
    title: '全平台响应式',
    desc: '一套代码适配PC、平板、手机，确保在任何设备上都有完美体验。',
  },
  {
    icon: '🔍',
    title: 'SEO优化',
    desc: '内置搜索引擎优化，结构化数据和语义化HTML，让客户更容易找到你。',
  },
  {
    icon: '🔒',
    title: '安全可靠',
    desc: 'HTTPS加密、防SQL注入、XSS防护、数据备份，全方位安全保障。',
  },
  {
    icon: '🛠️',
    title: '持续维护',
    desc: '项目交付不是终点，提供7x24小时技术支持和定期系统升级服务。',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">为什么选择我们</span>
          <h2 className="mt-2 text-3xl font-bold">用技术重新定义外包体验</h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">传统外包慢、贵、质量不可控。我们通过AI改变了这一切。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-lg transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-950 flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
