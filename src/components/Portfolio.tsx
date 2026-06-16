import { useState } from 'react'
import { portfolio } from '../data/portfolio'

function ProfilePhoto({ className = '' }: { className?: string }) {
  const [hasError, setHasError] = useState(false)
  const src = hasError ? '/photo-placeholder.svg' : portfolio.photoUrl

  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-flutter/60 to-accent-dim/60 blur-sm" />
      <img
        src={src}
        alt={portfolio.name}
        onError={() => setHasError(true)}
        className="relative aspect-square w-full rounded-3xl border border-border/80 bg-surface-card object-cover object-top shadow-2xl"
      />
    </div>
  )
}

const navItems = [
  { href: '#about', label: 'Tentang' },
  { href: '#experience', label: 'Pengalaman' },
  { href: '#projects', label: 'Proyek' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#education', label: 'Pendidikan' },
  { href: '#contact', label: 'Kontak' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-surface/80 backdrop-blur-xl">
      <nav className="section-container flex h-16 items-center justify-between">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-flutter"
        >
          NH
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-card hover:text-text"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full bg-flutter px-4 py-2 text-sm font-medium text-surface transition hover:bg-sky-300"
        >
          Hubungi
        </a>
      </nav>
    </header>
  )
}

export function Hero() {
  return (
    <section className="section-container py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="order-2 flex flex-col items-start gap-6 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-card/50 px-4 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Tersedia — notice period: {portfolio.noticePeriod}
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Halo, saya{' '}
            <span className="gradient-text">{portfolio.name}</span>
          </h1>

          <p className="max-w-2xl text-xl text-muted sm:text-2xl">{portfolio.title}</p>

          <p className="max-w-xl text-base leading-relaxed text-muted">
            {portfolio.location}
            {portfolio.isWillingRelocate && ' · Bersedia relokasi'}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-flutter px-6 py-3 text-sm font-semibold text-surface transition hover:bg-sky-300"
            >
              Lihat Proyek
            </a>
            <a
              href={portfolio.socials[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition hover:border-flutter/50 hover:text-flutter"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-xs lg:order-2 lg:mx-0 lg:max-w-sm">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section-container py-16">
      <SectionTitle title="Tentang Saya" subtitle="Ringkasan profesional" />
      <div className="card">
        {portfolio.about.split('\n\n').map((paragraph, i) => (
          <p key={i} className={`leading-relaxed text-muted ${i > 0 ? 'mt-4' : ''}`}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="section-container py-16">
      <SectionTitle title="Pengalaman Kerja" subtitle="Perjalanan karier" />
      <div className="space-y-5">
        {portfolio.experience.map((exp, i) => (
          <article
            key={i}
            className="card grid gap-4 border-l-4 border-l-flutter/50 sm:grid-cols-[140px_1fr] sm:gap-8"
          >
            <div className="shrink-0 sm:border-r sm:border-border sm:pr-6">
              <p className="text-sm font-medium text-text">
                {exp.startDate} — {exp.isCurrent ? 'Sekarang' : exp.endDate}
              </p>
              <p className="mt-1 text-sm text-muted">{exp.location}</p>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-text">{exp.position}</h3>
                {exp.isCurrent && (
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                    Saat ini
                  </span>
                )}
              </div>
              <p className="mt-1 font-medium text-flutter">{exp.company}</p>
              <p className="mt-4 leading-relaxed text-muted">{exp.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section-container py-16">
      <SectionTitle title="Proyek Unggulan" subtitle="Aplikasi yang sudah dirilis" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {portfolio.projects.map((project, i) => (
          <article key={i} className="card flex flex-col">
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-flutter/10 px-2 py-1 font-mono text-xs text-flutter"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-lg font-semibold text-text">{project.name}</h3>
            <p className="mt-1 text-sm text-flutter">{project.role}</p>
            <p className="mt-1 text-xs text-muted">
              {project.startDate} — {project.endDate}
            </p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-flutter transition hover:text-sky-300"
            >
              Lihat proyek
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

const levelColors = {
  EXPERT: 'bg-flutter/20 text-flutter border-flutter/30',
  ADVANCED: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  INTERMEDIATE: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
}

const levelLabels = {
  EXPERT: 'Expert',
  ADVANCED: 'Advanced',
  INTERMEDIATE: 'Intermediate',
}

export function Skills() {
  return (
    <section id="skills" className="section-container py-16">
      <SectionTitle title="Keahlian" subtitle="Teknologi & soft skills" />
      <div className="flex flex-wrap gap-3">
        {portfolio.skills.map((skill) => (
          <div
            key={skill.name}
            className={`rounded-xl border px-4 py-3 ${levelColors[skill.level]}`}
          >
            <span className="font-medium">{skill.name}</span>
            <span className="ml-2 text-xs opacity-70">· {levelLabels[skill.level]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section-container py-16">
      <SectionTitle title="Pendidikan & Sertifikasi" subtitle="Latar belakang akademik" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Pendidikan
          </h3>
          {portfolio.education.map((edu, i) => (
            <article key={i} className="card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-text">
                    {edu.degree} — {edu.field}
                  </h4>
                  <p className="text-flutter">{edu.institution}</p>
                </div>
                <div className="text-right text-sm text-muted">
                  <p>
                    {edu.startYear} — {edu.endYear}
                  </p>
                  <p>IPK {edu.gpa}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{edu.description}</p>
            </article>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Sertifikasi
          </h3>
          {portfolio.certifications.map((cert, i) => (
            <article key={i} className="card">
              <h4 className="font-semibold text-text">{cert.name}</h4>
              <p className="mt-1 text-sm text-muted">{cert.institution}</p>
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm text-flutter hover:text-sky-300"
              >
                Lihat sertifikat →
              </a>
            </article>
          ))}

          <h3 className="pt-4 text-sm font-semibold uppercase tracking-wider text-muted">
            Organisasi
          </h3>
          <article className="card">
            <h4 className="font-semibold text-text">{portfolio.organization.name}</h4>
            <p className="mt-1 text-sm text-flutter">
              {portfolio.organization.role} · {portfolio.organization.year}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {portfolio.organization.description}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section-container py-16">
      <SectionTitle title="Kontak" subtitle="Mari terhubung" />
      <div className="card text-center">
        <p className="mx-auto max-w-lg text-muted">
          Tertarik berkolaborasi atau ingin mendiskusikan peluang? Hubungi saya melalui
          platform berikut.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {portfolio.socials.map((social) => (
            <a
              key={social.type}
              href={social.url}
              target={social.type === 'email' ? undefined : '_blank'}
              rel={social.type === 'email' ? undefined : 'noopener noreferrer'}
              className="flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-text transition hover:border-flutter/50 hover:text-flutter"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {portfolio.name}</p>
        <p className="font-mono text-xs">Built with React + Vite</p>
      </div>
    </footer>
  )
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-medium uppercase tracking-wider text-flutter">{subtitle}</p>
      <h2 className="mt-1 text-3xl font-bold text-text">{title}</h2>
    </div>
  )
}
