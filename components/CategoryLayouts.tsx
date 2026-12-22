import type { Category } from "@/lib/data";

/* Kepala halaman kanal */
export const Head = ({ cat, className = "" }: { cat: Category; className?: string }) => (
  <header className={`mb-6 ${className}`}>
    <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-[44px]">{cat.name}</h1>
    <p className="mt-1.5 max-w-xl text-mute">{cat.desc}</p>
  </header>
);

/* Ekonomi: strip data pasar */
const stats: [string, string, string, boolean][] = [
  ["IHSG", "7.412,5", "+0,42%", true], ["USD/IDR", "15.920", "−0,15%", false],
  ["Emas / gram", "1.512.000", "+0,8%", true], ["BI Rate", "5,75%", "Tetap", true],
];
function MarketStats() {
  return (
    <div className="mb-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {stats.map(([n, v, c, up]) => (
          <div key={n} className="bg-surface p-4">
            <div className="text-[13px] text-mute">{n}</div>
            <div className="font-serif text-2xl font-bold">{v}</div>
            <div className={`text-sm font-medium ${up ? "text-accent" : "text-mute"}`}>{c}</div>
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-mute">Data contoh. Sambungkan ke API pasar Anda.</p>
    </div>
  );
}

/* Olahraga: papan skor */
const matches = [
  ["Tim A", 2, 1, "Tim B", "Selesai"], ["Tim C", 0, 0, "Tim D", "Babak 2"], ["Tim E", 3, 2, "Tim F", "Selesai"],
] as const;
function Scoreboard() {
  return (
    <div className="mb-6">
      <div className="flex gap-3 overflow-x-auto">
        {matches.map(([h, hs, as, aw, st]) => (
          <div key={h} className="min-w-[190px] flex-1 rounded-xl border border-line bg-surface p-3 text-sm">
            <div className="mb-1.5 text-xs text-accent">{st}</div>
            <div className="flex justify-between"><span>{h}</span><b>{hs}</b></div>
            <div className="flex justify-between"><span>{aw}</span><b>{as}</b></div>
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-mute">Skor contoh. Sambungkan ke data pertandingan Anda.</p>
    </div>
  );
}

/** Blok tambahan khusus kanal (di atas daftar berita). Kanal lain tidak punya. */
export const extras: Partial<Record<string, () => React.JSX.Element>> = { ekonomi: MarketStats, olahraga: Scoreboard };
