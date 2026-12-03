
import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, ExternalLink } from 'lucide-react'

import { SITE, NAV_ITEMS } from '@/config/site'
import Container from '@/components/ui/Container'
import { useProfile } from '@/hooks/useProfile'

export default function Footer() {
  const { data: profile } = useProfile()

  const socialLinks = (profile?.social_links ?? []).filter((social) => {
    try {
      const url = new URL(social.url)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  })

  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="grid gap-12 py-14 md:grid-cols-2 md:items-start lg:gap-20">
          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label={`${SITE.name} — Home`}
              className="text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-brass"
            >
              {SITE.name}
              <span aria-hidden="true" className="text-brass">
                .
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              Building thoughtful digital experiences through
              technology, creativity, and continuous learning.
            </p>

            <Link
              to="/blog"
              className="mt-5 inline-flex items-center gap-2 text-sm text-brass transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              Explore Code Radia
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            {/* Social links */}
            {socialLinks.length > 0 && (
              <div className="mt-8">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  Connect
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const label = social.label || social.platform

                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        title={label}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition-all hover:border-brass/50 hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                      >
                        {label}
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="md:justify-self-end">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Explore
            </p>

            <nav aria-label="Footer navigation">
              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="w-fit text-sm text-muted transition-colors hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            Crafted with
            <Heart
              size={13}
              className="fill-ember text-ember"
              aria-hidden="true"
            />
            and curiosity.
          </p>
        </div>
      </Container>
    </footer>
  )
}
