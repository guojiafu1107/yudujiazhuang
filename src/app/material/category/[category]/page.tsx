import { notFound } from "next/navigation";
import Link from "next/link";
import { Grid3x3, ChevronRight, ArrowLeft, TrendingUp, TrendingDown, Minus, MapPin } from "lucide-react";
import { materialProducts, materialCategoriesFull } from "@/lib/materialData";

export function generateStaticParams() {
  return materialCategoriesFull.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }) {
  const cat = materialCategoriesFull.find((c) => c.slug === params.category);
  const name = cat ? cat.name : params.category;
  return {
    title: `${name}选购 - 于都材料选购`,
    description: `于都${name}价格对比、品牌推荐、建材市场购买渠道。`,
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = materialCategoriesFull.find((c) => c.slug === params.category);
  const products = materialProducts.filter((p) => p.category === (cat?.name || params.category));
  if (products.length === 0) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="mb-2">
        <Link href="/material" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回材料首页
        </Link>
      </div>
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 mb-3">
          <Grid3x3 className="h-4 w-4" /> {cat?.name || params.category}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{cat?.name || params.category}选购指南</h1>
        <p className="text-sm text-slate-500 mt-2">共 {products.length} 款产品，覆盖于都本地市场</p>
      </div>

      <div className="space-y-4">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/material/${p.slug}`}
            className="group flex flex-col sm:flex-row gap-4 rounded-xl border bg-white p-4 hover:border-teal-200 hover:shadow-md transition-all"
          >
            <div className="h-24 w-24 rounded-lg bg-slate-100 shrink-0 flex items-center justify-center text-3xl">📦</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{p.name}</h2>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">{p.brand}</span>
              </div>
              <p className="text-sm text-slate-500 line-clamp-2">{p.description}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] text-teal-700">{tag}</span>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {p.shops.length} 家门店</span>
                <span>更新 {p.updateDate}</span>
              </div>
            </div>
            <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1">
              <div className="text-lg font-bold text-rose-600">{p.priceYudu}</div>
              <div className="flex items-center gap-1">
                {p.trend === "up" && <TrendingUp className="h-3.5 w-3.5 text-rose-500" />}
                {p.trend === "down" && <TrendingDown className="h-3.5 w-3.5 text-emerald-500" />}
                {p.trend === "stable" && <Minus className="h-3.5 w-3.5 text-slate-400" />}
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 transition-colors hidden sm:block" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
