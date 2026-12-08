
import { useState, type ChangeEvent, type FormEvent } from 'react'
import axios from 'axios'
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import SectionReveal from '@/components/ui/SectionReveal'
import { useContact } from '@/hooks/useContact'
import { SITE } from '@/config/site'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

function getContactError(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return 'Something went wrong. Please try again.'
  }

  if (!error.response) {
    return 'Unable to connect to the server. Please check your internet connection and try again.'
  }

  const status = error.response.status
  const data = error.response.data

  if (status === 429) {
    return 'You have sent too many messages. Please try again later.'
  }

  if (status >= 500) {
    return 'The server encountered a problem. Please try again later.'
  }

  if (typeof data?.detail === 'string') {
    return data.detail
  }

  if (typeof data === 'object' && data !== null) {
    const messages = Object.values(data)
      .flatMap((value) =>
        Array.isArray(value)
          ? value.filter((item): item is string => typeof item === 'string')
          : typeof value === 'string'
            ? [value]
            : [],
      )

    if (messages.length > 0) {
      return messages.join(' ')
    }
  }

  return 'Your message could not be sent. Please check your details and try again.'
}

export default function ContactPage() {
  const mutation = useContact()

  const [form, setForm] = useState(initialForm)
  const [validationError, setValidationError] = useState('')

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))

    if (validationError) {
      setValidationError('')
    }

    if (mutation.isSuccess || mutation.isError) {
      mutation.reset()
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidationError('')

    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim()
    const message = form.message.trim()

    if (!name) {
      setValidationError('Please enter your name.')
      return
    }

    if (!email) {
      setValidationError('Please enter your email address.')
      return
    }

    if (message.length < 10) {
      setValidationError(
        'Your message must contain at least 10 characters.',
      )
      return
    }

    if (message.length > 4000) {
      setValidationError(
        'Your message cannot exceed 4000 characters.',
      )
      return
    }

    try {
      await mutation.mutateAsync({
        name,
        email,
        subject,
        message,
        website: form.website,
      })

      setForm(initialForm)
    } catch {
      // The mutation error is displayed below the form.
    }
  }

  const serverError = mutation.isError
    ? getContactError(mutation.error)
    : ''

  return (
    <>
      <title>Contact | Radia Mahbub</title>

      <meta
        name="description"
        content="Get in touch with Radia Mahbub for software development opportunities, collaborations, projects, and thoughtful conversations about technology."
      />

      {/* Contact hero */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brass/10 blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-ember/5 blur-[110px]"
        />

        <SectionReveal>
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14! sm:px-10 sm:pb-24 sm:pt-20! lg:px-12 lg:pb-28">
            <div className="mb-5! inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-2 text-xs font-medium tracking-wide text-muted">
              <span className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_var(--color-brass)]" />
              OPEN TO CONVERSATIONS & OPPORTUNITIES
            </div>

            <div className="grid items-start gap-0! lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div className="mt-5">
                <p className="mb-5 text-xs font-semibold tracking-[0.28em] text-brass">
                  GET IN TOUCH
                </p>

                <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                  Let's start a
                  <br />
                  <span className="brass-shimmer brass-shimmer-text">
                    conversation.
                  </span>
                </h1>

                <p className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
                  Good ideas often begin with a conversation. Whether
                  you have a project in mind, an opportunity to discuss,
                  or simply want to connect, I'd be glad to hear from you.
                </p>
              </div>

              <div className="relative lg:pb-3">
                <div className="card-accent-line rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm sm:p-8">
                  <div className="mb-6 flex items-center justify-between border-b border-border pb-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-brass/10 p-2.5 text-brass">
                        <Code2 size={20} />
                      </div>

                      <span className="text-xs font-semibold tracking-[0.16em] text-muted">
                        A NOTE FROM ME
                      </span>
                    </div>

                    <Sparkles size={18} className="text-ember" />
                  </div>

                  <p className="font-serif text-3xl leading-snug text-foreground sm:text-4xl">
                    Thoughtful ideas.
                    <br />
                    <span className="text-brass">
                      Meaningful connections.
                    </span>
                  </p>

                  <p className="mt-5 text-sm leading-8 text-muted">
                    I'm interested in software development, engineering,
                    collaboration, and opportunities to learn, contribute,
                    and build useful things.
                  </p>

                  <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                    <span className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_var(--color-brass)]" />

                    <span className="text-xs tracking-wide text-muted">
                      BASED IN {SITE.location.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Contact information and form */}
      <section className="relative overflow-hidden border-b border-border">
        <SectionReveal>
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
              {/* Contact details */}
              <div>
                <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                  LET'S CONNECT
                </p>

                <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  Start with
                  <br />
                  <span className="text-brass">a hello.</span>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-8 text-muted">
                  Feel free to reach out about development projects,
                  professional opportunities, technical discussions,
                  or anything worth exploring together.
                </p>

                <div className="mt-12 space-y-7">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group flex items-start gap-4"
                  >
                    <div className="rounded-xl border border-border bg-surface p-3.5 text-brass transition-all duration-300 group-hover:border-brass/50 group-hover:bg-brass/10">
                      <Mail size={20} />
                    </div>

                    <div className="min-w-0 pt-1">
                      <p className="text-xs font-semibold tracking-[0.16em] text-muted">
                        EMAIL ADDRESS
                      </p>

                      <p className="mt-2 break-all text-sm text-foreground transition-colors group-hover:text-brass">
                        {SITE.email}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="ml-auto mt-2 shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brass"
                    />
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="rounded-xl border border-border bg-surface p-3.5 text-brass">
                      <MapPin size={20} />
                    </div>

                    <div className="pt-1">
                      <p className="text-xs font-semibold tracking-[0.16em] text-muted">
                        LOCATION
                      </p>

                      <p className="mt-2 text-sm text-foreground">
                        {SITE.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 border-t border-border pt-7">
                  <p className="text-xs font-semibold tracking-[0.18em] text-muted">
                    WHAT I'M INTERESTED IN
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      'Web Development',
                      'Software Engineering',
                      'Collaboration',
                      'Learning Opportunities',
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border bg-surface/50 px-3 py-2 text-xs text-muted transition-colors hover:border-brass/40 hover:text-brass"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact form */}
              <div className="relative">
                <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brass/5 blur-[80px]" />

                <div className="card-accent-line relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 shadow-2xl shadow-black/5 backdrop-blur-sm sm:p-9 lg:p-10">
                  <div className="mb-8 flex items-start justify-between gap-4 border-b border-border pb-7">
                    <div>
                      <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-brass">
                        SEND A MESSAGE
                      </p>

                      <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
                        Write to me.
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-muted">
                        Fill in the details below and I'll receive your
                        message.
                      </p>
                    </div>

                    <div className="hidden rounded-xl border border-brass/20 bg-brass/10 p-3 text-brass sm:block">
                      <Mail size={22} />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2.5 block text-sm font-medium text-foreground"
                        >
                          Your name
                          <span className="ml-1 text-ember">*</span>
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          maxLength={150}
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          disabled={mutation.isPending}
                          className="w-full rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted/60 hover:border-brass/30 focus:border-brass focus:ring-2 focus:ring-brass/10 disabled:cursor-not-allowed disabled:opacity-60"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2.5 block text-sm font-medium text-foreground"
                        >
                          Email address
                          <span className="ml-1 text-ember">*</span>
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={254}
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          disabled={mutation.isPending}
                          className="w-full rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted/60 hover:border-brass/30 focus:border-brass focus:ring-2 focus:ring-brass/10 disabled:cursor-not-allowed disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2.5 block text-sm font-medium text-foreground"
                      >
                        Subject
                        <span className="ml-2 text-xs font-normal text-muted">
                          (Optional)
                        </span>
                      </label>

                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        maxLength={200}
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="What would you like to discuss?"
                        disabled={mutation.isPending}
                        className="w-full rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted/60 hover:border-brass/30 focus:border-brass focus:ring-2 focus:ring-brass/10 disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2.5 block text-sm font-medium text-foreground"
                      >
                        Your message
                        <span className="ml-1 text-ember">*</span>
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        required
                        minLength={10}
                        maxLength={4000}
                        rows={7}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me a little about what you have in mind..."
                        disabled={mutation.isPending}
                        className="w-full resize-y rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm leading-7 text-foreground outline-none transition-all placeholder:text-muted/60 hover:border-brass/30 focus:border-brass focus:ring-2 focus:ring-brass/10 disabled:cursor-not-allowed disabled:opacity-60"
                      />

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="text-xs text-muted">
                          At least 10 characters.
                        </p>

                        <p
                          className={`text-xs tabular-nums ${
                            form.message.length >= 4000
                              ? 'text-ember'
                              : 'text-muted'
                          }`}
                        >
                          {form.message.length.toLocaleString()} / 4,000
                        </p>
                      </div>
                    </div>

                    {/* Honeypot field */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-px w-px overflow-hidden"
                    >
                      <label htmlFor="website">Website</label>

                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={handleChange}
                      />
                    </div>

                    {(validationError || mutation.isError) && (
                      <div
                        role="alert"
                        aria-live="assertive"
                        className="rounded-xl border border-ember/30 bg-ember/5 px-4 py-3.5 text-sm leading-6 text-ember"
                      >
                        {validationError || serverError}
                      </div>
                    )}

                    {mutation.isSuccess && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="flex items-start gap-3 rounded-xl border border-brass/30 bg-brass/10 px-4 py-4 text-sm leading-6 text-foreground"
                      >
                        <CheckCircle2
                          size={20}
                          className="mt-0.5 shrink-0 text-brass"
                        />

                        <div>
                          <p className="font-medium text-brass">
                            Message sent successfully.
                          </p>

                          <p className="mt-1 text-muted">
                            {mutation.data?.detail ||
                              'Thank you for reaching out. Your message has been received.'}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-xs text-xs leading-6 text-muted">
                        Your information will only be used to respond
                        to your message.
                      </p>

                      <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="brass-shimmer brass-button group inline-flex shrink-0 items-center justify-center gap-3 px-7 py-3.5 text-sm font-semibold text-[#151311] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_-12px_var(--color-brass)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                      >
                        {mutation.isPending
                          ? 'Sending message...'
                          : 'Send message'}

                        <Send
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Closing statement */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brass/5 blur-[100px]"
        />

        <SectionReveal>
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
            <div className="flex flex-col gap-8 border-l-2 border-brass/50 pl-6 sm:pl-9 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-brass">
                  UNTIL THEN
                </p>

                <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                  Every meaningful connection starts somewhere.
                  <span className="text-brass">
                    {' '}Perhaps this is the beginning.
                  </span>
                </h2>
              </div>

              <Link
                to="/projects"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
              >
                Explore my work
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
