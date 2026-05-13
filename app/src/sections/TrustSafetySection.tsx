import { motion } from 'framer-motion';
import { Check, Shield, Lock, Eye, Ban, FileWarning } from 'lucide-react';
import { SAFETY_FEATURES } from '@/data/content';

const safetyIcons = [Shield, Lock, Eye, Check, Ban, FileWarning];

const competitors = [
  { name: 'samaramAI', features: [true, true, true, true, true, true], highlight: true },
  { name: 'Practo', features: [true, true, false, false, false, true], highlight: false },
  { name: '1mg', features: [false, true, false, false, false, false], highlight: false },
  { name: 'Ada Health', features: [true, true, true, false, false, true], highlight: false },
];

export default function TrustSafetySection() {
  return (
    <section id="safety" className="py-24 lg:py-32 bg-deep overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Trust & Safety
          </span>
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Your health data stays yours
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Safety Features */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Safety Architecture</h3>
            <div className="space-y-4">
              {SAFETY_FEATURES.map((feature, index) => {
                const Icon = safetyIcons[index];
                return (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      {Icon && <Icon className="w-3 h-3 text-teal" />}
                    </div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Comparison Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Competitive Comparison</h3>
            <div className="glass-dark overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left px-4 py-3 text-xs font-medium text-gray-400">Feature</th>
                    {competitors.map((c) => (
                      <th
                        key={c.name}
                        className={`text-center px-3 py-3 text-xs font-medium ${
                          c.highlight ? 'text-teal' : 'text-gray-400'
                        }`}
                      >
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SAFETY_FEATURES.map((feature, i) => (
                    <tr key={feature} className="border-b border-white/5 last:border-0">
                      <td className="px-4 py-3 text-xs text-gray-300">{feature.split(' —')[0]}</td>
                      {competitors.map((c) => (
                        <td key={c.name} className="text-center px-3 py-3">
                          {c.features[i] ? (
                            <Check className="w-4 h-4 text-teal mx-auto" />
                          ) : (
                            <span className="text-gray-600 text-lg">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-400 mt-12"
        >
          23 defined emergency patterns detected instantly. No AI in the emergency detection loop.
        </motion.p>
      </div>
    </section>
  );
}
