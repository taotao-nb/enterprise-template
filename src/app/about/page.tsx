import CTA from '@/components/CTA'

export default function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">关于我们</span>
          <h1 className="mt-2 text-4xl font-bold">一个用AI重新定义外包的团队</h1>
          <p className="mt-6 text-gray-500 dark:text-gray-400 leading-relaxed">
            我们是一支由全栈工程师和AI专家组成的团队。在AI辅助开发的浪潮中，
            我们率先将AI融入到软件开发的每一个环节——从需求分析到架构设计，
            从代码编写到测试部署。这使得我们的开发效率是传统团队的3倍，
            但价格却比市场低20%。
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { n: '2022', label: '成立年份' },
            { n: '15+', label: '团队成员' },
            { n: '200+', label: '完成项目' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-primary-600">{s.n}</div>
              <div className="text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">技术栈</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { name: 'React / Next.js', tag: '前端' },
              { name: 'Vue 3 / uni-app', tag: '前端' },
              { name: 'Node.js / NestJS', tag: '后端' },
              { name: 'Python / FastAPI', tag: '后端' },
              { name: 'PostgreSQL / MySQL', tag: '数据库' },
              { name: 'Redis / MongoDB', tag: '缓存' },
              { name: 'Docker / K8s', tag: '运维' },
              { name: 'AWS / 阿里云', tag: '云服务' },
            ].map(t => (
              <div key={t.name} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="font-medium text-sm">{t.name}</div>
                <div className="text-xs text-gray-400 mt-1">{t.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
