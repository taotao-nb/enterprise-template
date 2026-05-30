import Services from '@/components/Services'
import CTA from '@/components/CTA'

export default function ServicesPage() {
  return (
    <>
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">服务项目</span>
          <h1 className="mt-2 text-4xl font-bold">完整技术栈覆盖</h1>
          <p className="mt-3 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">从前端到后端，从Web到小程序，我们都能做。</p>
        </div>
      </section>
      <Services />
      <CTA />
    </>
  )
}
