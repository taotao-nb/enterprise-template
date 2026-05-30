import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="text-xl font-bold mb-3"><span className="text-primary-600">云帆</span>科技</div>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">专注为企业提供网站建设、小程序开发、管理系统定制等一站式数字化解决方案，用AI技术让交付更快更好。</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">快捷链接</h4>
          <div className="space-y-2">
            <Link href="/services" className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">服务项目</Link>
            <Link href="/cases" className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">成功案例</Link>
            <Link href="/about" className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">关于我们</Link>
            <Link href="/contact" className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">联系我们</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">联系方式</h4>
          <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
            <p>📧 hello@yunfan.tech</p>
            <p>📱 400-888-8888</p>
            <p>📍 杭州市余杭区未来科技城</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-4 border-t border-gray-100 dark:border-gray-800 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} 云帆科技. 保留所有权利.
      </div>
    </footer>
  )
}
