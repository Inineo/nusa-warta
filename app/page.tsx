import CategoryTabs from "@/components/CategoryTabs";
import Hero from "@/components/Hero";
import NewsFeed from "@/components/NewsFeed";
import Shell from "@/components/Shell";
import { articles } from "@/lib/data";

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const list = [...articles]
    .sort((a, b) => a.id - b.id)
    .filter((a) => (a.title + a.excerpt).toLowerCase().includes(q.toLowerCase()));

  return (
    <Shell fill q={q} hero={q ? undefined : <Hero />}>
      <div className="mb-4 flex items-baseline justify-between gap-3 border-b-2 border-ink pb-2">
        <h2 className="font-serif text-[26px] font-bold">{q ? `Hasil untuk “${q}”` : "Berita terbaru"}</h2>
        <CategoryTabs />
      </div>
      <NewsFeed key={q} articles={list} scroll />
    </Shell>
  );
}
