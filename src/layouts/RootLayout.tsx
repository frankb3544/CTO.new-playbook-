import { Outlet, Link, useLocation } from 'react-router-dom'
import { ThemeProvider } from '@/components/ThemeProvider'
import { useAppStore } from '@/store/useAppStore'
import { Toggle } from '@/components/atoms/Toggle'
import { Moon, Sun, Home, Settings } from 'lucide-react'
import { clsx } from 'clsx'

export const RootLayout = () => {
  const { theme, setTheme } = useAppStore()
  const location = useLocation()

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col text-foreground bg-background transition-colors duration-300">
        {/* Header with Theme Toggle */}
        <header className="sticky top-0 z-50 glass p-4 md:p-6 border-b border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="text-xl font-bold p-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              GenAI App
            </Link>
            
            {/* Theme Toggle in Header */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
                {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                <span className="text-sm font-medium capitalize hidden sm:inline">{theme}</span>
              </div>
              <Toggle 
                checked={theme === 'dark'}
                onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="scale-75"
                aria-label="Toggle dark/light mode"
              />
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col md:flex-row">
          {/* Sidebar Navigation */}
          <nav className="w-full md:w-64 glass md:border-r border-white/10 p-4 md:p-4 flex flex-row md:flex-col gap-2 md:gap-4 overflow-x-auto md:overflow-x-visible">
            <Link 
              to="/" 
              className={clsx(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all whitespace-nowrap",
                "hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                location.pathname === '/' && "bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              )}
            >
              <Home size={20} />
              <span className="hidden md:inline">Home</span>
            </Link>
            <Link 
              to="/settings"
              className={clsx(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all whitespace-nowrap",
                "hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                location.pathname === '/settings' && "bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              )}
            >
              <Settings size={20} />
              <span className="hidden md:inline">Settings</span>
            </Link>
          </nav>

          {/* Main Content */}
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
