import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { ArrowRight, Lock, CheckCircle, Globe, WifiOff } from 'lucide-react';

export default function CTACloseSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep via-deep to-[#1a3a4a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-editorial italic text-3xl lg:text-5xl text-white mb-6 leading-tight">
            &ldquo;Your family&apos;s health shouldn&apos;t depend on where you live.&rdquo;
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Start for free. No credit card. Works offline.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Link
            to="/symptom-checker"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-teal text-white font-semibold rounded-3xl hover:bg-teal-500 transition-all shadow-glow"
          >
            Start Checking Symptoms
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-3xl hover:bg-white/10 transition-all">
            Download App
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 text-sm text-gray-400"
        >
          {[
            { icon: Lock, label: 'Encrypted' },
            { icon: CheckCircle, label: 'Free forever' },
            { icon: Globe, label: '5 languages' },
            { icon: WifiOff, label: 'Works offline' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <item.icon className="w-4 h-4 text-teal" />
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
