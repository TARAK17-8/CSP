import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LANGUAGES } from '@/data/content';

export default function MultilingualSection() {
  const [currentLang, setCurrentLang] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLang((prev) => (prev + 1) % LANGUAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="languages" className="py-24 lg:py-32 bg-[#F7FAFC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Multilingual
          </span>
          <div className="h-20 lg:h-24 flex items-center justify-center mb-6">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentLang}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.5 }}
                className="font-display font-bold text-[#1F2937] absolute"
                style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
              >
                {LANGUAGES[currentLang].text}
              </motion.h2>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Language Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {LANGUAGES.map((lang, index) => (
            <button
              key={lang.code}
              onClick={() => setCurrentLang(index)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                currentLang === index
                  ? 'bg-teal text-white shadow-glow'
                  : 'bg-white/80 text-[#6B7280] hover:bg-teal/10 hover:text-teal border border-gray-200'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </motion.div>

        {/* Waveform */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-end justify-center gap-1 h-12 mb-12"
        >
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 bg-teal/40 rounded-full"
              style={{ height: `${Math.sin(i * 0.3) * 30 + 50}%` }}
              animate={{
                height: [
                  `${Math.sin(i * 0.3) * 30 + 50}%`,
                  `${Math.sin(i * 0.3 + 1) * 40 + 60}%`,
                  `${Math.sin(i * 0.3) * 30 + 50}%`,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.05,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>

        {/* Translation Examples */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { from: "Pet mein dard", to: "Abdominal Pain", lang: "Hindi" },
              { from: "Sine mein jalan", to: "Heartburn / GERD", lang: "Hindi" },
              { from: "Tala noppi", to: "Headache", lang: "Telugu" },
              { from: "Thondai vali", to: "Sore Throat", lang: "Tamil" },
            ].map((example) => (
              <div key={example.from} className="glass-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-teal bg-teal/10 px-2 py-0.5 rounded-full">
                    {example.lang}
                  </span>
                </div>
                <p className="text-sm text-[#1F2937] font-medium italic">
                  &ldquo;{example.from}&rdquo;
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-teal">→</span>
                  <span className="text-sm text-[#6B7280]">{example.to}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
