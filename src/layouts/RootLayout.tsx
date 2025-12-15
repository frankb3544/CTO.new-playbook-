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
      <div className="min-h-screen flex flex-col md:flex-row text-foreground bg-background transition-colors duration-300">
        <nav className="w-full md:w-64 glass p-4 flex flex-col gap-4 border-r border-white/10">
          <div className="text-xl font-bold p-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            GenAI App
          </div>
          
          <div className="flex-1 flex flex-col gap-2">
            <Link 
              to="/" 
              className={clsx(
                "flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/10",
                location.pathname === '/' && "bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              )}
            >
              <Home size={20} />
              <span>Home</span>
            </Link>
            <Link 
              to="/settings"
              className={clsx(
                "flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-white/10",
                location.pathname === '/settings' && "bg-white/10 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              )}
            >
              <Settings size={20} />
              <span>Settings</span>
            </Link>
          </div>

          <div className="mt-auto p-4 glass rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
              <span className="text-sm font-medium capitalize">{theme} Mode</span>
            </div>
            <Toggle 
              checked={theme === 'dark'}
              onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="scale-75"
            />
          </div>
        </nav>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </ThemeProvider>
  )
}
