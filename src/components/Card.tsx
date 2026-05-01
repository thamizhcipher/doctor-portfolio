import { motion, useMotionValue, useSpring } from 'framer-motion'
import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
}

export function Card({ children, className = '', ...props }: CardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 }
  const rotateY = useSpring(mouseX, springConfig)
  const rotateX = useSpring(mouseY, springConfig)

  const handleMouseMove = ({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    const x = (clientX - left - width / 2) / 25
    const y = (clientY - top - height / 2) / 25
    mouseX.set(x)
    mouseY.set(-y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1200,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(props as any)}
      className={`rounded-lg border border-stone-200/80 bg-white/82 p-6 shadow-[0_18px_50px_rgba(31,41,35,0.08)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_24px_60px_rgba(31,41,35,0.12)] ${className}`}
    >
      <div style={{ transform: 'translateZ(20px)' }} className="h-full w-full">
        {children}
      </div>
    </motion.div>
  )
}
