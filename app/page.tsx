'use client';

import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/SectionTitle';

const services = [
  'Cinematics',
  'Motion Design',
  'Video Editing',
  'Reels & Social Edits',
  'Trailers',
  'VFX',
  'Event Visuals',
  'Branded Content'
];

const projects = [
  { name: 'AFTERLIGHT / CAMPAIGN FILM', type: 'Cinematic + VFX' },
  { name: 'KINETIC DROP / SOCIAL CUTS', type: 'Motion + Reels' },
  { name: 'PULSE LIVE / STAGE VISUALS', type: 'Event Visuals' }
];

const clients = ['AETHER', 'NOVA SPORTS', 'FORME', 'ARC AUDIO', 'WESTLANE', 'FOUNDRY'];

export default function Page() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(158,164,255,0.16),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(120,130,255,0.1),transparent_30%)]" />

      <section className="relative flex min-h-screen items-end px-6 pb-20 pt-28 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="mx-auto w-full max-w-7xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-xs tracking-[0.3em] text-muted uppercase"
          >
            Creative Production Collective
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="max-w-6xl text-5xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[8.3rem]"
          >
            WE CREATE
            <motion.span
              className="block text-accent drop-shadow-[0_0_24px_rgba(158,164,255,0.35)]"
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.3, 1, 0.5, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              VISUAL IMPACT
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-8 max-w-2xl text-base text-muted sm:text-xl"
          >
            From fast-turn social edits to full-scale cinematic productions, we craft premium visuals with strong taste,
            modern execution, and flexible collaboration for teams of any size.
          </motion.p>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:px-16">
        <SectionTitle eyebrow="Studio" title="A nimble team with big-screen standards." />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="text-lg leading-relaxed text-muted"
        >
          We partner with global brands and growing businesses alike—bringing cinematic thinking to every format, every
          deadline, and every budget range.
        </motion.p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <SectionTitle eyebrow="Capabilities" title="Cinematics. Edits. Motion." subtitle="High-end visual production, built for speed and impact." />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-2xl border border-white/10 bg-surface p-5 text-sm tracking-wide text-ink/95 shadow-glow"
            >
              {service}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <SectionTitle eyebrow="Featured" title="Selected project frames" subtitle="Placeholder showcase designed for cinematic stills, trailers, and social cutdowns." />
        <div className="mt-12 space-y-6">
          {projects.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-8"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497032205916-ac775f0649ae?q=80&w=1800&auto=format&fit=crop')] bg-cover bg-center opacity-15 transition-opacity duration-500 group-hover:opacity-25" />
              <div className="relative z-10 flex items-center justify-between gap-6">
                <h3 className="text-xl tracking-tight sm:text-2xl">{project.name}</h3>
                <p className="text-sm text-muted">{project.type}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <SectionTitle eyebrow="Trusted by" title="From large brands to rising creators." />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <div key={client} className="rounded-xl border border-white/10 bg-surface px-4 py-5 text-center text-sm tracking-[0.18em] text-muted">
              {client}
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-28 pt-10 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-7xl rounded-3xl border border-white/15 bg-surface p-10 text-center sm:p-16"
        >
          <p className="text-xs tracking-[0.3em] text-muted uppercase">Let&apos;s build something unforgettable</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">Premium visuals. Flexible production. Serious creative energy.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted">Tell us what you&apos;re making. We&apos;ll shape the visual language and execute it end-to-end.</p>
          <button className="mt-10 rounded-full border border-accent/60 px-8 py-3 text-sm tracking-[0.16em] text-accent transition hover:bg-accent/10">
            START A PROJECT
          </button>
        </motion.div>
      </section>
    </main>
  );
}
