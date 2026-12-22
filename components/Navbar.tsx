"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/data";

/** active = slug halaman yang sedang dibuka ("" untuk beranda) */
export default function Navbar({ active, q = "" }: { active: string; q?: string }) {
  const [open, setOpen] = useState(!!q);
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setMenu(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", off); document.removeEventListener("keydown", esc); };
  }, [menu]);

  const main = [{ name: "Beranda", slug: "" }, ...categories.filter((c) => !c.more)];
  const more = categories.filter((c) => c.more);
  const moreActive = more.some((c) => c.slug === active) && !q;
  const toggleTheme = () => document.documentElement.classList.toggle("dark");
  const btn = "h-[38px] w-[38px] rounded-full border border-line hover:bg-soft";
  const item = (on: boolean) => `whitespace-nowrap rounded-lg px-3 py-2 font-medium hover:bg-soft hover:text-accent ${on ? "bg-soft text-accent" : "text-mute"}`;

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-5 sm:gap-3">
        <Link href="/" className="mr-2 whitespace-nowrap font-serif text-[28px] font-bold leading-none tracking-tight sm:mr-4">
          Nusa<span className="text-accent">Warta</span>
        </Link>

        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
          {main.map((c) => {
            const on = active === c.slug && !q;
            return (
              <Link key={c.slug} href={c.slug ? `/${c.slug}` : "/"} aria-current={on ? "page" : undefined} className={item(on)}>{c.name}</Link>
            );
          })}
        </div>

        <div ref={ref} className="relative">
          <button
            aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}
            className={`flex items-center gap-1 ${item(moreActive || menu)}`}
          >
            Lainnya <span aria-hidden className={`text-xs transition-transform ${menu ? "rotate-180" : ""}`}>▾</span>
          </button>
          <div data-menu role="menu" className={`${menu ? "" : "hidden"} absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-line bg-surface p-1.5 shadow-lg`}>
            {more.map((c) => (
              <Link key={c.slug} role="menuitem" href={`/${c.slug}`} onClick={() => setMenu(false)}
                className={`block rounded-lg px-3 py-2 font-medium hover:bg-soft hover:text-accent ${active === c.slug && !q ? "bg-soft text-accent" : ""}`}>
                {c.name}
              </Link>
            ))}
            <Link role="menuitem" href="/redaksi" onClick={() => setMenu(false)} className="block rounded-lg border-t border-line px-3 py-2 font-medium hover:bg-soft hover:text-accent sm:hidden">Redaksi</Link>
          </div>
        </div>

        <Link href="/redaksi" aria-current={active === "redaksi" && !q ? "page" : undefined} className={`hidden sm:block ${item(active === "redaksi" && !q)}`}>Redaksi</Link>

        <div className="flex gap-2">
          <button className={btn} onClick={() => setOpen(!open)} aria-label="Cari">⌕</button>
          <button className={`${btn} hidden sm:block`} onClick={toggleTheme} aria-label="Ganti tema">◐</button>
        </div>
      </div>
      {open && (
        <form action="/" className="border-t border-line">
          <div className="mx-auto max-w-[1200px] px-5">
            <input
              name="q" defaultValue={q} autoFocus placeholder="Cari berita, topik, atau penulis" aria-label="Cari berita"
              className="w-full bg-transparent py-4 font-serif text-xl font-medium outline-none"
            />
          </div>
        </form>
      )}
    </nav>
  );
}
