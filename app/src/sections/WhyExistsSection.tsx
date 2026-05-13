import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Users, Pill, MessageCircleWarning } from 'lucide-react';
import { PROBLEM_CARDS } from '@/data/content';

const icons: Record<string, any> = { MapPin, Users, Pill, MessageCircleWarning };

function CountUp({ target, suffix = '', prefix = '' }: { target: string; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numericValue * eased * 10) / 10;

      if (target.includes('₹')) {
        setCount(`\u20b9${(current / 1000).toFixed(0)},000 Cr`);
      } else if (target.includes('in')) {
        setCount(progress < 1 ? `${Math.round(current * 10) / 10} in ${Math.round(10 - eased * 7)}` : '1 in 3');
      } else if (target.includes('%')) {
        setCount(`${Math.round(current)}%`);
      } else {
        setCount(`${Math.round(current)}%`);
      }

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-teal">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function WhyExistsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="why-exists"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-deep overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-white/20" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
              Why samaramAI Exists
            </span>
            <div className="h-px w-16 bg-white/20" />
          </div>
          <p className="font-editorial italic text-xl lg:text-2xl text-gray-400 max-w-2xl mx-auto">
            &ldquo;700 million Indians deserve better than guesswork.&rdquo;
          </p>
        </motion.div>

        {/* Problem Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {PROBLEM_CARDS.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <motion.div
                key={card.headline}
                initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.85, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ borderColor: 'rgba(78, 205, 196, 0.4)' }}
                className="glass-dark p-6 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-teal" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold mb-3">
                  <CountUp target={card.stat} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-2 leading-snug">
                  {card.headline}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {card.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Solution Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <p className="font-editorial italic text-2xl lg:text-3xl text-white leading-relaxed">
              &ldquo;samaramAI was built for the 700 million people every other health app forgot.&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-8">
            {[
              { value: '150k', label: 'Active Users', suffix: '+' },
              { value: '2.5M', label: 'Health Checks', suffix: '' },
              { value: '86', label: 'AI Accuracy', suffix: '%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-teal">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
