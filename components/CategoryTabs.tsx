import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoryTabs({ active = "" }: { active?: string }) {
  const items = [{ name: "Semua", slug: "" }, ...categories];
  return (
    <div className="mb-2 flex gap-1.5 overflow-x-auto pb-2.5 [scrollbar-width:thin]">
      {items.map((c) => (
        <Link
          key={c.slug}
          href={c.slug ? `/${c.slug}` : "/"}
          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${active === c.slug ? "bg-ink text-bg" : "text-mute hover:text-ink"}`}
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
