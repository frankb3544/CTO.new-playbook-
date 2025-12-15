import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
// We mock ThemeProvider because it accesses window/document which might need more setup or simple check
// But here we just render RootLayout wrapped in Router

describe('App', () => {
  it('renders navigation', () => {
    render(
      <MemoryRouter>
        <RootLayout />
      </MemoryRouter>
    )
    expect(screen.getByText('GenAI App')).toBeInTheDocument()
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })
})
