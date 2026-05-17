import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white font-bold text-sm">
                于
              </div>
              <span className="text-lg font-bold text-white">于都家装网</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              于都县最值得信赖的家装信息整合平台，打破信息不对称，让装修更透明。
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">快速入口</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/baike" className="hover:text-white transition-colors">装修百科</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">灵感图库</Link></li>
              <li><Link href="/material" className="hover:text-white transition-colors">材料选购</Link></li>
              <li><Link href="/service" className="hover:text-white transition-colors">服务商目录</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">热门内容</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/baike" className="hover:text-white transition-colors">于都梅雨季施工指南</Link></li>
              <li><Link href="/baike" className="hover:text-white transition-colors">回南天材料选择</Link></li>
              <li><Link href="/budget" className="hover:text-white transition-colors">装修预算计算器</Link></li>
              <li><Link href="/community" className="hover:text-white transition-colors">社区问答</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">关于我们</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">平台介绍</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">服务商入驻</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">联系我们</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">隐私政策</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          <p> 于都家装信息网 版权所有 | 赣ICP备XXXXXXXX号</p>
        </div>
      </div>
    </footer>
  );
}
