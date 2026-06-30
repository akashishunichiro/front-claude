import { lazy, Suspense, useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Mail, ArrowDown, MapPin } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { MagneticButton } from "@/components/MagneticButton"
import { TiltCard, Depth } from "@/components/TiltCard"
import { staggerContainer, fadeUpItem } from "@/components/primitives"
import { profile, techStack, stats } from "@/data/portfolio"

/* 3D sahna alohida bundle'ga ajratiladi (lazy) */
const HeroScene = lazy(() =>
  import("@/components/three/HeroScene").then((m) => ({ default: m.HeroScene })),
)

function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand/25 blur-[100px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-32 h-96 w-96 rounded-full bg-brand-2/20 blur-[110px]"
        animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % profile.roles.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.2em] items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="bg-gradient-to-r from-brand via-cyan to-brand-2 bg-clip-text font-semibold text-transparent"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-16"
    >
      <FloatingOrbs />

      {/* 3D sahna foni */}
      <div className="absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>
      {/* Matn o'qilishi uchun yumshoq overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/0 via-background/25 to-background/85" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.div
          variants={fadeUpItem}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Yangi imkoniyatlarga ochiq
        </motion.div>

        <motion.h1
          variants={fadeUpItem}
          className="mt-6 bg-gradient-to-b from-white to-white/65 bg-clip-text font-display text-5xl font-bold tracking-tight text-transparent sm:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={fadeUpItem}
          className="mt-4 text-2xl sm:text-3xl"
        >
          <RotatingRole />
        </motion.p>

        <motion.p
          variants={fadeUpItem}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Backend tizimlarni test qilish, xatolarni aniqlash va sifatni
          ta'minlashga ixtisoslashgan. Python · Django · REST API · Agile.
        </motion.p>

        <motion.div
          variants={fadeUpItem}
          className="mt-5 flex items-center justify-center gap-1.5 text-sm text-muted-foreground"
        >
          <MapPin className="size-4" /> {profile.location}
        </motion.div>

        {/* Tech teglar */}
        <motion.ul
          variants={fadeUpItem}
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
        >
          {techStack.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border bg-card/50 px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </motion.ul>

        {/* CTA */}
        <motion.div
          variants={fadeUpItem}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <MagneticButton asChild size="lg" className="w-full sm:w-auto">
            <a href="#contact">
              <Mail /> Bog'lanish
            </a>
          </MagneticButton>
          <MagneticButton asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub profili
            </a>
          </MagneticButton>
        </motion.div>

        {/* Statistika */}
        <motion.dl
          variants={fadeUpItem}
          className="mx-auto mt-14 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <TiltCard key={s.label} intensity={10} className="h-full">
              <div className="h-full rounded-xl border border-border bg-card/40 p-4 backdrop-blur [transform-style:preserve-3d]">
                <Depth z={34}>
                  <dt className="bg-gradient-to-br from-brand to-cyan bg-clip-text text-2xl font-bold text-transparent">
                    {s.value}
                  </dt>
                </Depth>
                <dd className="mt-1 text-xs text-muted-foreground [transform:translateZ(10px)]">
                  {s.label}
                </dd>
              </div>
            </TiltCard>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll indikatori */}
      <motion.a
        href="#about"
        aria-label="Pastga"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="size-5" />
      </motion.a>
    </section>
  )
}
