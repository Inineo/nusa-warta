"use client";
import Link from "next/link";
import { useState } from "react";
import AdSlot from "./AdSlot";
import Tag from "./Tag";
import Thumb from "./Thumb";
import type { Article } from "@/lib/data";

export default function NewsFeed({ articles, scroll = false }: { articles: Article[]; scroll?: boolean }) {
  const [shown, setShown] = useState(scroll ? articles.length : 6);

  if (articles.length === 0) {
    return <p className="py-8 text-[13px] text-mute">Tidak ada berita yang cocok. Coba kata kunci atau kanal lain.</p>;
  }
  return (
    <>
      <div className={scroll ? "lg:relative lg:min-h-[420px] lg:flex-1" : ""}>
      <div className={scroll ? "max-h-[70vh] overflow-y-auto overscroll-contain pr-3 [scrollbar-width:thin] lg:absolute lg:inset-0 lg:max-h-none" : ""}>
        {articles.slice(0, shown).map((a, i) => (
          <div key={a.id}>
            <Link href="#" className="group grid grid-cols-[110px_1fr] gap-3.5 border-b border-line py-5 sm:grid-cols-[200px_1fr] sm:gap-5">
              <Thumb hue={a.hue} category={a.category} src={a.image} alt={a.title} className="aspect-[4/3] rounded-xl" />
              <div>
                <Tag>{a.category}</Tag>
                <h3 className="my-2 font-serif text-lg font-semibold leading-tight group-hover:text-accent sm:text-[22px]">{a.title}</h3>
                <p className="line-clamp-2 hidden text-[15px] text-mute sm:block">{a.excerpt}</p>
                <div className="mt-2 text-[13px] text-mute">{a.time}</div>
              </div>
            </Link>
            {i === 2 && <div className="my-6"><AdSlot label="Iklan" title="Slot iklan sisipan" size="728 × 110 px" className="h-[110px]" /></div>}
          </div>
        ))}
      </div>
      </div>
      {articles.length > shown && (
        <button onClick={() => setShown(shown + 4)} className="mx-auto mt-6 block rounded-full border border-ink px-7 py-3 font-semibold hover:bg-ink hover:text-bg">
          Muat berita lainnya
        </button>
      )}
    </>
  );
}
