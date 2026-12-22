import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { extras, Head } from "@/components/CategoryLayouts";
import NewsFeed from "@/components/NewsFeed";
import Shell from "@/components/Shell";
import { articles, categories, getCategory } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  const cat = getCategory((await params).kategori);
  return cat ? { title: `${cat.name} — Nusa Warta`, description: cat.desc } : {};
}

export default async function KategoriPage({ params }: { params: Promise<{ kategori: string }> }) {
  const cat = getCategory((await params).kategori);
  if (!cat) notFound();

  const list = articles.filter((a) => a.category === cat.name);
  const Extra = extras[cat.slug]; // hanya Ekonomi (data pasar) dan Olahraga (papan skor)

  return (
    <Shell fill active={cat.slug}>
      <Head cat={cat} className={Extra ? "!mb-4" : ""} />
      {Extra && <Extra />}
      <div className="mb-4 flex items-baseline justify-between gap-3 border-b-2 border-ink pb-2">
        <h2 className="font-serif text-[26px] font-bold">Berita {cat.name}</h2>
        <span className="text-sm text-mute">{list.length} berita</span>
      </div>
      <NewsFeed key={cat.slug} articles={list} scroll />
    </Shell>
  );
}
