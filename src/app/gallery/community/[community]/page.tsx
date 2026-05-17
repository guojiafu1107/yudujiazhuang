import { notFound } from "next/navigation";
import Link from "next/link";
import { Building, ChevronRight, Eye, Heart, ArrowLeft } from "lucide-react";
import { galleryCasesFull, galleryCommunities, styleBgClass } from "@/lib/galleryData";

export function generateStaticParams() {
  return galleryCommunities.map((community) => ({ community: encodeURIComponent(community) }));
}

export function generateMetadata({ params }: { params: { community: string } }) {
  const community = decodeURIComponent(params.community);
  return {
    title: `${community}装修案例 - 于都灵感图库`,
    description: `于都${community}小区真实装修案例，户型设计、预算参考、实景效果图。`,
  };
}

export default function CommunityPage({ params }: { params: { community: string } }) {
  const community = decodeURIComponent(params.community);
  const cases = galleryCasesFull.filter((c) => c.community === community);
  if (cases.length === 0) return notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="mb-2">
        <Link href="/gallery" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-teal-700 transition-colors">
          <ArrowLeft className="h-4 w-4" /> 返回图库首页
        </Link>
      </div>
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 mb-3">
          <Building className="h-4 w-4" /> {community}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">{community}装修案例</h1>
        <p className="text-sm text-slate-500 mt-2">共 {cases.length} 个本小区实景案例，真实户型真实预算</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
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
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{c.title}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {c.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{tag}</span>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {c.views.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {c.likes}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
