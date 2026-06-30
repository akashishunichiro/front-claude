import { motion } from "motion/react"
import { Mail, Phone, ArrowUpRight, Send } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Section } from "@/components/primitives"
import { TiltCard, Depth } from "@/components/TiltCard"
import { MagneticButton } from "@/components/MagneticButton"
import { TermHeader, PulseDot, CardGlow } from "@/components/terminal"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { profile } from "@/data/portfolio"

const methods = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Telefon",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "akashishunichiro",
    href: profile.github,
  },
]

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Keling, gaplashamiz"
      title="Bog'lanish"
      subtitle="Loyiha, hamkorlik yoki imkoniyat — har qanday savol bilan murojaat qiling."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {methods.map((m, i) => (
          <TiltCard key={m.label} intensity={8} className="h-full">
            <motion.a
              href={m.href}
              target={m.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 240, damping: 24 }}
              whileHover={{ y: -5 }}
              className="group relative flex h-full flex-col rounded-2xl border border-border/70 bg-card/50 p-6 backdrop-blur transition-colors hover:border-primary/40 [transform-style:preserve-3d]"
            >
              <CardGlow />
              <div className="relative z-10 flex h-full flex-col [transform-style:preserve-3d]">
                <ArrowUpRight className="absolute right-1 top-1 size-4 text-muted-foreground transition-transform [transform:translateZ(40px)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <Depth
                  z={30}
                  className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand/25 to-brand-2/20 text-primary shadow-lg shadow-brand/20 ring-1 ring-border"
                >
                  <m.icon className="size-5" />
                </Depth>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </p>
                <p className="mt-1 truncate font-medium text-foreground">{m.value}</p>
              </div>
            </motion.a>
          </TiltCard>
        ))}
      </div>

      <TiltCard intensity={4} className="mt-10 h-auto">
        <div className="rounded-3xl border border-border/70 bg-gradient-to-br from-brand/10 via-card/40 to-brand-2/10 p-8 text-center backdrop-blur [transform-style:preserve-3d] sm:p-12">
          <div className="[transform:translateZ(8px)]">
            <TermHeader path="~/contact/message" />
          </div>
          <h3 className="text-2xl font-bold [transform:translateZ(24px)] sm:text-3xl">
            Birgalikda sifatli mahsulot yarataylik
          </h3>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground [transform:translateZ(12px)]">
            Hozir yangi imkoniyatlarga ochiqman. Tezkor aloqa kartamni ko'ring.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 [transform:translateZ(14px)] sm:flex-row">
            <Dialog>
              <DialogTrigger asChild>
                <MagneticButton size="lg">
                  <Send /> Tezkor aloqa kartasi
                </MagneticButton>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{profile.name}</DialogTitle>
                  <DialogDescription>
                    {profile.roles.join(" · ")}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  {methods.map((m) => (
                    <a
                      key={m.label}
                      href={m.href}
                      target={m.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-border bg-background/50 p-3 transition-colors hover:border-primary/40"
                    >
                      <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                        <m.icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{m.label}</p>
                        <p className="truncate text-sm font-medium">{m.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            <MagneticButton asChild size="lg" variant="outline">
              <a href={`mailto:${profile.email}`}>
                <Mail /> Email yuborish
              </a>
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 border-t border-border/50 pt-5 font-mono text-xs text-primary [transform:translateZ(8px)]">
            <PulseDot />
            online · ~24h ichida javob
          </div>
        </div>
      </TiltCard>
    </Section>
  )
}
