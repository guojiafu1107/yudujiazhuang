import { User, Heart, Clock, Scale, Calculator, MessageSquare, Star, Bell, Settings } from "lucide-react";

export const metadata = {
  title: "个人中心 - 于都家装网",
};

const menuItems = [
  { icon: Heart, label: "我的收藏", desc: "百科、案例、材料、服务商" },
  { icon: Clock, label: "浏览历史", desc: "最近查看的内容" },
  { icon: Scale, label: "我的对比", desc: "材料对比历史" },
  { icon: Calculator, label: "我的预算", desc: "保存的预算方案" },
  { icon: MessageSquare, label: "我的提问", desc: "社区问答记录" },
  { icon: Star, label: "我的评价", desc: "对服务商的评价" },
  { icon: Bell, label: "消息通知", desc: "评价回复、工地更新" },
  { icon: Settings, label: "账号设置", desc: "修改资料、密码" },
];

export default function UserPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="rounded-xl border bg-white p-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <User className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900">个人中心</h1>
          <p className="text-sm text-slate-500">手机号：138****8888</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {menuItems.map((item) => (
          <div key={item.label} className="flex items-center gap-4 rounded-xl border bg-white p-4 hover:border-teal-200 hover:bg-teal-50/30 transition-all cursor-pointer">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-900">{item.label}</div>
              <div className="text-xs text-slate-400">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
