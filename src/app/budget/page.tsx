"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, AlertTriangle, FileText } from "lucide-react";
import { budgetItems, budgetShares } from "@/lib/data";

export default function BudgetPage() {
  const [area, setArea] = useState("102");
  const [type, setType] = useState("全包");
  const [style, setStyle] = useState("现代简约");
  const [level, setLevel] = useState("品质");

  const areaNum = parseInt(area) || 100;
  const basePrice = level === "简装" ? 900 : level === "品质" ? 1400 : 2000;
  const total = areaNum * basePrice;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">预算工具中心</h1>
        <p className="text-sm text-slate-500 mt-2">基于于都本地价格中位数，生成精准装修预算</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center gap-2 mb-5">
              <Calculator className="h-5 w-5 text-teal-600" />
              <h2 className="text-lg font-bold text-slate-900">智能预算生成器</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-5">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">建筑面积（㎡）</label>
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">装修类型</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-400">
                  <option>半包</option>
                  <option>全包</option>
                  <option>整装</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">装修风格</label>
                <select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-400">
                  <option>现代简约</option>
                  <option>新中式</option>
                  <option>轻奢</option>
                  <option>奶油风</option>
                  <option>日式原木</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">装修档次</label>
                <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-400">
                  <option>简装</option>
                  <option>品质</option>
                  <option>轻奢</option>
                </select>
              </div>
            </div>

            <div className="rounded-lg bg-teal-50 border border-teal-100 p-4 mb-5">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-teal-700">预估总预算：</span>
                <span className="text-2xl font-bold text-teal-800">{(total / 10000).toFixed(1)} 万</span>
                <span className="text-xs text-teal-600">（{areaNum}㎡ × {basePrice}元/㎡）</span>
              </div>
            </div>

            <div className="space-y-2">
              {budgetItems.map((item) => {
                const val = total * item.ratio;
                return (
                  <div key={item.category} className="flex items-center gap-3">
                    <div className="w-20 shrink-0 text-sm text-slate-600">{item.category}</div>
                    <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-teal-500"
                        style={{ width: `${item.ratio * 100}%` }}
                      />
                    </div>
                    <div className="w-20 text-right shrink-0 text-sm font-medium text-slate-700">
                      {(val / 10000).toFixed(1)}万
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800 transition-colors">
                保存预算方案
              </button>
              <button className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-1">
                <FileText className="h-4 w-4" /> 导出 PDF
              </button>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900">增项预警清单</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { item: "水电点位增项", price: "100-150元/点位", desc: "超出合同约定的插座、开关数量" },
                { item: "瓷砖铺贴异形费", price: "30-50元/㎡", desc: "拼花、斜铺、波导线等" },
                { item: "墙面找平", price: "15-25元/㎡", desc: "铲除后墙面不平需额外找平" },
                { item: "垃圾清运", price: "800-1500元/车", desc: "装修垃圾外运费用" },
                { item: "吊顶增项", price: "120-180元/㎡", desc: "双眼皮、回型等复杂吊顶" },
                { item: "防水增量", price: "65-85元/㎡", desc: "卫生间墙面加高、阳台防水" },
              ].map((w) => (
                <div key={w.item} className="rounded-lg border border-amber-100 bg-amber-50/50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-800">{w.item}</span>
                    <span className="text-xs font-bold text-rose-600">{w.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">真实业主晒账单</h3>
            <div className="space-y-3">
              {budgetShares.map((b, i) => (
                <div key={i} className="rounded-lg border border-slate-100 p-3 hover:border-teal-200 transition-colors">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-teal-700">{b.total}</span>
                    <span className="text-xs text-slate-500">{b.type}</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-700">{b.area} · {b.style}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{b.date}</div>
                </div>
              ))}
            </div>
            <Link href="#" className="mt-3 block text-center text-sm text-teal-700 hover:text-teal-800 font-medium">
              查看更多
            </Link>
          </div>

          <div className="rounded-xl bg-teal-50 border border-teal-100 p-4">
            <h3 className="text-sm font-bold text-teal-900 mb-2">付款节点建议</h3>
            <div className="space-y-2 text-xs text-teal-700">
              <div className="flex items-center justify-between">
                <span>签约时</span>
                <span className="font-bold">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>水电验收</span>
                <span className="font-bold">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>泥木验收</span>
                <span className="font-bold">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>竣工结算</span>
                <span className="font-bold">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
