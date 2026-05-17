import { notFound } from "next/navigation";
import Link from "next/link";
import { Tag, ChevronRight, Eye, Heart, ArrowLeft } from "lucide-react";
import { baikeArticles, baikeTags } from "@/lib/baikeData";

export function generateStaticParams() {
  return baikeTags.map((tag) => ({ tag: encodeURIComponent(tag) }));
}

export function generateMetadata({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag);
  return {
    title: `${tag} - 于都装修百科`,
    description: `于都装修百科中关于「${tag}」的相关文章。`,
  };
}

export default function TagPage({ params }: { params: { tag: string } }) {
  const tag = decodeURIComponent(params.tag);
  const articles = baikeArticles.filter((a) => a.tags.includes(tag));
  if (articles.length === 0) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="mb-2">
        <Link href="/baike" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回百科首页
        </Link>
      </div>
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 mb-3">
          <Tag className="h-4 w-4" /> {tag}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">「{tag}」相关文章</h1>
        <p className="text-sm text-slate-500 mt-2">共 {articles.length} 篇百科文章</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <Link
            key={a.id}
            href={`/baike/${a.slug}`}
            className="group flex flex-col rounded-xl border bg-white p-5 hover:border-teal-200 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-700">{a.stage}</span>
              {a.isLocal && (
                <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">于都适用</span>
              )}
            </div>
            <h2 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2 line-clamp-2">
              {a.title}
            </h2>
            <p className="text-sm text-slate-500 line-clamp-2 mb-3 flex-1">{a.summary}</p>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {a.views.toLocaleString()}</span>
                <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {a.favorites}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
