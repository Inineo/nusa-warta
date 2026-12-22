import Link from "next/link";
import AdSlot from "./AdSlot";
import Newsletter from "./Newsletter";
import { articles, topics, topicsBy, trending } from "@/lib/data";

const box = "rounded-[14px] border border-line bg-surface p-5";

export default function Sidebar({ category }: { category?: { name: string } }) {
  const list = category
    ? articles.filter((a) => a.category === category.name).slice(0, 5).map((a) => ({ title: a.title, meta: `${category.name} · ${a.time}` }))
    : trending;
  const tags = category ? topicsBy[category.name] ?? topics : topics;
  return (
    <aside className="grid content-start gap-6" aria-label="Sidebar">
      <div className={box}>
        <h4 className="mb-3 font-serif text-xl font-bold">{category ? `Terpopuler di ${category.name}` : "Sedang ramai dibaca"}</h4>
        <ol>
          {list.map((t, i) => (
            <li key={t.title} className="grid grid-cols-[32px_1fr] gap-2 border-t border-line py-3 first:border-0 first:pt-0">
              <span className="font-serif text-[26px] font-bold leading-none text-accent">{i + 1}</span>
              <div>
                <Link href="#" className="font-medium leading-snug hover:text-accent">{t.title}</Link>
                <small className="mt-0.5 block text-mute">{t.meta}</small>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* IKLAN CUSTOM: ganti dengan link & gambar sponsor */}
      <Link href="#" className="rounded-[14px] bg-accent px-5 py-7 text-center text-on">
        <small className="opacity-80">Iklan · Sponsor</small>
        <h5 className="my-2 font-serif text-2xl font-bold leading-tight">Pasang iklan Anda di Nusa Warta</h5>
        <span className="inline-block rounded-full bg-on px-4.5 px-[18px] py-2 text-sm font-semibold text-accent">Lihat paket</span>
      </Link>

      {/* GOOGLE ADS: tempel <ins className="adsbygoogle" .../> di dalam AdSlot (muat script lewat next/script di layout) */}
      <AdSlot label="Iklan Google" title="Google Ads" size="300 × 600 px" className="h-[280px] lg:h-[600px]" />

      <div className={box}>
        <h4 className="mb-3 font-serif text-xl font-bold">Topik populer</h4>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <Link key={t} href="#" className="rounded-full border border-line px-3 py-0.5 text-sm text-mute hover:border-accent hover:text-accent">{t}</Link>
          ))}
        </div>
      </div>

      <Newsletter />
    </aside>
  );
}
