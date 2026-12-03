
import { useEffect, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Mail,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { useProfile } from '@/hooks/useProfile'
import SectionReveal from '@/components/ui/SectionReveal'

const technologies = [
  'Python',
  'Django',
  'React',
  'TypeScript',
  'PostgreSQL',
]

const toolkitGroups = [
  {
    number: '01',
    category: 'BACKEND DEVELOPMENT',
    technologies: ['Python', 'Django', 'PHP', 'Laravel', 'REST APIs'],
  },
  {
    number: '02',
    category: 'FRONTEND DEVELOPMENT',
    technologies: ['JavaScript', 'React', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    number: '03',
    category: 'DATABASES',
    technologies: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    number: '04',
    category: 'DATA ANALYSIS',
    technologies: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    number: '05',
    category: 'TOOLS & WORKFLOW',
    technologies: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    number: '06',
    category: 'ENGINEERING INTERESTS',
    technologies: [
      'Software Architecture',
      'API Design',
      'Deployment',
      'Problem Solving',
    ],
  },
]

const approaches = [
  {
    number: '01',
    title: 'Think deeply',
    description:
      'Understand the problem, explore possibilities, and approach challenges with curiosity.',
  },
  {
    number: '02',
    title: 'Build thoughtfully',
    description:
      'Care about structure, usability, maintainability, and the details that make software better.',
  },
  {
    number: '03',
    title: 'Keep growing',
    description:
      'Stay curious, practice consistently, and turn new knowledge into practical experience.',
  },
]

export default function HomePage() {
  const { data: profile, isLoading, isError } = useProfile()

  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 })
  const [canUseSpotlight, setCanUseSpotlight] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )

    const updateCapability = () => {
      setCanUseSpotlight(mediaQuery.matches)
    }

    updateCapability()
    mediaQuery.addEventListener('change', updateCapability)

    return () => {
      mediaQuery.removeEventListener('change', updateCapability)
    }
  }, [])

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!canUseSpotlight) return

    const rect = event.currentTarget.getBoundingClientRect()

    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    setSpotlight({ x, y })
  }

  const displayName = profile?.full_name?.trim() || 'Radia Mahbub'
  const nameParts = displayName.split(/\s+/)
  const firstName = nameParts[0]
  const lastName = nameParts.slice(1).join(' ')

  const headline = profile?.headline || 'Full-stack Developer'
  const tagline =
    profile?.tagline || 'with a curiosity for how things work.'

  const introduction =
    profile?.short_intro ||
    'I enjoy turning ideas into thoughtful digital experiences. My journey revolves around software engineering, continuous learning, and exploring the creative possibilities of technology.'

  const pageTitle = `${displayName} | ${headline}`

  const pageDescription =
    profile?.short_intro ||
    'Explore the portfolio of Radia Mahbub — a full-stack developer working with Python, Django, React, TypeScript, and PostgreSQL.'

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      <div>
        {isLoading && (
          <div
            role="status"
            className="mx-auto max-w-7xl px-6 py-4 text-sm text-muted sm:px-10 lg:px-12"
          >
            Loading portfolio information...
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="mx-auto max-w-7xl px-6 py-4 text-sm text-ember sm:px-10 lg:px-12"
          >
            Unable to load profile information. Showing available portfolio
            content instead.
          </div>
        )}

        {/* Hero section */}
        <section
          className="hero-section relative isolate overflow-hidden"
          onMouseMove={handleHeroMouseMove}
        >
          <div aria-hidden="true" className="hero-orb hero-orb--one" />
          <div aria-hidden="true" className="hero-orb hero-orb--two" />

          <div
            aria-hidden="true"
            className="hero-spotlight"
            style={
              {
                '--spotlight-x': `${spotlight.x}%`,
                '--spotlight-y': `${spotlight.y}%`,
                opacity: canUseSpotlight ? 1 : 0,
              } as CSSProperties
            }
          />

          <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-6 py-20 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12 lg:py-24">
            <div className="max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-2 text-xs font-medium tracking-wide text-muted">
                <span className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_var(--color-brass)]" />
                SOFTWARE ENGINEERING · CREATIVE THINKING
              </div>

              <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-brass">
                Hello, I'm
              </p>

              <h1 className="font-serif text-6xl font-medium leading-[0.98] tracking-tight text-foreground sm:text-7xl md:text-8xl">
                {firstName}
                {lastName && (
                  <>
                    <br />
                    <span className="text-brass brass-gradient">
                      {lastName}.
                    </span>
                  </>
                )}
              </h1>

              <h2 className="mt-8 max-w-xl text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                {headline}
                <span className="text-muted"> {tagline}</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
                {introduction}
              </p>

              {/* Square shimmer buttons */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="brass-shimmer brass-button group inline-flex items-center gap-3 px-7 py-3.5 text-sm font-semibold text-[#151311] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_-12px_var(--color-brass)]"
                >
                  Explore my work
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-brass hover:text-brass"
                >
                  Get in touch
                  <ArrowDownRight size={17} />
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-5 text-muted">
                <Link
                  to="/contact"
                  aria-label={`Contact ${displayName}`}
                  className="transition-colors hover:text-brass"
                >
                  <Mail size={19} />
                </Link>

                <span className="h-5 w-px bg-border" />

                <span className="text-xs tracking-wide">
                  {profile
                    ? profile.is_available
                      ? 'OPEN TO NEW OPPORTUNITIES'
                      : 'FOCUSED ON LEARNING & BUILDING'
                    : 'OPEN TO LEARNING & NEW OPPORTUNITIES'}
                </span>
              </div>
            </div>

            {/* Developer profile panel */}
            <div className="hero-profile-float relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rotate-3 rounded-[2rem] border border-brass/10" />

              <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/90 p-7 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-9">
                <div className="flex items-center justify-between border-b border-border pb-5">
                  <div className="flex items-center gap-2">
                    <Code2 size={18} className="text-brass" />
                    <span className="text-xs font-semibold tracking-[0.18em] text-muted">
                      DEVELOPER PROFILE
                    </span>
                  </div>

                  <Sparkles size={18} className="text-ember" />
                </div>

                <div className="py-10">
                  <p className="font-mono text-xs text-muted">
                    // A little about my approach
                  </p>

                  <p className="mt-5 font-serif text-4xl leading-tight text-foreground">
                    Build with
                    <br />
                    <span className="brass-shimmer brass-shimmer-text">
                      purpose.
                    </span>
                  </p>

                  <p className="mt-5 text-sm leading-7 text-muted">
                    Learn continuously. Think critically. Create with
                    intention. I believe good software should be useful,
                    thoughtful, and carefully crafted.
                  </p>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-muted">
                    TECHNOLOGIES I'M WORKING WITH
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-border bg-background px-3 py-2 text-xs text-foreground transition-colors hover:border-brass/60 hover:text-brass"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs text-muted">
                    Based in {profile?.location || 'Bangladesh'}
                  </span>

                  <span className="brass-shimmer brass-shimmer-text font-mono text-xs">
                    01 / 05
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-xl sm:-left-10">
                <div className="rounded-xl bg-brass/10 p-2 text-brass">
                  <Code2 size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Always learning
                  </p>

                  <p className="mt-1 text-[10px] text-muted">
                    One idea at a time
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology marquee */}
        <div
          className="technology-marquee"
          role="group"
          aria-label="Technologies: Python, Django, React, TypeScript, PostgreSQL"
        >
          <div className="technology-marquee-track">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="technology-marquee-group"
                aria-hidden={group === 1}
              >
                {technologies.map((technology) => (
                  <span
                    key={`${group}-${technology}`}
                    className="technology-marquee-item"
                  >
                    {technology}
                    <span
                      className="technology-marquee-divider"
                      aria-hidden="true"
                    >
                      ●
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Introduction */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-12 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
              <p className="max-w-2xl font-serif text-2xl leading-relaxed text-foreground sm:text-3xl">
                A space for my work, ideas, learning journey, and creative
                side.
              </p>

              <Link
                to="/about"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
              >
                More about me <ArrowUpRight size={17} />
              </Link>
            </div>
          </SectionReveal>
        </section>

        {/* Engineering philosophy */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="mb-14 max-w-2xl">
                <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                  MY APPROACH
                </p>

                <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  More than writing code.
                  <br />
                  <span className="text-brass">
                    Building with intention.
                  </span>
                </h2>

                <p className="mt-6 text-base leading-8 text-muted">
                  I'm interested in understanding the problem behind every
                  project, learning the right tools, and creating solutions
                  that are useful beyond the screen.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {approaches.map((item) => (
                  <article
                    key={item.number}
                    className="card-accent-line group rounded-2xl border border-border bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50"
                  >
                    <span className="brass-shimmer brass-shimmer-text font-mono text-sm">
                      / {item.number}
                    </span>

                    <h3 className="mt-9 font-serif text-2xl text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      {item.description}
                    </p>

                    <div className="mt-8 h-px w-10 bg-brass/50 transition-all duration-300 group-hover:w-full" />
                  </article>
                ))}
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Featured projects */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                    SELECTED WORK
                  </p>

                  <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                    Projects built with
                    <br />
                    <span className="text-brass">
                      purpose & precision.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                    A look at the problems I've explored, the systems I've
                    built, and the technologies I've worked with.
                  </p>
                </div>

                <Link
                  to="/projects"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
                >
                  View all projects <ArrowUpRight size={17} />
                </Link>
              </div>

              <article className="card-accent-line group mt-14 overflow-hidden rounded-3xl border border-border bg-surface/50 transition-all duration-300 hover:border-brass/40">
                <div className="grid lg:grid-cols-[1fr_1fr]">
                  <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden bg-[#201F1B] p-8 sm:p-12">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brass/10 blur-[90px]" />

                    <div className="relative flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#A89F92]">
                        FEATURED PROJECT / 01
                      </span>

                      <Code2 size={20} className="text-[#E2C277]" />
                    </div>

                    <div className="relative my-12">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-[#E2C277]" />

                        <span className="text-xs tracking-widest text-[#A89F92]">
                          INVENTORY MANAGEMENT
                        </span>
                      </div>

                      <h3 className="font-serif text-5xl font-medium text-[#F5F0E8] sm:text-6xl">
                        Stock<span className="text-[#E2C277]">Wise.</span>
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-7 text-[#A89F92]">
                        Inventory & Point of Sale Management System
                      </p>
                    </div>

                    <div className="relative flex flex-wrap gap-2">
                      {['ADMIN', 'CASHIER', 'INVENTORY', 'SALES'].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] tracking-wider text-[#D2C7B6]"
                          >
                            {item}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-8 sm:p-12">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-brass/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-brass">
                          FULL-STACK DEVELOPMENT
                        </span>

                        <span className="text-xs text-muted">Deployed</span>
                      </div>

                      <h3 className="mt-8 font-serif text-3xl text-foreground">
                        Managing inventory, made smarter.
                      </h3>

                      <p className="mt-5 text-sm leading-8 text-muted">
                        A web-based inventory and point-of-sale system
                        designed to manage products, purchases, sales,
                        customers, suppliers, and stock movements through
                        a centralized platform.
                      </p>

                      <div className="mt-8">
                        <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-muted">
                          TECHNOLOGY STACK
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {[
                            'Django',
                            'Django REST Framework',
                            'React',
                            'TypeScript',
                            'PostgreSQL',
                            'Tailwind CSS',
                          ].map((item) => (
                            <span
                              key={item}
                              className="rounded-lg border border-border px-3 py-2 text-xs text-foreground"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-border pt-6">
                      <a
                        href="https://inventory-pos-system-ten.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brass transition-colors hover:text-ember"
                      >
                        Live project <ArrowUpRight size={17} />
                      </a>

                      <a
                        href="https://github.com/radiamahbub/inventory_pos_system"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
                      >
                        Source code <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </SectionReveal>
        </section>

        {/* Technical toolkit */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="max-w-2xl">
                <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                  MY TOOLKIT
                </p>

                <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  Technologies I use
                  <br />
                  <span className="text-brass">
                    to bring ideas to life.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-muted">
                  My toolkit continues to evolve through projects, practice,
                  and exploration. These are some of the technologies and
                  disciplines that shape my development journey.
                </p>
              </div>

              <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {toolkitGroups.map((group) => (
                  <article
                    key={group.number}
                    className="card-accent-line group rounded-2xl border border-border bg-surface/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="brass-shimmer brass-shimmer-text font-mono text-xs">
                        / {group.number}
                      </span>

                      <span className="h-px w-10 bg-border transition-all duration-300 group-hover:w-16 group-hover:bg-brass" />
                    </div>

                    <h3 className="mt-8 text-xs font-semibold tracking-[0.16em] text-foreground">
                      {group.category}
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted transition-colors hover:border-brass/50 hover:text-brass"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
                >
                  Explore my technical skills <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Experience preview */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
                <div>
                  <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                    THE JOURNEY
                  </p>

                  <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                    Learning,
                    <br />
                    building, and
                    <br />
                    <span className="text-brass">moving forward.</span>
                  </h2>

                  <p className="mt-6 max-w-md text-sm leading-8 text-muted">
                    Every project is an opportunity to turn knowledge into
                    practical experience. I am continuously developing my
                    engineering skills through hands-on work and learning.
                  </p>

                  <Link
                    to="/experience"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
                  >
                    Explore my journey <ArrowUpRight size={17} />
                  </Link>
                </div>

                <div className="relative border-l border-border pl-8">
                  <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-brass shadow-[0_0_14px_rgba(226,194,119,0.45)]" />

                  <p className="font-mono text-xs tracking-wider text-muted">
                    PROJECT EXPERIENCE
                  </p>

                  <h3 className="mt-4 font-serif text-2xl text-foreground">
                    Inventory & POS Management System
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    Developed a full-stack inventory and point-of-sale
                    system, working across backend architecture, database
                    design, REST APIs, and frontend implementation.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      'Django',
                      'DRF',
                      'React',
                      'TypeScript',
                      'PostgreSQL',
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border px-3 py-1.5 text-xs text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Personal philosophy */}
        <section className="relative overflow-hidden border-t border-border">
          <div className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brass/5 blur-[100px]" />

          <SectionReveal>
            <div className="relative mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-12">
              <div className="mx-auto max-w-4xl text-center">
                <p className="mb-8 text-xs font-semibold tracking-[0.25em] text-brass">
                  BEYOND THE CODE
                </p>

                <h2 className="font-serif text-3xl leading-[1.3] text-foreground sm:text-4xl lg:text-5xl">
                  I believe good software begins with{' '}
                  <span className="text-brass">curiosity</span>, grows through
                  thoughtful engineering, and becomes meaningful when it
                  solves
                  <span className="text-brass"> real problems.</span>
                </h2>

                <div className="mt-12 flex flex-col items-center gap-6 border-t border-border pt-8 text-center">
                  <p className="max-w-2xl text-sm leading-8 text-muted">
                    Beyond development, I enjoy exploring science,
                    technology, creative ideas, and the connections between
                    them.
                  </p>

                  <Link
                    to="/about"
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
                  >
                    A little more about me <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Contact CTA */}
        <section className="contact-section border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="relative overflow-hidden rounded-3xl border border-brass/20 bg-surface p-8 sm:p-12 lg:p-16">
                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brass/10 blur-[90px]" />

                <div className="relative max-w-3xl">
                  <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-brass">
                    HAVE A PROJECT IN MIND?
                  </p>

                  <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
                    Let's create something
                    <br />
                    <span className="text-brass">
                      meaningful together.
                    </span>
                  </h2>

                  <p className="mt-6 max-w-xl text-sm leading-8 text-muted">
                    Whether you have a project idea, an opportunity, or
                    simply want to connect, I'd be happy to hear from you.
                  </p>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <Link
                      to="/contact"
                      className="brass-shimmer brass-button inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#151311] transition-all hover:-translate-y-1"
                    >
                      Get in touch <ArrowUpRight size={17} />
                    </Link>

                    {profile?.email ? (
                      <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brass hover:text-brass"
                      >
                        <Mail size={16} /> Send an email
                      </a>
                    ) : (
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brass hover:text-brass"
                      >
                        <Mail size={16} /> Send a message
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>
      </div>
    </>
  )
}
