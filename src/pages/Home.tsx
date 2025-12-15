import { useAppStore } from '@/store/useAppStore'
import { Card } from '@/components/atoms/Card'
import { Button } from '@/components/atoms/Button'
import { StatusChip } from '@/components/atoms/StatusChip'
import { generateContent } from '@/services/genai'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'

export const HomePage = () => {
  const { content, setContent, userSelection, setUserSelection } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await generateContent('Explain glassmorphism in one sentence.')
      setContent(res.text)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to generate content')
      } else {
        setError('An unknown error occurred')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
        <p className="opacity-70">Here's what's happening today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card gradientBorder className="space-y-4">
          <h2 className="text-xl font-semibold">Persistent State Demo</h2>
          <div className="flex flex-wrap gap-2">
            {['Option A', 'Option B', 'Option C'].map((opt) => (
              <Button 
                key={opt} 
                variant={userSelection === opt ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setUserSelection(opt)}
              >
                {opt}
              </Button>
            ))}
          </div>
          <p className="text-sm opacity-60">
            Selected: <span className="font-mono">{userSelection || 'None'}</span>
          </p>
          <StatusChip status="info" label="Persists across reload" />
        </Card>

        <Card className="space-y-4">
          <h2 className="text-xl font-semibold">GenAI Service</h2>
          <div className="min-h-[100px] p-4 rounded bg-black/10 dark:bg-white/5 text-sm">
            {loading ? (
              <div className="flex items-center gap-2 animate-pulse">
                <Loader2 className="animate-spin" size={16} />
                Generating...
              </div>
            ) : content ? (
              content
            ) : (
              <span className="opacity-50 italic">No content generated yet.</span>
            )}
          </div>
          <div className="flex justify-between items-center">
             <Button onClick={handleGenerate} disabled={loading} size="sm">
               {loading ? 'Generating...' : 'Test Generation'}
             </Button>
             {error && <StatusChip status="error" label="Failed" />}
          </div>
        </Card>
      </div>

      <section>
         <h3 className="text-2xl font-bold mb-4">UI Atoms Showcase</h3>
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="flex flex-col items-center justify-center gap-2">
               <StatusChip status="success" label="Success" />
               <StatusChip status="warning" label="Warning" />
               <StatusChip status="error" label="Error" />
            </Card>
            <Card className="flex flex-col items-center justify-center gap-2">
               <Button variant="primary">Primary</Button>
               <Button variant="secondary">Secondary</Button>
               <Button variant="ghost">Ghost</Button>
            </Card>
            <Card className="flex items-center justify-center" gradientBorder>
               Gradient Border
            </Card>
            <Card className="flex items-center justify-center animate-[glow_3s_ease-in-out_infinite_alternate] border-blue-500/30">
               Glow Effect
            </Card>
         </div>
      </section>
    </div>
  )
}
