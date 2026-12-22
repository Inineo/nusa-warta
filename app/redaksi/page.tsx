import type { Metadata } from "next";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "Redaksi — Nusa Warta",
  description: "Susunan redaksi, pedoman pemberitaan, dan kontak Nusa Warta.",
};

const team = [
  "Pemimpin Redaksi", "Wakil Pemimpin Redaksi", "Redaktur Pelaksana", "Redaktur Nasional & Politik",
  "Redaktur Ekonomi & Teknologi", "Redaktur Olahraga & Hiburan", "Redaktur Foto & Video", "Tim Digital & Pengembangan",
];
const rules = [
  { t: "Kode etik jurnalistik", d: "Setiap berita ditulis akurat, berimbang, dan tidak beritikad buruk." },
  { t: "Pedoman media siber", d: "Mengatur verifikasi, koreksi, komentar pembaca, dan perlindungan data." },
  { t: "Hak jawab dan koreksi", d: "Pihak yang dirugikan dapat meminta hak jawab, dan kekeliruan kami perbaiki secara terbuka." },
];
const initials = (r: string) => r.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("").slice(0, 2);

export default function RedaksiPage() {
  return (
    <Shell active="redaksi">
      <header className="mb-8">
        <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-[44px]">Redaksi</h1>
        <p className="mt-2 max-w-xl text-mute">
          Nusa Warta dikelola tim redaksi yang bekerja berdasarkan kode etik jurnalistik. Kami menyajikan informasi yang diverifikasi dan terbuka terhadap koreksi.
        </p>
      </header>

      <h2 className="mb-3 border-b-2 border-ink pb-2 font-serif text-2xl font-bold">Susunan redaksi</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {team.map((r) => (
          <div key={r} className="flex items-center gap-3.5 rounded-[14px] border border-line bg-surface p-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-soft font-serif text-lg font-bold text-accent">{initials(r)}</div>
            <div>
              <div className="font-medium">Nama lengkap</div>
              <div className="text-sm text-mute">{r}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-mute">Nama contoh. Ganti dengan data redaksi Anda.</p>

      <h2 className="mb-3 mt-10 border-b-2 border-ink pb-2 font-serif text-2xl font-bold">Pedoman pemberitaan</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {rules.map((x) => (
          <div key={x.t} className="rounded-[14px] border border-line bg-surface p-5">
            <h3 className="font-serif text-lg font-semibold leading-tight">{x.t}</h3>
            <p className="mt-2 text-[15px] text-mute">{x.d}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 border-b-2 border-ink pb-2 font-serif text-2xl font-bold">Hubungi redaksi</h2>
      <dl className="grid gap-4 rounded-[14px] border border-line bg-surface p-5 sm:grid-cols-3">
        <div><dt className="text-sm text-mute">Redaksi</dt><dd className="font-medium">redaksi@nusawarta.example</dd></div>
        <div><dt className="text-sm text-mute">Kirim tips berita</dt><dd className="font-medium">tips@nusawarta.example</dd></div>
        <div><dt className="text-sm text-mute">Iklan dan kerja sama</dt><dd className="font-medium">iklan@nusawarta.example</dd></div>
        <div className="sm:col-span-3"><dt className="text-sm text-mute">Alamat</dt><dd className="font-medium">Jl. Contoh No. 1, Yogyakarta</dd></div>
      </dl>
    </Shell>
  );
}
