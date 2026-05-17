import Link from "next/link";
import { Search, ArrowRight, TrendingUp, TrendingDown, Minus, MessageCircle, Eye, Heart, Bookmark, Calculator } from "lucide-react";
import { quickEntries, hotMaterials, topServices, galleryCases, budgetShares, hotQuestions } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-800 to-teal-950 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              已收录 200+ 材料 · 50+ 服务商 · 100+ 本地案例
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-4">
              于都家装行业的
              <br />
              <span className="text-teal-200">维基百科 + 大众点评</span>
            </h1>
            <p className="text-base sm:text-lg text-teal-100 mb-8">
              打破信息不对称，让本地装修价格透明化、材料可对比、服务商可追溯
            </p>
            <div className="mx-auto flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-lg">
              <Search className="ml-3 h-5 w-5 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="搜索：于都卫生间防水 / 现代简约案例 / 瓷砖价格..."
                className="flex-1 bg-transparent px-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button className="rounded-full bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors shrink-0">
                搜索
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-teal-200">
              <span>热门搜索：</span>
              {["于都瓷砖价格", "102㎡预算", "回南天防潮", "半包多少钱", "嘉福尊品案例"].map((t) => (
                <span key={t} className="cursor-pointer rounded-full bg-white/10 px-2.5 py-1 hover:bg-white/20 transition-colors">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 快速入口 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickEntries.map((entry) => (
            <Link
              key={entry.title}
              href={entry.href}
              className={`group relative overflow-hidden rounded-xl border p-5 transition-all hover:-translate-y-1 hover:shadow-md ${entry.color}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">{entry.title}</h3>
                  <p className="mt-1 text-sm opacity-80">{entry.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 opacity-50 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 灵感图库瀑布流 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">于都本地灵感案例</h2>
            <p className="text-sm text-slate-500 mt-0.5">真实小区 · 真实户型 · 真实预算</p>
          </div>
          <Link href="/gallery" className="text-sm font-medium text-teal-700 hover:text-teal-800 flex items-center gap-1">
            查看更多 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCases.map((item) => (
            <Link key={item.id} href={`/gallery`} className="group block overflow-hidden rounded-xl border bg-white hover:shadow-lg transition-all">
              <div className="relative aspect-[4/3] bg-slate-100">
                <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                  <span className="text-4xl font-bold opacity-20">案例</span>
                </div>
                <div className="absolute top-2 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">{item.style}</div>
                <div className="absolute top-2 right-2 rounded bg-teal-600 px-2 py-0.5 text-xs text-white">{item.area}</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{item.title}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{tag}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> 24</span>
                  <span className="flex items-center gap-1"><Bookmark className="h-3 w-3" /> 8</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 两栏：热门材料 + 口碑服务商 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">本周热门材料榜</h2>
              <Link href="/material" className="text-sm text-teal-700 hover:text-teal-800">更多</Link>
            </div>
            <div className="space-y-3">
              {hotMaterials.map((m, i) => (
                <div key={m.name} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 hover:border-teal-200 transition-colors">
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    i < 3 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                  }`}>{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.shop}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-slate-900">{m.price}</div>
                    <div className="flex items-center justify-end gap-0.5">
                      {m.trend === "up" && <TrendingUp className="h-3 w-3 text-rose-500" />}
                      {m.trend === "down" && <TrendingDown className="h-3 w-3 text-emerald-500" />}
                      {m.trend === "stable" && <Minus className="h-3 w-3 text-slate-400" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">口碑服务商推荐</h2>
              <Link href="/service" className="text-sm text-teal-700 hover:text-teal-800">更多</Link>
            </div>
            <div className="space-y-3">
              {topServices.map((s) => (
                <div key={s.name} className="flex items-start gap-3 rounded-lg border border-slate-100 p-3 hover:border-teal-200 transition-colors">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 font-bold text-sm">
                    {s.name.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">{s.name}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">{s.type}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        <span className="text-sm font-bold text-amber-500">{s.rating}</span>
                        <span className="text-xs text-slate-400">分</span>
                      </div>
                      <span className="text-xs text-slate-400">{s.reviews}条评价</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {s.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] text-teal-700">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 真实预算晒单 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-teal-600" />
              <h2 className="text-lg font-bold text-slate-900">真实业主晒账单</h2>
            </div>
            <Link href="/budget" className="text-sm text-teal-700 hover:text-teal-800 flex items-center gap-1">
              查看预算工具 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {budgetShares.map((b, i) => (
              <div key={i} className="rounded-lg border border-slate-100 p-4 hover:border-teal-200 transition-colors bg-slate-50/50">
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-teal-700">{b.total}</span>
                  <span className="text-xs text-slate-500">{b.type}</span>
                </div>
                <div className="mt-2 text-sm text-slate-700">{b.area} · {b.style}</div>
                <div className="mt-1 text-xs text-slate-400">{b.city} · {b.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 社区热帖 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-teal-600" />
              <h2 className="text-lg font-bold text-slate-900">精选问答</h2>
            </div>
            <Link href="/community" className="text-sm text-teal-700 hover:text-teal-800 flex items-center gap-1">
              进入社区 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {hotQuestions.map((q) => (
              <div key={q.id} className="flex items-center justify-between py-3 hover:bg-slate-50 px-2 rounded transition-colors cursor-pointer">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0 rounded bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">{q.tag}</span>
                  <span className="text-sm text-slate-900 truncate">{q.title}</span>
                </div>
                <div className="hidden sm:flex items-center gap-3 shrink-0 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {q.answers}</span>
                  <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {q.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 城市专项标记 */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-xl bg-teal-50 border border-teal-100 p-5">
          <h3 className="text-base font-bold text-teal-900 mb-2">于都气候专项指南</h3>
          <p className="text-sm text-teal-700 mb-3">
            于都属亚热带季风气候，梅雨季节长、回南天频繁，本站所有内容已标注「于都适用」标签，并收录防潮防霉专项方案。
          </p>
          <div className="flex flex-wrap gap-2">
            {["梅雨季施工", "回南天防潮", "一楼防水", "防霉涂料", "防潮板材"].map((t) => (
              <span key={t} className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-800">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
