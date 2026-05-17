import { notFound } from "next/navigation";
import Link from "next/link";
import { Eye, Heart, User, CheckCircle, AlertTriangle, ChevronRight, MessageSquare, ArrowLeft } from "lucide-react";
import { baikeArticles } from "@/lib/baikeData";
import { galleryCases } from "@/lib/data";

export function generateStaticParams() {
  return baikeArticles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = baikeArticles.find((a) => a.slug === params.slug);
  if (!article) return { title: "未找到文章" };
  return {
    title: `${article.title} - 于都装修百科`,
    description: article.summary,
  };
}

export default function BaikeDetailPage({ params }: { params: { slug: string } }) {
  const article = baikeArticles.find((a) => a.slug === params.slug);
  if (!article) return notFound();

  const relatedCaseList = galleryCases.filter((c) => article.relatedCases.includes(c.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4">
        <Link href="/baike" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回百科首页
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <article className="rounded-xl border bg-white p-6 sm:p-8">
            {/* 头部信息 */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">{article.stage}</span>
                {article.isLocal && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                    <CheckCircle className="h-3 w-3" /> 于都适用
                  </span>
                )}
                {article.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">{tag}</span>
                ))}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">{article.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  <span className="font-medium text-slate-700">{article.author}</span>
                  <span className="text-xs">· {article.authorRole}</span>
                  {article.certified && (
                    <span className="inline-flex items-center gap-0.5 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      <CheckCircle className="h-3 w-3" /> 认证
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1"><Eye className="h-4 w-4" /> {article.views.toLocaleString()}</div>
                <div className="flex items-center gap-1"><Heart className="h-4 w-4" /> {article.favorites}</div>
              </div>
            </div>

            {/* 摘要 */}
            <div className="rounded-lg bg-slate-50 border border-slate-100 p-4 mb-6">
              <p className="text-sm text-slate-600 leading-relaxed">{article.summary}</p>
            </div>

            {/* 正文 */}
            <div
              className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-strong:text-slate-900 prose-table:text-sm prose-th:bg-slate-50 prose-th:font-semibold prose-td:border prose-td:border-slate-200 prose-td:px-3 prose-td:py-2"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* 避坑清单 */}
            {article.pitfalls.length > 0 && (
              <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50/60 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  <h3 className="font-bold text-amber-900">避坑清单</h3>
                </div>
                <ul className="space-y-2">
                  {article.pitfalls.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-amber-800">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-200 text-[10px] font-bold text-amber-800">{i + 1}</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* FAQ */}
            {article.faq && article.faq.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="h-5 w-5 text-teal-600" />
                  <h3 className="font-bold text-slate-900">常见问题</h3>
                </div>
                <div className="space-y-3">
                  {article.faq.map((f, i) => (
                    <div key={i} className="rounded-lg border border-slate-200 p-4">
                      <div className="text-sm font-medium text-slate-900 mb-1">Q：{f.q}</div>
                      <div className="text-sm text-slate-600">A：{f.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 操作栏 */}
            <div className="mt-8 flex items-center gap-3 pt-6 border-t border-slate-100">
              <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-rose-300 hover:text-rose-600 transition-colors">
                <Heart className="h-4 w-4" /> 收藏
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-teal-300 hover:text-teal-700 transition-colors">
                <MessageSquare className="h-4 w-4" /> 评论
              </button>
            </div>
          </article>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-5">
          {/* 关联材料 */}
          {article.relatedMaterials.length > 0 && (
            <div className="rounded-xl border bg-white p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-3">涉及材料</h3>
              <div className="space-y-2">
                {article.relatedMaterials.map((m) => (
                  <Link key={m.slug} href={`/material`} className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-50 transition-colors group">
                    <div className="h-8 w-8 rounded bg-slate-100 flex items-center justify-center text-xs shrink-0">📦</div>
                    <span className="text-sm text-slate-700 group-hover:text-teal-700 transition-colors">{m.name}</span>
                    <ChevronRight className="h-3 w-3 text-slate-300 ml-auto shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 关联案例 */}
          {relatedCaseList.length > 0 && (
            <div className="rounded-xl border bg-white p-4">
              <h3 className="text-sm font-bold text-slate-900 mb-3">关联案例</h3>
              <div className="space-y-3">
                {relatedCaseList.map((c) => (
                  <Link key={c.id} href="/gallery" className="block group">
                    <div className="relative aspect-video rounded-lg bg-slate-100 overflow-hidden mb-1.5">
                      <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                        <span className="text-2xl font-bold opacity-20">案例</span>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-slate-700 group-hover:text-teal-700 transition-colors truncate">{c.title}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 同阶段推荐 */}
          <div className="rounded-xl border bg-white p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">同阶段推荐</h3>
            <div className="space-y-2">
              {baikeArticles
                .filter((a) => a.stage === article.stage && a.id !== article.id)
                .slice(0, 4)
                .map((a) => (
                  <Link key={a.id} href={`/baike/${a.slug}`} className="block text-sm text-slate-600 hover:text-teal-700 transition-colors leading-snug">
                    {a.title}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
