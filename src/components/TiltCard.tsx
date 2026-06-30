import { useRef, type ReactNode } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react"
import { cn } from "@/lib/utils"

/**
 * 3D tilt — sichqoncha ortidan egiluvchi karta + yorug'lik (glare) effekti.
 * Ota elementga perspektiva qo'shadi, ichida rotateX/rotateY ni spring bilan jonlatadi.
 *
 * preserve-3d zanjiri: TiltCard ichidagi har bir Card/CardContent/ul va boshqa
 * oraliq o'rovchi `[transform-style:preserve-3d]` arbitrary klassini olishi shart,
 * aks holda bolalardagi `translateZ` tekislashib (coplanar) qoladi.
 */
export function TiltCard({
  children,
  className,
  intensity = 9,
}: {
  children: ReactNode
  className?: string
  intensity?: number
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 200,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 200,
    damping: 18,
  })

  const glareX = useTransform(px, [-0.5, 0.5], ["0%", "100%"])
  const glareY = useTransform(py, [-0.5, 0.5], ["0%", "100%"])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.14), transparent 45%)`

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function reset() {
    px.set(0)
    py.set(0)
  }

  // Reduced-motion: hech qanday perspektiva/spring/glare yo'q — tekis o'rovchi.
  // (JS motion-value transformlari CSS media-query bilan to'xtamaydi, shu sabab shu yerda.)
  if (reduced) {
    return <div className={cn("h-full", className)}>{children}</div>
  }

  return (
    <div className="h-full [perspective:1200px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative h-full", className)}
      >
        {children}
        {/* Yorug'lik effekti */}
        <motion.div
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 [transform:translateZ(1px)] hover:opacity-100"
        />
      </motion.div>
    </div>
  )
}

/**
 * Depth — TiltCard ichida bitta elementni tomoshabin tomon "ko'taradigan" qatlam.
 * `transform: translateZ(z)` + `transform-style: preserve-3d` ni birga qo'llaydi,
 * shunda ichkaridagi yana ko'tarilgan bolalar ham 3D'da qolaveradi (zanjir uzilmaydi).
 *
 * Standart Z shkalasi (px): recess -1, base 0, body 12-14, mid 24-28,
 * chip 30, hero 40, max 46.
 *
 * Eslatma: bitta elementni ko'tarish uchun ko'pincha mavjud elementga to'g'ridan-to'g'ri
 * `[transform:translateZ(Npx)]` arbitrary klassini qo'yish afzalroq (yangi ota
 * o'rovchi qo'shilmaydi). Depth'ni faqat bir nechta birodar element bir xil Z'ni
 * ulashganda yoki o'rovchi kod soddalashganda ishlating.
 *
 * reduced-motion: index.css'dagi qoidalar inline `translateZ` va `transform-style`'ni
 * avtomatik tekislaydi, shu sabab bu yerda alohida JS guard kerak emas.
 */
export function Depth({
  z,
  className,
  children,
}: {
  z: number
  className?: string
  children: ReactNode
}) {
  return (
    <div
      style={{ transform: `translateZ(${z}px)` }}
      className={cn("[transform-style:preserve-3d]", className)}
    >
      {children}
    </div>
  )
}
