import { useState } from "react"
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react"
import { Menu, X } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { navItems, profile } from "@/data/portfolio"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4">
      {/* Scroll progress — ekran tepasida */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-brand via-cyan to-brand-2"
      />

      {/* Suzuvchi glass pill */}
      <div className="mx-auto mt-3 flex h-14 max-w-5xl items-center justify-between rounded-full border border-border/60 bg-background/55 pl-5 pr-3 shadow-lg shadow-black/30 backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-2 font-display font-bold">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-brand-2 text-sm font-bold text-background">
            JN
          </span>
          <span className="hidden sm:inline">Javohir</span>
        </a>

        {/* Desktop menyu */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="hidden rounded-full sm:flex"
          >
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
          </Button>
          <Button asChild size="sm" className="hidden rounded-full sm:flex">
            <a href="#contact">Bog'lanish</a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menyu"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobil menyu — suzuvchi panel */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-border/60 bg-background/85 p-1.5 shadow-xl shadow-black/30 backdrop-blur-xl md:hidden"
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
