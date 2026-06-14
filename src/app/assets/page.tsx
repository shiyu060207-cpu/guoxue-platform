"use client"

const assets = [
  { file: "bg_001.svg", name: "远山墨竹", desc: "水墨远山 + 竹枝" },
  { file: "bg_002.svg", name: "梅花飞鸟", desc: "梅花枝 + 飞鸟" },
  { file: "bg_003.svg", name: "窗框月云", desc: "中式窗框 + 月" },
  { file: "bg_004.svg", name: "书架盆栽", desc: "书架 + 盆栽" },
  { file: "bg_005.svg", name: "山水瀑布", desc: "水墨山水 + 松树" },
]

export default function AssetsPage() {
  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-xl font-serif font-bold text-ink-900">国风素材库</h1>
        <p className="text-sm text-ink-400 mt-0.5">SVG 格式 · 透明背景 · 可直接用于项目</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((a) => (
          <div key={a.file} className="group rounded-xl border border-parchment-200 bg-parchment-50 overflow-hidden card-hover">
            <div className="aspect-[4/5] bg-parchment-100/50 flex items-center justify-center p-3">
              <img src={"/images/books/" + a.file} alt={a.name} className="w-full h-full object-contain" />
            </div>
            <div className="p-3 border-t border-parchment-200">
              <h3 className="font-serif font-medium text-sm text-ink-800">{a.name}</h3>
              <p className="text-xs text-ink-400 mt-0.5">{a.desc}</p>
              <p className="text-[10px] text-ink-300 mt-1 font-mono">{a.file}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
