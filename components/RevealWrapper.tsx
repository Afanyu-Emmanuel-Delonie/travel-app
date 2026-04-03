'use client'

import { useReveal } from '@/hooks/useReveal'

type Props = {
  children: React.ReactNode
  className?: string
}

export default function RevealWrapper({ children, className }: Props) {
  const ref = useReveal()
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
