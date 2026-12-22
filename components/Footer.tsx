import Link from "next/link";

const cols = [
  { h: "Kanal", l: ["Nasional", "Ekonomi", "Teknologi", "Olahraga"] },
  { h: "Perusahaan", l: ["Tentang kami", "Redaksi", "Pedoman media siber", "Karier"] },
  { h: "Bantuan", l: ["Kontak", "Pasang iklan", "Kebijakan privasi", "Syarat penggunaan"] },
];

export default function Footer() {
  return (
    <footer className="bg-ink pb-6 pt-12 text-bg">
      <div className="mx-auto max-w-[1200px] px-5">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <div className="font-serif text-[28px] font-bold leading-none">Nusa<span className="text-accent">Warta</span></div>
            <p className="mt-2.5 text-sm text-bg/70">Portal berita yang menyajikan informasi akurat dan berimbang dari seluruh penjuru Nusantara.</p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h6 className="mb-2.5 font-semibold">{c.h}</h6>
              {c.l.map((x) => <Link key={x} href={c.h === "Kanal" ? `/${x.toLowerCase()}` : x === "Redaksi" ? "/redaksi" : "#"} className="block py-1 text-sm text-bg/70 hover:text-bg">{x}</Link>)}
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-bg/15 pt-4 text-[13px] text-bg/60">© 2026 Nusa Warta. Seluruh hak cipta dilindungi.</div>
      </div>
    </footer>
  );
}
