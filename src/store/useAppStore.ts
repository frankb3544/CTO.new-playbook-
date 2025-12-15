import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Theme = 'light' | 'dark'

interface AppState {
  theme: Theme
  setTheme: (theme: Theme) => void
  userSelection: string | null
  setUserSelection: (selection: string) => void
  content: string
  setContent: (content: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark', // Default to dark as it fits glassmorphism well
      setTheme: (theme) => set({ theme }),
      userSelection: null,
      setUserSelection: (selection) => set({ userSelection: selection }),
      content: '',
      setContent: (content) => set({ content }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
)
