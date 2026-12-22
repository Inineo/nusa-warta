"use client";
import { useState } from "react";

export default function Newsletter() {
  const [ok, setOk] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setOk(true); e.currentTarget.reset(); }}
      className="rounded-[14px] border border-line bg-surface p-5"
    >
      <h4 className="mb-3 font-serif text-xl font-bold">Buletin pagi</h4>
      <p className="text-[13px] text-mute">Ringkasan berita penting, terkirim setiap pukul 06.00.</p>
      <input type="email" required placeholder="Alamat email" aria-label="Alamat email" className="my-2.5 w-full rounded-[10px] border border-line bg-bg px-3.5 py-2.5" />
      <button className="w-full rounded-[10px] bg-accent py-2.5 font-semibold text-on">Berlangganan</button>
      <div className="mt-2 min-h-5 text-sm text-accent">{ok && "Terima kasih. Cek email Anda untuk konfirmasi."}</div>
    </form>
  );
}
