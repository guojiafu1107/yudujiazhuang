import Link from "next/link";
import { Search, MapPin, Scale, ShoppingCart, Grid3x3, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { materialCategories } from "@/lib/data";
import { materialProducts, materialCategoriesFull, materialMarkets } from "@/lib/materialData";

export const metadata = {
  title: "材料选购 - 于都家装网",
  description: "于都建材市场实时价格对比，覆盖乐都建材市场、上欧建材城、赣州东部综合建材商贸城。",
};

export default function MaterialPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">材料选购中心</h1>
        <p className="text-sm text-slate-500 mt-2">于都本地建材价格透明化，支持多产品参数对比</p>
        <div className="mt-4 relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索瓷砖、涂料、卫浴..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
        </div>
      </div>

      {/* 品类快速入口 */}
      <div className="rounded-xl border bg-white p-5">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Grid3x3 className="h-5 w-5 text-teal-600" /> 按品类浏览
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {materialCategoriesFull.map((cat) => (
            <Link
              key={cat.slug}
              href={`/material/category/${cat.slug}`}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-100 p-3 hover:border-teal-200 hover:bg-teal-50/50 transition-all text-center"
            >
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">🏷️</div>
              <span className="text-sm font-medium text-slate-700">{cat.name}</span>
              <span className="text-[10px] text-slate-400">{cat.count} 款</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          {/* 硬装/软装分类 */}
          {materialCategories.map((cat) => (
            <div key={cat.name} className="rounded-xl border bg-white p-5">
              <h2 className="text-lg font-bold text-slate-900 mb-4">{cat.name}</h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {cat.children.map((child) => (
                  <Link
                    key={child.name}
                    href={`/material/category/${encodeURIComponent(child.name)}`}
                    className="flex flex-col items-center gap-2 rounded-xl border border-slate-100 p-4 hover:border-teal-200 hover:bg-teal-50/50 transition-all group"
                  >
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-lg group-hover:bg-teal-100 transition-colors">🏷️</div>
                    <span className="text-sm font-medium text-slate-700">{child.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* 热门材料列表 */}
          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">热门材料</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-teal-300 hover:text-teal-700 transition-colors">
                  <Scale className="h-3.5 w-3.5" /> 对比
                </button>
                <button className="flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-800 transition-colors">
                  <ShoppingCart className="h-3.5 w-3.5" /> 团购
                </button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {materialProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/material/${p.slug}`}
                  className="flex items-start gap-3 rounded-lg border border-slate-100 p-3 hover:border-teal-200 transition-colors group"
                >
                  <div className="h-16 w-16 rounded-lg bg-slate-100 shrink-0 flex items-center justify-center text-2xl">📦</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{p.name}</div>
                    <div className="mt-1 text-xs text-slate-500 flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.shops[0].market}</div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {p.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full bg-teal-50 px-1.5 py-0.5 text-[10px] text-teal-700">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-rose-600">{p.priceYudu}</div>
                    <div className="flex items-center justify-end gap-0.5 mt-0.5">
                      {p.trend === "up" && <TrendingUp className="h-3 w-3 text-rose-500" />}
                      {p.trend === "down" && <TrendingDown className="h-3 w-3 text-emerald-500" />}
                      {p.trend === "stable" && <Minus className="h-3 w-3 text-slate-400" />}
                    </div>
                    <div className="text-[10px] text-slate-400">{p.updateDate}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* 品牌地图 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">建材市场地图</h3>
            <div className="rounded-lg bg-slate-100 h-40 flex items-center justify-center text-slate-400 text-sm">
              <div className="text-center">
                <MapPin className="h-6 w-6 mx-auto mb-1" />
                <span>于都建材市场地图</span>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {materialMarkets.map((m) => (
                <div key={m.name} className="rounded-lg border border-slate-100 p-2.5">
                  <div className="text-sm font-medium text-slate-800">{m.name}</div>
                  <div className="text-xs text-slate-500">{m.address}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{m.shops}家店铺 · {m.brands}个品牌</div>
                </div>
              ))}
            </div>
          </div>

          {/* 价格锚点 */}
          <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
            <h3 className="text-sm font-bold text-amber-900 mb-2">价格锚点提示</h3>
            <p className="text-xs text-amber-700 leading-relaxed">
              瓷砖门店标价通常可打 5-6 折，卫浴约 6-7 折，地板约 6.5-7.5 折。本站显示的是于都市场参考价，实际成交价因渠道和量而异。
            </p>
          </div>

          {/* 防潮推荐 */}
          <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
            <h3 className="text-sm font-bold text-blue-900 mb-2">于都防潮精选</h3>
            <div className="space-y-2">
              {materialProducts.filter((p) => p.isMoistureProof).map((p) => (
                <Link key={p.id} href={`/material/${p.slug}`} className="block text-xs text-blue-700 hover:text-blue-900 transition-colors">
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
