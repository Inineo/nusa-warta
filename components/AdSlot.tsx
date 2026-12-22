/** Slot iklan. Ganti children dengan <a><img/></a> (banner) atau kode <ins class="adsbygoogle"> (Google Ads). */
export default function AdSlot({ title, size, className = "", label, children }: {
  title: string; size: string; className?: string; label?: string; children?: React.ReactNode;
}) {
  return (
    <div>
      {label && <div className="mb-1.5 text-[11px] text-mute">{label}</div>}
      <div
        className={`grid place-items-center rounded-xl border-[1.5px] border-dashed border-line px-3 text-center text-[13px] text-mute ${className}`}
        style={{ background: "repeating-linear-gradient(135deg,transparent 0 10px,rgb(var(--soft)) 10px 11px)" }}
      >
        {children ?? (<div><b className="block text-sm text-ink">{title}</b>{size}</div>)}
      </div>
    </div>
  );
}
