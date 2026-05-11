import { motion } from 'framer-motion';

export function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="space-y-4"
    >
      <p className="text-xs tracking-[0.25em] text-muted uppercase">{eyebrow}</p>
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p> : null}
    </motion.div>
  );
}
