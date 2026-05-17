import Link from "next/link";
import { Search, SlidersHorizontal, Heart, Bookmark, Eye, Palette, Building, ArrowRight } from "lucide-react";
import { galleryCasesFull, galleryStyles, galleryCommunities, styleBgClass } from "@/lib/galleryData";

export const metadata = {
  title: "灵感图库 - 于都家装网",
  description: "于都本地真实装修案例，按风格、空间、面积、预算、小区多维度筛选。",
};

const filters = [
  { label: "风格", options: ["全部", "现代简约", "新中式", "轻奢", "奶油风", "日式原木"] },
  { label: "空间", options: ["全部", "客厅", "餐厅", "厨房", "卫生间", "阳台", "卧室"] },
  { label: "面积", options: ["全部", "50㎡以下", "50-90㎡", "90-130㎡", "130㎡以上"] },
  { label: "预算", options: ["全部", "经济型", "品质型", "高端"] },
  { label: "小区", options: ["全部", "金融中心", "嘉福尊品", "时代南郡", "贡江雅苑"] },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">灵感图库</h1>
        <p className="text-sm text-slate-500 mt-2">{galleryCasesFull.length}+ 于都本地实景案例，所见即所得</p>
        <div className="mt-4 relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索风格、空间、小区..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
        </div>
      </div>

      {/* 风格快速入口 */}
      <div className="rounded-xl border bg-white p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Palette className="h-5 w-5 text-teal-600" /> 按风格浏览
          </h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {galleryStyles.map((style) => {
            const count = galleryCasesFull.filter((c) => c.style === style).length;
            return (
              <Link
                key={style}
                href={`/gallery/style/${encodeURIComponent(style)}`}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-100 p-3 hover:border-teal-200 hover:bg-teal-50/50 transition-all text-center"
              >
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">🏠</div>
                <span className="text-sm font-medium text-slate-700">{style}</span>
                <span className="text-[10px] text-slate-400">{count} 套</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 小区快速入口 */}
      <div className="rounded-xl border bg-white p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Building className="h-5 w-5 text-teal-600" /> 按小区浏览
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {galleryCommunities.map((community) => {
            const count = galleryCasesFull.filter((c) => c.community === community).length;
            return (
              <Link
                key={community}
                href={`/gallery/community/${encodeURIComponent(community)}`}
                className="flex items-center justify-between rounded-xl border border-slate-100 p-3 hover:border-teal-200 hover:bg-teal-50/50 transition-all"
              >
                <div>
                  <div className="text-sm font-medium text-slate-700">{community}</div>
                  <div className="text-[10px] text-slate-400">{count} 套案例</div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-300" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* 筛选器 */}
      <div className="flex flex-wrap items-center gap-3">
        <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0" />
        {filters.map((f) => (
          <select key={f.label} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-teal-400">
            {f.options.map((o) => (
              <option key={o}>{f.label}：{o}</option>
            ))}
          </select>
        ))}
      </div>

      {/* 热门案例 */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">热门案例</h2>
          <span className="text-sm text-slate-400">按浏览量排序</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCasesFull.map((c) => (
            <Link
              key={c.id}
              href={`/gallery/${c.id}`}
              className="group block overflow-hidden rounded-xl border bg-white hover:shadow-lg transition-all"
            >
              <div className={`relative aspect-[4/3] ${styleBgClass[c.style]} overflow-hidden`}>
                <img
                  src={c.imageSrc}
                  alt={c.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center text-slate-300 pointer-events-none">
                  <span className="text-4xl font-bold opacity-20">案例</span>
                </div>
                <div className="absolute top-2 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">{c.style}</div>
                <div className="absolute top-2 right-2 rounded bg-teal-600 px-2 py-0.5 text-xs text-white">{c.area}</div>
                <div className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white">{c.community}</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{c.title}</h3>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-500">
                  <span>预算 {c.budgetTotal}</span>
                  <span>·</span>
                  <span>{c.budgetLevel}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{tag}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {c.views.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {c.likes}</span>
                    <span className="flex items-center gap-1"><Bookmark className="h-3 w-3" /> {c.bookmarks}</span>
                  </div>
                  <span className="text-teal-700 font-medium">查看详情</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
