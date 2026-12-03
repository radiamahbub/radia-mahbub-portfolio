
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

import { SITE, NAV_ITEMS } from '@/config/site'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { cn } from '@/lib/cn'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  // Close the mobile menu after navigation.
  useEffect(() => {
    closeMenu()
  }, [location.pathname])

  // Close the menu when Escape is pressed and prevent background scrolling.
  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  // Close the mobile menu when moving to desktop navigation.
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')

    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu()
      }
    }

    desktopQuery.addEventListener('change', handleResize)

    return () => {
      desktopQuery.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <header className="glass-navbar fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/35 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-20 items-center justify-between gap-6"
        >
          {/* Brand Logo */}
            <Link
            to="/"
            onClick={closeMenu}
            aria-label={`${SITE.name} — Home`}
            className="flex shrink-0 items-center"
            >
            <img
                src="/brand-mark-dark.png"
                alt=""
                aria-hidden="true"
                className="brand-mark-dark h-11 w-11 object-contain"
            />

            <img
                src="/brand-mark-light.png"
                alt=""
                aria-hidden="true"
                className="brand-mark-light h-11 w-11 object-contain"
            />
            </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-medium transition-all duration-300',
                    'after:absolute after:inset-x-0 after:-bottom-1',
                    'after:h-px after:origin-left after:bg-brass',
                    'after:transition-transform after:duration-300',
                    isActive
                      ? 'text-brass opacity-100 after:scale-x-100'
                      : 'text-foreground/40 opacity-70 after:scale-x-0 hover:text-foreground/90 hover:opacity-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />

            <Link to="/resume" className="hidden lg:block">
              <Button variant="outline" className="px-4 py-2">
                Resume
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-brass/50 hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass lg:hidden"
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
          className="border-t border-border py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-4 py-3 text-sm transition-colors',
                    'hover:bg-surface hover:text-brass',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass',
                    isActive
                      ? 'bg-surface text-brass'
                      : 'text-muted',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/resume"
              onClick={closeMenu}
              className="mt-2 rounded-lg px-4 py-3 text-sm font-medium text-brass transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              View Resume
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="inline"
              />
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  )
}
