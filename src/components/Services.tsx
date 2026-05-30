const services = [
  {
    icon: '🌐',
    title: '企业官网建设',
    price: '¥3,000起',
    items: ['定制UI设计', '响应式适配', 'SEO优化', '后台CMS', '1年免费维护'],
  },
  {
    icon: '📱',
    title: '微信小程序',
    price: '¥10,000起',
    items: ['电商/预约/展示', '微信支付集成', '用户会员系统', '数据看板', '云端部署'],
  },
  {
    icon: '⚙️',
    title: '后台管理系统',
    price: '¥8,000起',
    items: ['数据CRUD管理', '权限角色系统', '数据可视化报表', '导入导出Excel', '操作日志审计'],
  },
  {
    icon: '📊',
    title: '数据可视化大屏',
    price: '¥5,000起',
    items: ['ECharts动态图表', '实时数据接入', '自适应分辨率', '动效交互', '多屏适配'],
  },
  {
    icon: '🔌',
    title: 'API接口开发',
    price: '¥3,000起',
    items: ['RESTful / GraphQL', '高并发架构', '接口文档自动生成', '鉴权&限流', '数据清洗转换'],
  },
  {
    icon: '🤖',
    title: 'AI应用集成',
    price: '¥10,000起',
    items: ['智能客服/Chatbot', '企业知识库', 'AI内容生成', '图像识别', '数据分析预测'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">服务项目</span>
          <h2 className="mt-2 text-3xl font-bold">一站式技术解决方案</h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">从咨询到交付，从开发到运维，你只需要对接我们一个团队。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => (
            <div key={s.title} className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-accent-50 dark:bg-accent-950 flex items-center justify-center text-xl mb-4">{s.icon}</div>
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold">{s.title}</h3>
                <span className="text-sm font-bold text-primary-600">{s.price}</span>
              </div>
              <ul className="space-y-2">
                {s.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
