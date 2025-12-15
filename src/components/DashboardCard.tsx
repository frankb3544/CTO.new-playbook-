import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore, type Category } from '@/store/useAppStore'
import { clsx } from 'clsx'
import { ArrowRight } from 'lucide-react'

interface DashboardCardProps {
  title: string
  description: string
  category: Category
  gradient: string
  icon: React.ReactNode
}

export const DashboardCard = ({
  title,
  description,
  category,
  gradient,
  icon,
}: DashboardCardProps) => {
  const navigate = useNavigate()
  const { setSelectedCategory } = useAppStore()
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovering) return

      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = (y - centerY) * 0.05
      const rotateY = (centerX - x) * 0.05

      setMousePosition({ x: rotateY, y: rotateX })
    }

    if (!prefersReducedMotion) {
      card.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isHovering, prefersReducedMotion])

  const handleCardInteraction = () => {
    if (category) {
      setSelectedCategory(category)
      navigate(`/category/${category}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleCardInteraction()
    }
  }

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Select ${title} category`}
      onClick={handleCardInteraction}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false)
        setMousePosition({ x: 0, y: 0 })
      }}
      className={clsx(
        'relative h-72 rounded-2xl cursor-pointer overflow-hidden group',
        'transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500',
        'dark:focus-visible:ring-offset-gray-950',
        prefersReducedMotion ? '' : 'hover:shadow-2xl'
      )}
      style={
        !prefersReducedMotion && isHovering
          ? {
              transform: `perspective(1200px) rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg) scale(1.05)`,
              transition: 'none',
            }
          : {
              transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)',
              transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.320, 1)',
            }
      }
    >
      {/* Background with gradient and image overlay */}
      <div
        className={clsx(
          'absolute inset-0',
          gradient,
          'transition-transform duration-300 group-hover:scale-110'
        )}
        style={
          !prefersReducedMotion
            ? { transform: `translateZ(0)` }
            : undefined
        }
      />

      {/* Glass effect overlay */}
      <div className="absolute inset-0 glass backdrop-blur-md" />

      {/* Content */}
      <div className="relative h-full p-6 md:p-8 flex flex-col justify-between z-10">
        {/* Icon and title section */}
        <div>
          <div className="mb-4 p-3 bg-white/10 dark:bg-white/5 rounded-xl w-fit backdrop-blur-sm group-hover:bg-white/20 dark:group-hover:bg-white/10 transition-colors">
            <div className="text-3xl">{icon}</div>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white drop-shadow-lg">
            {title}
          </h3>
          <p className="text-sm md:text-base text-white/80 drop-shadow">
            {description}
          </p>
        </div>

        {/* Footer with arrow */}
        <div className="flex items-center justify-between">
          <span className="text-xs md:text-sm font-semibold text-white/70 uppercase tracking-wider">
            Explore Now
          </span>
          <div
            className={clsx(
              'p-2 rounded-full bg-white/10 backdrop-blur-sm',
              'transition-all duration-300',
              'group-hover:bg-white/20 group-hover:translate-x-1'
            )}
          >
            <ArrowRight size={20} className="text-white" />
          </div>
        </div>
      </div>

      {/* Entrance animation */}
      <style>{`
        @keyframes cardFadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        [role="button"] {
          animation: cardFadeInScale 0.6s ease-out forwards;
        }
        
        [role="button"]:nth-child(1) {
          animation-delay: 0.1s;
        }
        
        [role="button"]:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        [role="button"]:nth-child(3) {
          animation-delay: 0.3s;
        }
        
        [role="button"]:nth-child(4) {
          animation-delay: 0.4s;
        }
        
        @media (prefers-reduced-motion: reduce) {
          [role="button"] {
            animation: none;
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
