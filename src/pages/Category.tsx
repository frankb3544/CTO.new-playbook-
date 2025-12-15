import { useParams, useNavigate } from 'react-router-dom'
import { useAppStore, type Category } from '@/store/useAppStore'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { ArrowLeft } from 'lucide-react'

interface CategoryInfo {
  title: string
  description: string
  features: string[]
}

const categoryInfo: Record<'buyer' | 'seller' | 'investor' | 'explore', CategoryInfo> = {
  buyer: {
    title: 'Buyer Dashboard',
    description: 'Discover and purchase premium products with exclusive deals and personalized recommendations.',
    features: [
      'Browse thousands of products',
      'Exclusive member discounts',
      'Fast and secure checkout',
      'Order tracking',
      'Customer reviews and ratings',
      'Wishlist and favorites',
    ],
  },
  seller: {
    title: 'Seller Dashboard',
    description: 'Grow your business and reach millions of customers worldwide.',
    features: [
      'Easy product listing',
      'Sales analytics and insights',
      'Inventory management',
      'Automated pricing tools',
      'Marketing and promotion tools',
      'Seller protection program',
    ],
  },
  investor: {
    title: 'Investor Dashboard',
    description: 'Find promising startups and investment opportunities to grow your portfolio.',
    features: [
      'Deal flow access',
      'Company analytics',
      'Due diligence tools',
      'Investment portfolio tracking',
      'Networking opportunities',
      'Market intelligence reports',
    ],
  },
  explore: {
    title: 'Explore Dashboard',
    description: 'Discover new categories, trends, and market insights to stay ahead.',
    features: [
      'Trending products',
      'Market analysis',
      'Category insights',
      'Popular searches',
      'New arrivals',
      'Expert recommendations',
    ],
  },
}

const defaultInfo: CategoryInfo = {
  title: 'Category',
  description: 'Select a category to get started.',
  features: [],
}

export const CategoryPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { selectedCategory } = useAppStore()

  const category = (id as Category) || selectedCategory
  const info = category && category in categoryInfo ? categoryInfo[category as Exclude<Category, null>] : defaultInfo

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-8 px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Go back to home"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white drop-shadow-lg">
            {info.title}
          </h1>
          <p className="text-lg text-white/80 drop-shadow">
            {info.description}
          </p>
        </header>

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {info.features.map((feature: string) => (
            <Card key={feature} className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-2 rounded-lg bg-blue-500/20 mt-1">
                  <div className="w-5 h-5 rounded-full bg-blue-500" />
                </div>
                <div>
                  <p className="font-semibold text-white">{feature}</p>
                </div>
              </div>
            </Card>
          ))}
        </section>

        {/* Call to Action */}
        <section className="glass rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
            Ready to get started?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already experiencing the benefits of our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary">
              Get Started Now
            </Button>
            <Button size="lg" variant="secondary">
              Learn More
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
