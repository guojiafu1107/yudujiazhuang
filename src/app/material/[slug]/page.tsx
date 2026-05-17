import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, MapPin, Phone, ArrowLeft, TrendingUp, TrendingDown, Minus, CheckCircle, Heart } from "lucide-react";
import { materialProducts } from "@/lib/materialData";

export function generateStaticParams() {
  return materialProducts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = materialProducts.find((x) => x.slug === params.slug);
  if (!p) return { title: "未找到材料" };
  return {
    title: `${p.name} - 于都材料选购`,
    description: p.description,
  };
}

export default function MaterialDetailPage({ params }: { params: { slug: string } }) {
  const p = materialProducts.find((x) => x.slug === params.slug);
  if (!p) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4">
        <Link href="/material" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回材料首页
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* 头部 */}
          <div className="rounded-xl border bg-white p-6">
            <div className="flex flex-col sm:flex-row gap-5">
              <div className="h-32 w-32 rounded-xl bg-slate-100 shrink-0 flex items-center justify-center text-4xl">📦</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">{p.category}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{p.brand}</span>
                </div>
                <h1 className="text-xl font-bold text-slate-900">{p.name}</h1>
                <p className="text-sm text-slate-500 mt-1">{p.spec} · {p.origin}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.isMoistureProof && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                      <CheckCircle className="h-3 w-3" /> 防潮
                    </span>
                  )}
                  {p.isSuitableForOld && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">适老</span>
                  )}
                  {p.isSuitableForChild && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">适童</span>
                  )}
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{p.description}</p>
          </div>

          {/* 价格对比 */}
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4">价格对比</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-teal-200 bg-teal-50 p-4 text-center">
                <div className="text-xs text-teal-600 mb-1">于都参考价</div>
                <div className="text-xl font-bold text-teal-800">{p.priceYudu}</div>
                <div className="text-[10px] text-teal-500 mt-1">乐都/上欧/东部商贸城</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
                <div className="text-xs text-slate-500 mb-1">赣州对比价</div>
                <div className="text-xl font-bold text-slate-800">{p.priceGanzhou}</div>
                <div className="text-[10px] text-slate-400 mt-1">章贡区建材市场</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
                <div className="text-xs text-slate-500 mb-1">线上参考价</div>
                <div className="text-xl font-bold text-slate-800">{p.priceOnline}</div>
                <div className="text-[10px] text-slate-400 mt-1">京东/天猫旗舰店</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
              <span>价格趋势：</span>
              {p.trend === "up" && <TrendingUp className="h-3.5 w-3.5 text-rose-500" />}
              {p.trend === "down" && <TrendingDown className="h-3.5 w-3.5 text-emerald-500" />}
              {p.trend === "stable" && <Minus className="h-3.5 w-3.5 text-slate-400" />}
              <span>更新于 {p.updateDate}</span>
            </div>
          </div>

          {/* 参数表 */}
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4">核心参数</h2>
            <div className="divide-y divide-slate-100">
              {p.params.map((param) => (
                <div key={param.key} className="flex items-center justify-between py-2.5">
                  <span className="text-sm text-slate-500">{param.key}</span>
                  <span className="text-sm font-medium text-slate-900">{param.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 评价 */}
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4">用户评价</h2>
            <div className="space-y-4">
              {p.reviews.map((r, i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-900">{r.user}</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`h-3 w-3 ${j < r.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                  <p className="text-sm text-slate-600">{r.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          {/* 购买渠道 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">于都购买渠道</h3>
            <div className="space-y-3">
              {p.shops.map((shop, i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-3">
                  <div className="text-sm font-medium text-slate-900">{shop.name}</div>
                  <div className="mt-1 text-xs text-slate-500 flex items-center gap-1"><MapPin className="h-3 w-3" /> {shop.address}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{shop.market}</div>
                  <div className="mt-1 text-xs text-slate-500 flex items-center gap-1"><Phone className="h-3 w-3" /> {shop.phone}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 关联案例 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">使用该材料的案例</h3>
            <div className="space-y-2 text-sm">
              {p.relatedCases.map((caseId) => (
                <Link key={caseId} href={`/gallery/${caseId}`} className="block text-slate-600 hover:text-teal-700 transition-colors">
                  案例 #{caseId}
                </Link>
              ))}
            </div>
          </div>

          {/* 操作 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 rounded-lg bg-teal-700 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors">
              加入对比
            </button>
            <button className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center gap-1">
              <Heart className="h-4 w-4" /> 收藏
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
