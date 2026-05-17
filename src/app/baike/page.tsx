import Link from "next/link";
import { BookOpen, ChevronRight, Search, Droplets, Sun, CloudRain, Eye, Heart, CheckCircle, Tag } from "lucide-react";
import { baikeArticles, baikeTags, baikeStages } from "@/lib/baikeData";

export const metadata = {
  title: "装修百科 - 于都家装网",
  description: "于都本地装修百科全书，涵盖装修全流程知识，含梅雨季施工、回南天防潮等于都气候专项内容。",
};

export default function BaikePage() {
  const stageGroups = baikeStages.map((stage) => ({
    stage,
    articles: baikeArticles.filter((a) => a.stage === stage),
  }));

  const hotArticles = [...baikeArticles].sort((a, b) => b.views - a.views).slice(0, 5);
  const localArticles = baikeArticles.filter((a) => a.isLocal).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">装修百科</h1>
        <p className="text-sm text-slate-500 mt-2">按装修生命周期编排，从准备到入住，一站式解决装修疑惑</p>
        <div className="mt-4 relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索百科词条..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-8">
          {/* 阶段分组 */}
          {stageGroups.map((group) => (
            <div key={group.stage} className="rounded-xl border bg-white p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-teal-600" />
                  <h2 className="text-lg font-bold text-slate-900">{group.stage}</h2>
                  <span className="text-xs text-slate-400">{group.articles.length} 篇</span>
                </div>
                <Link
                  href={`/baike/stage/${encodeURIComponent(group.stage)}`}
                  className="text-sm text-teal-700 hover:text-teal-800 flex items-center gap-0.5"
                >
                  查看全部 <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {group.articles.map((a) => (
                  <Link
                    key={a.id}
                    href={`/baike/${a.slug}`}
                    className="group flex items-start gap-3 rounded-lg border border-slate-100 p-3 hover:border-teal-200 hover:bg-teal-50/30 transition-all"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-sm font-medium text-slate-900 group-hover:text-teal-700 transition-colors truncate">
                          {a.title}
                        </span>
                        {a.isLocal && (
                          <CheckCircle className="h-3 w-3 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1">{a.summary}</p>
                      <div className="mt-1.5 flex items-center gap-2 text-[10px] text-slate-400">
                        <span className="flex items-center gap-0.5"><Eye className="h-3 w-3" /> {a.views.toLocaleString()}</span>
                        <span className="flex items-center gap-0.5"><Heart className="h-3 w-3" /> {a.favorites}</span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 transition-colors shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          {/* 于都气候专项 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">于都气候专项</h3>
            <div className="space-y-2">
              <Link href="/baike/yudu-meiyuji-shigong" className="flex items-center gap-2 rounded-lg p-2.5 hover:bg-slate-50 transition-colors">
                <CloudRain className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="text-sm text-slate-700">梅雨季施工指南</span>
              </Link>
              <Link href="/baike/huinantian-cailiao" className="flex items-center gap-2 rounded-lg p-2.5 hover:bg-slate-50 transition-colors">
                <Droplets className="h-4 w-4 text-cyan-500 shrink-0" />
                <span className="text-sm text-slate-700">回南天材料选择</span>
              </Link>
              <Link href="/baike/yilou-fangchao" className="flex items-center gap-2 rounded-lg p-2.5 hover:bg-slate-50 transition-colors">
                <Sun className="h-4 w-4 text-amber-500 shrink-0" />
                <span className="text-sm text-slate-700">一楼防潮处理方案</span>
              </Link>
            </div>
          </div>

          {/* 热门文章 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">热门阅读</h3>
            <div className="space-y-3">
              {hotArticles.map((a, i) => (
                <Link key={a.id} href={`/baike/${a.slug}`} className="flex items-start gap-2 group">
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold ${
                    i < 3 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                  }`}>{i + 1}</span>
                  <div className="min-w-0">
                    <div className="text-sm text-slate-700 group-hover:text-teal-700 transition-colors line-clamp-2">{a.title}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{a.views.toLocaleString()} 阅读</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 于都本地精选 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">于都本地精选</h3>
            <div className="space-y-2">
              {localArticles.map((a) => (
                <Link key={a.id} href={`/baike/${a.slug}`} className="block text-sm text-slate-600 hover:text-teal-700 transition-colors leading-snug">
                  {a.title}
                </Link>
              ))}
            </div>
          </div>

          {/* 热门标签 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">热门标签</h3>
            <div className="flex flex-wrap gap-1.5">
              {baikeTags.slice(0, 16).map((tag) => (
                <Link
                  key={tag}
                  href={`/baike/tag/${encodeURIComponent(tag)}`}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                >
                  <Tag className="h-3 w-3" /> {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
