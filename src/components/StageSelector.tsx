"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import { stages } from "@/lib/data";

export default function StageSelector() {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 rounded-xl border bg-white p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900">装修到哪一步了？</h3>
        <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="space-y-2">
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => setSelected(stage.id)}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition-all ${
              selected === stage.id
                ? "border-teal-500 bg-teal-50 text-teal-800"
                : "border-slate-200 hover:border-teal-300 hover:bg-slate-50"
            }`}
          >
            <div>
              <div className="text-sm font-medium">{stage.name}</div>
              <div className="text-xs text-slate-500">{stage.desc}</div>
            </div>
            {selected === stage.id && <Check className="h-4 w-4 text-teal-600" />}
          </button>
        ))}
      </div>
      {selected && (
        <div className="mt-3 rounded-lg bg-teal-50 p-3 text-xs text-teal-700">
          已为您推荐「{stages.find((s) => s.id === selected)?.name}」相关内容，可在各频道查看。
        </div>
      )}
    </div>
  );
}
