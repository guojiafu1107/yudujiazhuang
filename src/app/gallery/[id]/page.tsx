import { notFound } from "next/navigation";
import Link from "next/link";
import { Heart, Bookmark, Eye, ArrowLeft, MapPin, Ruler, Wallet, CheckCircle, MessageSquare } from "lucide-react";
import { galleryCasesFull, styleBgClass } from "@/lib/galleryData";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return galleryCasesFull.map((c) => ({ id: String(c.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const c = galleryCasesFull.find((x) => String(x.id) === params.id);
  if (!c) return { title: "未找到案例" };
  return {
    title: `${c.title} - 于都灵感图库`,
    description: c.description,
  };
}

export default function GalleryDetailPage({ params }: { params: { id: string } }) {
  const c = galleryCasesFull.find((x) => String(x.id) === params.id);
  if (!c) return notFound();

  const designerInfo = services.find((s) => c.designer.includes(s.name) || s.name.includes(c.designer.replace(/设计工作室|装饰/g, "")));
  const constructorInfo = services.find((s) => c.constructor.includes(s.name) || s.name.includes(c.constructor.replace(/施工队|装饰/g, "")));

  const relatedCases = galleryCasesFull.filter((x) => x.id !== c.id && (x.style === c.style || x.community === c.community)).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4">
        <Link href="/gallery" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回图库首页
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 主内容 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 大图展示区 */}
          <div className="rounded-xl border bg-white overflow-hidden">
            <div className={`relative aspect-[16/10] ${styleBgClass[c.style]} overflow-hidden`}>
              <img
                src={c.imageSrc}
                alt={c.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center text-slate-300 pointer-events-none">
                <span className="text-6xl font-bold opacity-20">案例大图</span>
              </div>
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded bg-black/60 px-2.5 py-1 text-xs text-white">{c.style}</span>
                <span className="rounded bg-black/60 px-2.5 py-1 text-xs text-white">{c.space}</span>
              </div>
              <div className="absolute top-3 right-3 rounded bg-teal-600 px-2.5 py-1 text-xs text-white font-medium">{c.area}</div>
            </div>
            <div className="p-5">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{c.title}</h1>
              <p className="text-sm text-slate-500 leading-relaxed">{c.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {c.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{tag}</span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Eye className="h-4 w-4" /> {c.views.toLocaleString()}</span>
                <span className="flex items-center gap-1"><Heart className="h-4 w-4" /> {c.likes}</span>
                <span className="flex items-center gap-1"><Bookmark className="h-4 w-4" /> {c.bookmarks}</span>
              </div>
            </div>
          </div>

          {/* 设计亮点 */}
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4">设计亮点</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {c.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-lg bg-teal-50/60 border border-teal-100 p-3">
                  <CheckCircle className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 材料清单 */}
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold text-slate-900 mb-4">材料清单</h2>
            <div className="divide-y divide-slate-100">
              {c.materials.map((m, i) => (
                <div key={i} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-xs shrink-0">📦</div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{m.name}</div>
                      <div className="text-xs text-slate-500">{m.brand}</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">{m.spec}</div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <Link href="/material" className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800">
                找同款材料 <ArrowLeft className="h-3 w-3 rotate-180" />
              </Link>
            </div>
          </div>

          {/* 操作栏 */}
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-5 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-100 transition-colors">
              <Heart className="h-4 w-4" /> 收藏 {c.likes}
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-5 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              <MessageSquare className="h-4 w-4" /> 评论
            </button>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          {/* 案例信息 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">案例信息</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500"><MapPin className="h-4 w-4" /> 小区</span>
                <Link href={`/gallery/community/${encodeURIComponent(c.community)}`} className="font-medium text-slate-900 hover:text-teal-700">{c.community}</Link>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500"><Ruler className="h-4 w-4" /> 面积</span>
                <span className="font-medium text-slate-900">{c.area}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500"><Wallet className="h-4 w-4" /> 总预算</span>
                <span className="font-medium text-rose-600">{c.budgetTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-500">档位</span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{c.budgetLevel}</span>
              </div>
            </div>
          </div>

          {/* 设计师 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">设计团队</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700 font-bold text-sm">
                {c.designer.slice(0, 1)}
              </div>
              <div>
                <div className="text-sm font-medium text-slate-900">{c.designer}</div>
                {designerInfo && (
                  <div className="text-xs text-slate-500">{designerInfo.rating}分 · {designerInfo.reviews}条评价</div>
                )}
              </div>
            </div>
            <Link href="/service" className="block w-full rounded-lg border border-slate-200 py-2 text-center text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              查看设计师档案
            </Link>
          </div>

          {/* 施工方 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">施工团队</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700 font-bold text-sm">
                {c.constructor.slice(0, 1)}
              </div>
              <div>
                <div className="text-sm font-medium text-slate-900">{c.constructor}</div>
                {constructorInfo && (
                  <div className="text-xs text-slate-500">{constructorInfo.rating}分 · {constructorInfo.reviews}条评价</div>
                )}
              </div>
            </div>
            <Link href="/service" className="block w-full rounded-lg border border-slate-200 py-2 text-center text-sm text-slate-600 hover:bg-slate-50 transition-colors">
              查看施工方档案
            </Link>
          </div>

          {/* 相似案例 */}
          {relatedCases.length > 0 && (
            <div className="rounded-xl border bg-white p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-3">相似案例</h3>
              <div className="space-y-3">
                {relatedCases.map((rc) => (
                  <Link key={rc.id} href={`/gallery/${rc.id}`} className="block group">
                    <div className={`relative aspect-[4/3] rounded-lg ${styleBgClass[rc.style]} overflow-hidden mb-1.5`}>
                      <img
                        src={rc.imageSrc}
                        alt={rc.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-slate-300 pointer-events-none">
                        <span className="text-xl font-bold opacity-20">案例</span>
                      </div>
                      <div className="absolute top-1.5 left-1.5 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white">{rc.style}</div>
                    </div>
                    <div className="text-xs font-medium text-slate-700 group-hover:text-teal-700 transition-colors truncate">{rc.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
