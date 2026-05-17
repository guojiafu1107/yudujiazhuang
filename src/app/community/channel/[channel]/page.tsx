import { notFound } from "next/navigation";
import Link from "next/link";
import { MessageSquare, Eye, ThumbsUp, Award, ArrowLeft } from "lucide-react";
import { communityQuestions, communityChannels } from "@/lib/communityData";

export function generateStaticParams() {
  return communityChannels.map((c) => ({ channel: c.slug }));
}

export function generateMetadata({ params }: { params: { channel: string } }) {
  const ch = communityChannels.find((c) => c.slug === params.channel);
  return {
    title: `${ch?.name || params.channel} - 于都社区问答`,
    description: `于都装修${ch?.name || params.channel}相关问题讨论。`,
  };
}

export default function ChannelPage({ params }: { params: { channel: string } }) {
  const ch = communityChannels.find((c) => c.slug === params.channel);
  const questions = communityQuestions.filter((q) => q.channel === ch?.name);
  if (questions.length === 0) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="mb-2">
        <Link href="/community" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回社区首页
        </Link>
      </div>
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 mb-3">
          {ch?.icon} {ch?.name}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{ch?.name}频道</h1>
        <p className="text-sm text-slate-500 mt-2">共 {questions.length} 个问题</p>
      </div>

      <div className="divide-y divide-slate-100 rounded-xl border bg-white">
        {questions.map((q) => (
          <Link key={q.id} href={`/community/${q.id}`} className="flex items-start gap-4 p-4 hover:bg-slate-50 transition-colors">
            <div className="flex flex-col items-center gap-1 shrink-0 pt-1">
              <ThumbsUp className="h-4 w-4 text-slate-400" />
              <span className="text-xs font-medium text-slate-500">{q.answers.length}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="shrink-0 rounded bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">{q.channel}</span>
                {q.isReward && (
                  <span className="shrink-0 rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">悬赏</span>
                )}
                <h3 className="text-sm font-medium text-slate-900 truncate">{q.title}</h3>
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-1">{q.content}</p>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {q.answers.length} 回答</span>
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {q.views} 浏览</span>
              </div>
            </div>
            <div className="hidden sm:flex shrink-0 items-center gap-1">
              {q.isHot && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                  <Award className="h-3 w-3" /> 热门
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
