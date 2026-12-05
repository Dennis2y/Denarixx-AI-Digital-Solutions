export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <img src="/media/denarixx-technology-emblem.png" alt="" width={40} height={40} className="h-9 w-9 shrink-0 rounded-md object-contain sm:h-10 sm:w-10" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-xs font-bold sm:text-sm tracking-wider text-primary">DENARIXX</span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-white">Technology</span>
      </span>
    </span>
  );
}
