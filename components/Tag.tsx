export default function Tag({ children, onImage = false }: { children: React.ReactNode; onImage?: boolean }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold ${onImage ? "bg-white/20 text-white" : "bg-soft text-accent"}`}>
      {children}
    </span>
  );
}
