import { Mail, Phone, MapPin, Quote, ArrowUpRight } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Section, Reveal } from "@/components/primitives"
import { TiltCard, Depth } from "@/components/TiltCard"
import { Card, CardContent } from "@/components/ui/card"
import { profile } from "@/data/portfolio"

const facts = [
  { icon: MapPin, label: "Manzil", value: profile.location },
  { icon: Phone, label: "Telefon", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: GithubIcon, label: "GitHub", value: "akashishunichiro", href: profile.github },
]

const focus = ["QA Testing", "Backend", "REST API", "Agile", "SDLC"]

/* Yashil pulslovchi status nuqtasi */
function PulseDot() {
  return (
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
      <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
    </span>
  )
}

/* Terminal uslubidagi karta sarlavhasi */
function TermHeader({ path }: { path: string }) {
  return (
    <div className="mb-5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      <span className="size-2 rounded-full bg-destructive/70" />
      <span className="size-2 rounded-full bg-amber-400/70" />
      <span className="size-2 rounded-full bg-primary/80" />
      <span className="ml-2 truncate">{path}</span>
    </div>
  )
}

export function About() {
  return (
    <Section id="about" eyebrow="Tanishuv" title="Men haqimda">
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Bio */}
        <Reveal className="lg:col-span-3">
          <TiltCard intensity={6} className="h-full">
            <Card className="group relative h-full border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <Quote className="absolute -bottom-6 -right-4 size-40 text-primary/[0.05]" />
                <div className="absolute inset-0 bg-gradient-to-br from-brand/0 to-brand-2/0 opacity-0 transition-opacity duration-500 group-hover:from-brand/[0.07] group-hover:to-brand-2/[0.05] group-hover:opacity-100" />
              </div>
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <CardContent className="relative z-10 p-7 sm:p-9 [transform-style:preserve-3d]">
                <Depth z={20}>
                  <TermHeader path="~/about/profile.md" />
                </Depth>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  {profile.summary}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Aniq test hujjatlari tayyorlash va ilovalar to'g'ri ishlashini
                  ta'minlashga intilaman.
                </p>

                {/* Fokus teglari */}
                <div className="mt-6 flex flex-wrap gap-2 [transform:translateZ(12px)]">
                  {focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-md border border-border bg-background/40 px-2.5 py-1 font-mono text-xs text-primary/90"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Status */}
                <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                  <PulseDot />
                  open_to_work = true
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </Reveal>

        {/* Aloqa ma'lumotlari */}
        <Reveal delay={0.1} className="lg:col-span-2">
          <TiltCard intensity={6} className="h-full">
            <Card className="group relative h-full border-border/70 bg-card/50 backdrop-blur transition-colors [transform-style:preserve-3d] hover:border-primary/50">
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/0 to-brand-2/0 opacity-0 transition-opacity duration-500 group-hover:from-brand/[0.07] group-hover:to-brand-2/[0.05] group-hover:opacity-100" />
              </div>
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <CardContent className="relative z-10 p-7 [transform-style:preserve-3d]">
                <TermHeader path="~/about/contact" />

                <ul className="space-y-1.5 [transform-style:preserve-3d]">
                  {facts.map((f) => {
                    const Inner = (
                      <>
                        <Depth
                          z={30}
                          className="grid size-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand/25 to-brand-2/20 text-primary shadow-lg shadow-brand/20 ring-1 ring-border"
                        >
                          <f.icon className="size-5" />
                        </Depth>
                        <span className="min-w-0">
                          <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                            {f.label}
                          </span>
                          <span className="block truncate font-medium text-foreground">
                            {f.value}
                          </span>
                        </span>
                        {f.href && (
                          <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover/row:opacity-100" />
                        )}
                      </>
                    )
                    const rowClass =
                      "group/row -mx-3 flex items-center gap-3.5 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-primary/30 hover:bg-primary/[0.06] [transform-style:preserve-3d]"
                    return (
                      <li key={f.label} className="[transform-style:preserve-3d]">
                        {f.href ? (
                          <a
                            href={f.href}
                            target={f.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className={rowClass}
                          >
                            {Inner}
                          </a>
                        ) : (
                          <div className={rowClass}>{Inner}</div>
                        )}
                      </li>
                    )
                  })}
                </ul>

                {/* Status */}
                <div className="mt-5 flex items-center gap-2 border-t border-border/50 pt-4 font-mono text-xs text-primary [transform:translateZ(8px)]">
                  <PulseDot />
                  online · ~24h ichida javob
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </Reveal>
      </div>
    </Section>
  )
}
