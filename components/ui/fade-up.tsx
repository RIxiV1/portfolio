'use client'

import { motion } from 'motion/react'
import { ReactNode } from 'react'

interface FadeUpProps {
  children: ReactNode
  delay?: number
  className?: string
}

const VIEWPORT = { once: true, margin: '0px 0px -20px 0px' } as const
const EASE = [0.22, 1, 0.36, 1] as const

export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        duration: 0.35,
        delay: Math.min(delay, 0.15),
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
