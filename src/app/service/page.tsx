import { Search, Star, MapPin, BadgeCheck, Filter } from "lucide-react";
import { services } from "@/lib/data";

export const metadata = {
  title: "服务商目录 - 于都家装网",
  description: "于都县50+认证装修公司、独立设计师、工长档案，真实评价、工地日志、纠纷记录公示。",
};

export default function ServicePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">服务商目录</h1>
        <p className="text-sm text-slate-500 mt-2">50+ 于都本地认证服务商，真实评价、透明报价</p>
        <div className="mt-4 relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索装修公司、设计师、工长..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Filter className="h-4 w-4 text-slate-400 shrink-0" />
        {[
          { label: "服务类型", options: ["全部", "设计服务", "施工服务", "监理服务"] },
          { label: "擅长风格", options: ["全部", "现代简约", "新中式", "奶油风", "轻奢"] },
          { label: "服务区域", options: ["全部", "于都县城", "于都乡镇", "赣州其他"] },
          { label: "评分", options: ["全部", "4.5分以上", "4.0分以上", "3.5分以上"] },
        ].map((f) => (
          <select key={f.label} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-teal-400">
            {f.options.map((o) => (
              <option key={o}>{f.label}：{o}</option>
            ))}
          </select>
        ))}
      </div>

      <div className="space-y-4">
        {services.map((s) => (
          <div key={s.id} className="rounded-xl border bg-white p-5 hover:shadow-md transition-all">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 font-bold text-xl">
                {s.name.slice(0, 1)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">{s.name}</h3>
                  {s.certified && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                      <BadgeCheck className="h-3 w-3" /> 已认证
                    </span>
                  )}
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">{s.subtype}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Star className="h-3 w-3 text-amber-500 fill-amber-500" /> {s.rating} 分</span>
                  <span>{s.reviews} 条评价</span>
                  <span>{s.years} 年经验</span>
                  <span>团队 {s.team} 人</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {s.address}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs text-teal-700">{tag}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm font-medium text-slate-700">
                    报价区间：<span className="text-rose-600 font-bold">{s.priceRange}</span>
                  </div>
                  <button className="rounded-lg bg-teal-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors">
                    查看档案
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
