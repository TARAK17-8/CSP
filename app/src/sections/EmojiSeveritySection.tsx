import { useState } from 'react';
import { motion } from 'framer-motion';
import { SEVERITY_LEVELS } from '@/data/content';

export default function EmojiSeveritySection() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-[#F7FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Pain Scale
          </span>
          <h2 className="font-display font-bold text-[#1F2937] mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Finally, a health scale that<br />actually makes sense
          </h2>
          <p className="font-editorial italic text-xl text-[#6B7280]">
            &ldquo;No more confusing 1–10 numbers. Just honest expressions.&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {SEVERITY_LEVELS.map((level, index) => (
            <motion.button
              key={level.label}
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(index)}
              className={`glass-card p-6 text-center transition-all duration-300 ${
                selected === index
                  ? 'border-teal shadow-glow bg-teal/5'
                  : 'hover:shadow-elevated'
              }`}
            >
              <motion.span
                className="text-5xl lg:text-6xl block mb-4"
                whileHover={{ scale: 1.15 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                {level.emoji}
              </motion.span>
              <h3 className="font-display font-semibold text-lg text-[#1F2937] mb-1">
                {level.label}
              </h3>
              <p className="text-sm text-[#6B7280]">{level.description}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
