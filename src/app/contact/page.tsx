import ContactForm from '@/components/ContactForm'

export default function ContactPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">联系我们</span>
          <h1 className="mt-2 text-4xl font-bold">开始你的项目</h1>
          <p className="mt-3 text-gray-500 dark:text-gray-400">填写表单，我们会在24小时内联系你。</p>
        </div>
        <div className="max-w-xl mx-auto">
          <ContactForm />
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
          {[
            { icon: '📧', title: '邮箱', info: 'hello@yunfan.tech' },
            { icon: '📱', title: '电话', info: '400-888-8888' },
            { icon: '📍', title: '地址', info: '杭州市余杭区未来科技城' },
          ].map(c => (
            <div key={c.title}>
              <div className="text-2xl mb-2">{c.icon}</div>
              <div className="text-xs font-medium text-gray-400 mb-1">{c.title}</div>
              <div className="text-sm font-medium">{c.info}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
