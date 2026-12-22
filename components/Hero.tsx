import Link from "next/link";
import Tag from "./Tag";
import Thumb from "./Thumb";
import { lead, sideStories } from "@/lib/data";

export default function Hero() {
  return (
    <section aria-label="Berita utama" className="my-7 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <Link href="#" className="relative flex min-h-[360px] items-end overflow-hidden rounded-2xl text-white lg:min-h-[440px]">
        <Thumb hue={lead.hue} category={lead.category} src={lead.image} alt={lead.title} className="absolute inset-0" />
        <div className="relative z-10 w-full bg-gradient-to-t from-black/75 to-transparent p-5 sm:p-8">
          <Tag onImage>{lead.category}</Tag>
          <h1 className="my-3 font-serif text-[26px] font-bold leading-[1.12] tracking-tight sm:text-[40px]">{lead.title}</h1>
          <div className="text-[13px] text-white/80">Redaksi Nusa Warta · 18 Des 2026 · {lead.time}</div>
        </div>
      </Link>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        {sideStories.map((s) => (
          <Link key={s.id} href="#" className="group block overflow-hidden rounded-[14px] border border-line bg-surface">
            <Thumb hue={s.hue} category={s.category} src={s.image} alt={s.title} className="h-[150px]" />
            <div className="p-4">
              <Tag>{s.category}</Tag>
              <h3 className="my-2 font-serif text-xl font-semibold leading-tight group-hover:text-accent">{s.title}</h3>
              <div className="text-[13px] text-mute">{s.time}</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
