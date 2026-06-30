/*
  Terminal / test-runner uslubidagi qayta ishlatiladigan bo'laklar.
  Skills va About bo'limlaridagi vizual til bilan bir xil.
*/

/* Yashil pulslovchi status nuqtasi */
export function PulseDot() {
  return (
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
      <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
    </span>
  )
}

/* Terminal sarlavhasi — svetofor nuqtalari + mono yo'l */
export function TermHeader({ path }: { path: string }) {
  return (
    <div className="mb-5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      <span className="size-2 rounded-full bg-destructive/70" />
      <span className="size-2 rounded-full bg-amber-400/70" />
      <span className="size-2 rounded-full bg-primary/80" />
      <span className="ml-2 truncate">{path}</span>
    </div>
  )
}

/*
  Karta hover effekti: yumshoq yashil glow + yuqorida yonadigan urg'u chizig'i.
  Ota element `group relative ... [transform-style:preserve-3d]` bo'lishi,
  asosiy kontent esa `relative z-10` olishi kerak.
*/
export function CardGlow() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/0 to-brand-2/0 opacity-0 transition-opacity duration-500 group-hover:from-brand/[0.07] group-hover:to-brand-2/[0.05] group-hover:opacity-100" />
      </div>
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </>
  )
}
