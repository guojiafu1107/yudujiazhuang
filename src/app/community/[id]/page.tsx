import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Eye, ThumbsUp, MessageSquare, Award, CheckCircle, User, Calendar } from "lucide-react";
import { communityQuestions, communityChannels } from "@/lib/communityData";

export function generateStaticParams() {
  return communityQuestions.map((q) => ({ id: String(q.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const q = communityQuestions.find((x) => String(x.id) === params.id);
  if (!q) return { title: "未找到问题" };
  return {
    title: `${q.title} - 于都社区问答`,
    description: q.content.slice(0, 100),
  };
}

export default function QuestionDetailPage({ params }: { params: { id: string } }) {
  const q = communityQuestions.find((x) => String(x.id) === params.id);
  if (!q) return notFound();

  const relatedQuestions = communityQuestions
    .filter((x) => x.id !== q.id && (x.channel === q.channel || x.tags.some((t) => q.tags.includes(t))))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4">
        <Link href="/community" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回社区首页
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-5">
          {/* 问题内容 */}
          <div className="rounded-xl border bg-white p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">{q.channel}</span>
              {q.isReward && (
                <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">悬赏 {q.rewardAmount} 积分</span>
              )}
              {q.isHot && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
                  <Award className="h-3 w-3" /> 热门
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900 mb-3">{q.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-4">
              <span className="flex items-center gap-1"><User className="h-3 w-3" /> {q.author}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {q.date}</span>
              <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {q.views.toLocaleString()}</span>
              <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> {q.likes}</span>
            </div>
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700 leading-relaxed">
              {q.content}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {q.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{tag}</span>
              ))}
            </div>
          </div>

          {/* 回答列表 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-teal-600" />
              <h2 className="text-lg font-bold text-slate-900">{q.answers.length} 个回答</h2>
            </div>
            {q.answers.map((a) => (
              <div key={a.id} className={`rounded-xl border p-5 ${a.isBest ? "border-amber-200 bg-amber-50/30" : "bg-white"}`}>
                {a.isBest && (
                  <div className="flex items-center gap-1 mb-2">
                    <CheckCircle className="h-4 w-4 text-amber-500" />
                    <span className="text-xs font-bold text-amber-700">最佳答案</span>
                  </div>
                )}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                      {a.author.slice(0, 1)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-900">{a.author}</div>
                      <div className="text-[10px] text-slate-400">{a.authorRole}</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">{a.date}</span>
                </div>
                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {a.content}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500 hover:border-teal-300 hover:text-teal-700 transition-colors">
                    <ThumbsUp className="h-3 w-3" /> {a.likes}
                  </button>
                  <button className="text-xs text-slate-400 hover:text-slate-600 transition-colors">回复</button>
                </div>
              </div>
            ))}
          </div>

          {/* 我要回答 */}
          <div className="rounded-xl border bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900 mb-3">我要回答</h3>
            <textarea
              placeholder="分享你的经验和建议..."
              className="w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 min-h-[100px]"
            />
            <div className="mt-3 flex justify-end">
              <button className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800 transition-colors">
                提交回答
              </button>
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          {/* 相关问题 */}
          {relatedQuestions.length > 0 && (
            <div className="rounded-xl border bg-white p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-3">相关问题</h3>
              <div className="space-y-2">
                {relatedQuestions.map((rq) => (
                  <Link key={rq.id} href={`/community/${rq.id}`} className="block text-sm text-slate-600 hover:text-teal-700 transition-colors leading-snug">
                    {rq.title}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 频道导航 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">频道导航</h3>
            <div className="space-y-1">
              {communityChannels.map((ch) => (
                <Link
                  key={ch.slug}
                  href={`/community/channel/${ch.slug}`}
                  className="flex items-center justify-between rounded-lg p-2 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm text-slate-700">{ch.icon} {ch.name}</span>
                  <span className="text-xs text-slate-400">{ch.count} 个问题</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
