"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect, useRef } from "react"

export default function CursorPet() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 220, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 220, damping: 20 })

  const prevX = useRef(0)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 20)
      mouseY.set(e.clientY - 20)
    }

    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [mouseX, mouseY])

  return (
    <motion.div
      style={{
        translateX: springX,
        translateY: springY,
      }}
      animate={{
        rotate: springX.get() > prevX.current ? 15 : -15,
        y: [0, -5, 0], // floating effect
      }}
      transition={{
        y: {
          repeat: Infinity,
          duration: 1.5,
          ease: "easeInOut",
        },
      }}
      onUpdate={() => {
        prevX.current = springX.get()
      }}
      className="fixed top-0 left-0 pointer-events-none z-[9999] text-4xl drop-shadow-[0_0_15px_orange] drop-shadow-[0_0_30px_red]"
    >
      <img
  src="/dragon.gif"
  className="w-20 h-20 pointer-events-none select-none"
  alt="dragon"
/>

    </motion.div>
  )
}

