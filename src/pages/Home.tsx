import { DashboardCard } from '@/components/DashboardCard'
import { AnimatedBackdrop } from '@/components/AnimatedBackdrop'
import { ShoppingBag, TrendingUp, Briefcase, Compass } from 'lucide-react'

export const HomePage = () => {
  return (
    <div className="relative min-h-screen">
      {/* Hero Backdrop */}
      <AnimatedBackdrop />

      {/* Main Content */}
      <div className="relative z-10 px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <header className="mb-12 md:mb-16 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white drop-shadow-lg">
              Welcome to Your Dashboard
            </h1>
            <p className="text-lg md:text-xl text-white/80 drop-shadow">
              Choose your role and explore endless opportunities
            </p>
          </header>

          {/* Dashboard Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <DashboardCard
              title="Buyer"
              description="Discover and purchase premium products with exclusive deals"
              category="buyer"
              gradient="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500"
              icon={<ShoppingBag className="w-8 h-8" />}
            />
            <DashboardCard
              title="Seller"
              description="Grow your business and reach millions of customers"
              category="seller"
              gradient="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500"
              icon={<TrendingUp className="w-8 h-8" />}
            />
            <DashboardCard
              title="Investor"
              description="Find promising startups and investment opportunities"
              category="investor"
              gradient="bg-gradient-to-br from-green-600 via-emerald-500 to-teal-500"
              icon={<Briefcase className="w-8 h-8" />}
            />
            <DashboardCard
              title="Explore"
              description="Discover new categories, trends, and market insights"
              category="explore"
              gradient="bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500"
              icon={<Compass className="w-8 h-8" />}
            />
          </div>

          {/* Footer Note */}
          <footer className="mt-16 md:mt-20 text-center text-white/60 text-sm">
            <p>Navigate with keyboard arrow keys and press Enter to select • All features are fully accessible</p>
          </footer>
        </div>
      </div>
    </div>
  )
}
