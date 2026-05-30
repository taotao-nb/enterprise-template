import CTA from '@/components/CTA'

const cases = [
  { title: '某新能源企业官网', tag: '企业官网', desc: 'Next.js + Tailwind，响应式设计，Lighthouse评分98，3天交付。', result: '上线首月流量提升300%' },
  { title: '某连锁超市小程序', tag: '微信小程序', desc: 'uni-app开发的O2O电商小程序，含会员积分、优惠券、门店导航。', result: '月订单量突破5000单' },
  { title: '某物流公司后台系统', tag: '管理系统', desc: 'React + Ant Design Pro，管理1000+司机和车辆，路线优化调度。', result: '运营效率提升60%' },
  { title: '某市政府数据大屏', tag: '可视化大屏', desc: 'ECharts + WebSocket实时展示城市运行数据，4K分辨率适配。', result: '获得省级智慧城市奖项' },
  { title: '某电商平台API网关', tag: 'API开发', desc: 'NestJS微服务架构，日处理100万+请求，99.99%可用性。', result: '系统稳定运行18个月无宕机' },
  { title: '某律所AI智能问答', tag: 'AI应用', desc: '基于RAG + 大模型的法律问答系统，支持50万条法规检索。', result: '咨询效率提升10倍' },
]

export default function CasesPage() {
  return (
    <>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">成功案例</span>
          <h1 className="mt-2 text-4xl font-bold">他们已经在用我们的方案</h1>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">每一个项目都是定制的，每一个案例都是真实的。</p>
        </div>
      </section>
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cases.map(c => (
            <div key={c.title} className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-600">{c.tag}</span>
              <h3 className="mt-3 font-semibold text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{c.desc}</p>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <span className="text-green-500 font-semibold text-sm">📈 {c.result}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
