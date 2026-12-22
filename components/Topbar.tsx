"use client";
import { useEffect, useState } from "react";
import { ticker } from "@/lib/data";

export default function Topbar({ items = ticker }: { items?: string[] }) {
  const [i, setI] = useState(0);
  const [date, setDate] = useState("");
  useEffect(() => {
    setDate(new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);
  return (
    <div className="bg-ink text-[13px] text-bg">
      <div className="mx-auto flex max-w-[1200px] justify-between gap-4 px-5 py-1.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <b className="whitespace-nowrap rounded bg-accent px-2 font-semibold text-on">Terkini</b>
          <span className="truncate">{items[i % items.length]}</span>
        </div>
        <div className="hidden sm:block">{date}</div>
      </div>
    </div>
  );
}
