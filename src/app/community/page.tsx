import Link from "next/link";
import { Search, MessageCircle, Eye, ThumbsUp, Award, HelpCircle, ArrowRight, CheckCircle } from "lucide-react";
import { communityQuestions, communityChannels } from "@/lib/communityData";

export const metadata = {
  title: "社区问答 - 于都家装网",
  description: "于都装修业主互助社区，提问、解答、分享经验。",
};

export default function CommunityPage() {
  const hotQuestions = [...communityQuestions].sort((a, b) => b.views - a.views).slice(0, 4);
  const recentQuestions = [...communityQuestions].sort((a, b) => b.id - a.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">社区问答</h1>
        <p className="text-sm text-slate-500 mt-2">于都装修业主互助社区，有问题就来问</p>
        <div className="mt-4 relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索问题..."
            className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400"
          />
        </div>
      </div>

      {/* 频道入口 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {communityChannels.map((c) => (
          <Link
            key={c.slug}
            href={`/community/channel/${c.slug}`}
            className="rounded-xl border bg-white p-4 text-center hover:border-teal-200 hover:shadow-sm transition-all"
          >
            <div className="text-2xl mb-1">{c.icon}</div>
            <div className="text-sm font-medium text-slate-800">{c.name}</div>
            <div className="text-xs text-slate-400 mt-0.5">{c.count} 个问题</div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-6">
          {/* 热门问题 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" /> 热门问题
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {hotQuestions.map((q) => (
                <Link
                  key={q.id}
                  href={`/community/${q.id}`}
                  className="group flex flex-col rounded-xl border bg-white p-4 hover:border-teal-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="rounded bg-teal-50 px-2 py-0.5 text-[10px] font-medium text-teal-700">{q.channel}</span>
                    {q.isReward && (
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">悬赏</span>
                    )}
                  </div>
                  <h3 className="text-sm font-medium text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 flex-1">
                    {q.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-1">{q.content}</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {q.answers.length}</span>
                      <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {q.views}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 最新提问 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">最新提问</h2>
              <button className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 transition-colors flex items-center gap-1">
                <HelpCircle className="h-4 w-4" /> 我要提问
              </button>
            </div>
            <div className="divide-y divide-slate-100 rounded-xl border bg-white">
              {recentQuestions.map((q) => (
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
                      <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {q.answers.length} 回答</span>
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
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          <div className="rounded-xl bg-teal-50 border border-teal-100 p-4">
            <h3 className="text-sm font-bold text-teal-900 mb-2">社区公约</h3>
            <ul className="space-y-1.5 text-xs text-teal-700">
              <li className="flex items-start gap-1"><CheckCircle className="h-3 w-3 shrink-0 mt-0.5" /> 友善交流，理性讨论</li>
              <li className="flex items-start gap-1"><CheckCircle className="h-3 w-3 shrink-0 mt-0.5" /> 分享真实经验，拒绝广告</li>
              <li className="flex items-start gap-1"><CheckCircle className="h-3 w-3 shrink-0 mt-0.5" /> 回答被采纳可获得积分</li>
              <li className="flex items-start gap-1"><CheckCircle className="h-3 w-3 shrink-0 mt-0.5" /> 优质内容可关联百科词条</li>
            </ul>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">热门标签</h3>
            <div className="flex flex-wrap gap-1.5">
              {["防水", "回南天", "于都适用", "预算", "瓷砖", "水电", "合同", "一楼", "梅雨季", "防潮"].map((tag) => (
                <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors cursor-pointer">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
