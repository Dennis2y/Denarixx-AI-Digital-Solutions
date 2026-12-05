export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <img src="/icon-192.png" alt="" width={40} height={40} className="shrink-0 rounded-md" />
      <span className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-wider text-primary">DENARIXX</span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-white">Technology</span>
      </span>
    </span>
  );
}
