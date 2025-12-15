import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ReactNode } from 'react'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

interface CardProps {
  children: ReactNode
  className?: string
  gradientBorder?: boolean
}

export const Card = ({ children, className, gradientBorder }: CardProps) => {
  return (
    <div
      className={cn(
        'glass rounded-xl p-6 transition-all duration-300',
        gradientBorder && 'gradient-border',
        className
      )}
    >
      {children}
    </div>
  )
}
