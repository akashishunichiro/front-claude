import { useRef, type ComponentProps, type MouseEvent } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"

type ButtonProps = ComponentProps<typeof Button>

/**
 * MagneticButton — shadcn Button'ni o'rab, uni sichqonchaga "magnit"day yumshoq
 * ergashtiradi. Element ustida kursor harakatlanganda Button markazga nisbatan
 * ozgina suriladi (useMotionValue + useSpring), sichqoncha chiqib ketganda nolga
 * qaytadi. Button'ning barcha proplari (variant, size, asChild, children,
 * className, onClick, ...) o'zgarmasdan uzatiladi.
 *
 * reduced-motion: foydalanuvchi harakatni kamaytirsa, magnit effekt o'chadi va
 * oddiy Button qaytariladi (JS motion-value transformlari CSS media-query bilan
 * to'xtamaydi, shu sabab shu yerda alohida guard bor).
 *
 * `strength` — maksimal surilish (px), standart 8.
 */
export function MagneticButton({
  strength = 8,
  className,
  ...props
}: ButtonProps & { strength?: number }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  function handleMove(e: MouseEvent<HTMLSpanElement>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - rect.left) / rect.width - 0.5
    const dy = (e.clientY - rect.top) / rect.height - 0.5
    x.set(dx * strength * 2)
    y.set(dy * strength * 2)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  if (reduced) {
    return <Button className={className} {...props} />
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-flex"
    >
      <Button className={className} {...props} />
    </motion.span>
  )
}
