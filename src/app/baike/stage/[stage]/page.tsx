import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Eye, Heart, ArrowLeft } from "lucide-react";
import { baikeArticles } from "@/lib/baikeData";

export function generateStaticParams() {
  const stages = Array.from(new Set(baikeArticles.map((a) => a.stage)));
  return stages.map((stage) => ({ stage: encodeURIComponent(stage) }));
}

export function generateMetadata({ params }: { params: { stage: string } }) {
  const stage = decodeURIComponent(params.stage);
  return {
    title: `${stage} - 于都装修百科`,
    description: `于都装修${stage}相关百科知识，涵盖施工要点、材料选择、避坑指南。`,
  };
}

export default function StagePage({ params }: { params: { stage: string } }) {
  const stage = decodeURIComponent(params.stage);
  const articles = baikeArticles.filter((a) => a.stage === stage);
  if (articles.length === 0) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="mb-2">
        <Link href="/baike" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回百科首页
        </Link>
      </div>
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">{stage}</h1>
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
