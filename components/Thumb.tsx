import Scene from "./Scene";

/** Thumbnail berita. Jika `src` (foto asli) ada, foto dipakai; jika tidak, ilustrasi kanal. */
export default function Thumb({ hue, category, src, alt = "", className = "" }: {
  hue: number; category?: string; src?: string; alt?: string; className?: string;
}) {
  return (
    <div
      className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}
      style={{ background: `linear-gradient(135deg,hsl(218 12% ${30 + hue * 0.03}%),hsl(220 18% 13%))` }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <Scene category={category} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 80% 20%,rgba(255,255,255,.2),transparent 50%)" }} />
        </>
      )}
    </div>
  );
}
