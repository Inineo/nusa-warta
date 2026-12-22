import AdSlot from "./AdSlot";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { articles, getCategory } from "@/lib/data";

/** Kerangka bersama semua halaman: topbar, navbar, banner pemerintah, konten + sidebar, footer. */
export default function Shell({ active = "", q = "", hero, fill = false, children }: {
  active?: string; q?: string; hero?: React.ReactNode; fill?: boolean; children: React.ReactNode;
}) {
  const cat = getCategory(active);
  const items = cat ? articles.filter((a) => a.category === cat.name).map((a) => a.title) : undefined;
  return (
    <>
      <Topbar items={items} />
      <Navbar active={active} q={q} />
      <div className="mx-auto mt-5 max-w-[1200px] px-5">
        {/* BANNER PEMERINTAH: ganti dengan <a><img/></a> ukuran 970×100 */}
        <AdSlot title="Slot banner pemerintah" size="970 × 100 px · layanan publik & pengumuman resmi" className="h-[70px] sm:h-[100px]" />
      </div>
      <main className="mx-auto max-w-[1200px] px-5">
        {hero}
        <div className={`grid gap-9 pb-12 lg:grid-cols-[minmax(0,1fr)_320px] ${hero ? "" : "mt-7"}`}>
          <section className={fill ? "flex min-w-0 flex-col" : ""}>{children}</section>
          <Sidebar category={cat} />
        </div>
      </main>
      <Footer />
    </>
  );
}
