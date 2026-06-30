import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { Skills } from "@/components/Skills"
import { Experience } from "@/components/Experience"
import { Education } from "@/components/Education"
import { Contact } from "@/components/Contact"
import { profile } from "@/data/portfolio"

function App() {
  return (
    <div className="relative min-h-svh">
      {/* Modern atmosfera: harakatlanuvchi aurora + grain teksturasi */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-50 overflow-hidden"
      >
        <div className="aurora absolute inset-0" />
      </div>
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[60]" />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:flex-row">
          <p>
            © 2026 {profile.name}. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-xs">
            React · Tailwind · Framer Motion · shadcn/ui bilan qurilgan
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
