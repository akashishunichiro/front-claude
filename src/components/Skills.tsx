import { motion } from "motion/react"
import { ShieldCheck, Code2, Users, Check, type LucideIcon } from "lucide-react"
import { Section, staggerContainer, fadeUpItem } from "@/components/primitives"
import { TiltCard, Depth } from "@/components/TiltCard"
import { Card, CardContent } from "@/components/ui/card"
import { skills } from "@/data/portfolio"

const iconMap: Record<string, LucideIcon> = {
  test: ShieldCheck,
  code: Code2,
  users: Users,
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Nimani uddalayman"
      title="Ko'nikmalar"
      subtitle="Sifat nazorati, backend dasturlash va jamoaviy ishni birlashtirgan holda."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-6 md:grid-cols-3"
      >
        {skills.map((group, idx) => {
          const Icon = iconMap[group.icon]
          const total = group.items.length
          return (
            <motion.div key={group.title} variants={fadeUpItem}>
              <TiltCard className="h-full">
                <Card className="group relative h-full border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
                  {/* Dekorativ tekis qatlam (3D'dan tashqari, kesilgan) */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                    <span className="absolute right-3 top-0 select-none font-mono text-7xl font-bold leading-none text-primary/[0.07]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-br from-brand/0 to-brand-2/0 opacity-0 transition-opacity duration-500 group-hover:from-brand/[0.08] group-hover:to-brand-2/[0.06] group-hover:opacity-100" />
                  </div>
                  {/* Yuqori urg'u chizig'i (hover'da yonadi) */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <CardContent className="relative z-10 p-7 [transform-style:preserve-3d]">
                    {/* Terminal yorlig'i */}
                    <Depth z={20}>
                      <div className="mb-5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                        <span className="size-2 rounded-full bg-destructive/70" />
                        <span className="size-2 rounded-full bg-amber-400/70" />
                        <span className="size-2 rounded-full bg-primary/80" />
                        <span className="ml-2 truncate">~/skills/{group.icon}</span>
                      </div>
                    </Depth>

                    <Depth z={46} className="inline-flex">
                      <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand/25 to-brand-2/20 text-primary shadow-lg shadow-brand/30 ring-1 ring-border transition-shadow duration-300 group-hover:shadow-brand/60">
                        <Icon className="size-6" />
                      </span>
                    </Depth>

                    <Depth z={28}>
                      <h3 className="mt-5 text-lg font-semibold">{group.title}</h3>
                    </Depth>

                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground"
                        >
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded bg-primary/15 text-primary ring-1 ring-primary/20">
                            <Check className="size-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* "Tests passed" footer */}
                    <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                      </span>
                      ✓ {total}/{total} passed
                    </div>
                  </CardContent>
                </Card>
              </TiltCard>
            </motion.div>
          )
        })}
      </motion.div>
    </Section>
  )
}
