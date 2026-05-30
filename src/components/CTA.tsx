export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-accent-600">
      <div className="max-w-3xl mx-auto px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold">准备好加速你的项目了吗？</h2>
        <p className="mt-4 text-lg text-white/80">今天联系我们，免费获取技术方案和报价。没有任何套路，不满意随时中止。</p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-white text-primary-600 font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            立即咨询 →
          </a>
        </div>
        <p className="mt-6 text-sm text-white/60">首次合作企业官网开发享8折优惠</p>
      </div>
    </section>
  )
}
