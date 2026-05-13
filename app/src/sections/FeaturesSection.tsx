import { motion } from 'framer-motion';
import { Activity, Scan, Siren, Mic, FileText, Search, ArrowRight, Brain, MessageSquare, AlertTriangle, Phone, MapPin, Clock, TrendingUp, Lock, CheckCircle, Share2, Languages, AudioWaveform } from 'lucide-react';
import { FEATURES } from '@/data/content';

const iconMap: Record<string, any> = {
  Activity, Scan, Siren, Mic, FileText, Search,
  Brain, MessageSquare, AlertTriangle, Phone, MapPin,
  Clock, TrendingUp, Lock, CheckCircle, Share2,
  Languages, AudioWaveform,
};

const FeatureVisual = ({ type }: { type: string }) => {
  const visuals: Record<string, React.ReactNode> = {
    'symptom-checker': (
      <div className="glass-card p-6 w-full max-w-sm mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-teal" />
          </div>
          <div>
            <div className="text-sm font-semibold">Symptom Analysis</div>
            <div className="text-xs text-[#6B7280]">Step 3 of 8</div>
          </div>
        </div>
        <div className="h-2 bg-gray-100 rounded-full mb-4">
          <div className="h-full w-[37%] bg-teal rounded-full" />
        </div>
        <p className="text-sm font-medium mb-4">How long have you had this discomfort?</p>
        <div className="space-y-2">
          {['Less than 24 hours', '1-3 days', 'More than 3 days'].map((opt) => (
            <div key={opt} className="px-4 py-3 border border-gray-200 rounded-xl text-sm hover:border-teal hover:bg-teal/5 transition-colors cursor-pointer">
              {opt}
            </div>
          ))}
        </div>
      </div>
    ),
    'medicine-scanner': (
      <div className="glass-card p-6 w-full max-w-sm mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
            <Scan className="w-5 h-5 text-teal" />
          </div>
          <span className="text-sm font-semibold">Scanning...</span>
        </div>
        <div className="relative bg-gray-50 rounded-xl h-32 flex items-center justify-center overflow-hidden">
          <div className="text-4xl font-bold text-gray-300 tracking-wider">METFORMIN</div>
          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-teal shadow-glow"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#6B7280]">Metformin 500mg</span>
            <span className="text-teal font-medium">Identified</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#6B7280]">Sun Pharma</span>
            <span className="text-success">Safe</span>
          </div>
        </div>
      </div>
    ),
    'emergency': (
      <div className="relative p-6 w-full max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-red-900/90 to-red-800/90 border border-red-500/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Siren className="w-5 h-5 text-red-300" />
          </div>
          <span className="text-sm font-semibold text-white">Emergency Detected</span>
        </div>
        <p className="text-sm text-red-200 mb-4">Your symptoms suggest a medical emergency.</p>
        <div className="bg-white/10 rounded-2xl p-4 text-center mb-4">
          <span className="text-3xl font-bold text-white">108</span>
          <p className="text-xs text-red-200 mt-1">Tap to call ambulance</p>
        </div>
        <div className="animate-pulse-ring absolute inset-0 rounded-3xl pointer-events-none" style={{ boxShadow: '0 0 0 0 rgba(255,107,107,0.4)' }} />
      </div>
    ),
    'voice': (
      <div className="glass-card p-6 w-full max-w-sm mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
            <Mic className="w-5 h-5 text-teal" />
          </div>
          <div>
            <div className="text-sm font-semibold">Listening...</div>
            <div className="text-xs text-[#6B7280]">Telugu</div>
          </div>
        </div>
        <div className="flex items-end justify-center gap-1 h-16 mb-4">
          {[30, 60, 45, 80, 55, 70, 40].map((h, i) => (
            <motion.div
              key={i}
              className="w-3 bg-teal rounded-full"
              style={{ height: `${h}%` }}
              animate={{ height: [`${h}%`, `${Math.random() * 80 + 20}%`, `${h}%`] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </div>
        <div className="text-sm text-[#6B7280] italic">
          &ldquo;Sine mein dard...&rdquo;
        </div>
        <div className="text-sm text-teal mt-1">
          → Chest pain (mapped)
        </div>
      </div>
    ),
    'health-records': (
      <div className="glass-card p-6 w-full max-w-sm mx-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold">Health Overview</span>
          <span className="text-xs text-[#6B7280]">This week</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'BP', value: '118/76', status: 'green' },
            { label: 'Glucose', value: '94', status: 'green' },
            { label: 'SpO2', value: '98%', status: 'green' },
            { label: 'Temp', value: '98.4', status: 'green' },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-xl p-3 text-center">
              <div className="text-xs text-[#6B7280]">{item.label}</div>
              <div className="text-lg font-bold text-[#1F2937]">{item.value}</div>
              <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${
                item.status === 'green' ? 'bg-success' : item.status === 'amber' ? 'bg-warning' : 'bg-emergency'
              }`} />
            </div>
          ))}
        </div>
      </div>
    ),
    'fact-check': (
      <div className="glass-card p-6 w-full max-w-sm mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
            <Search className="w-5 h-5 text-teal" />
          </div>
          <span className="text-sm font-semibold">Fact Check Result</span>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 mb-4 text-sm text-[#6B7280]">
          &ldquo;Drinking hot water with lemon cures COVID...&rdquo;
        </div>
        <div className="flex items-center gap-2 mb-2">
          <div className="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
            MISLEADING
          </div>
        </div>
        <p className="text-xs text-[#6B7280]">No clinical evidence supports this claim.</p>
      </div>
    ),
  };

  return visuals[type] || null;
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Features
          </span>
          <h2 className="font-display font-bold text-[#1F2937] leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Everything you need for<br />your family&apos;s health
          </h2>
        </motion.div>

        {/* Feature Blocks */}
        <div className="space-y-24">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                feature.reverse ? 'lg:direction-rtl' : ''
              }`}
            >
              <div className={feature.reverse ? 'lg:order-2' : ''}>
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-teal mb-4 block">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display font-bold text-2xl lg:text-3xl text-[#1F2937] mb-4">
                  {feature.title}
                </h3>
                <p className="text-body-lg text-[#6B7280] mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {feature.bullets.map((bullet) => {
                    const BulletIcon = iconMap[bullet.icon];
                    return (
                      <li key={bullet.text} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          {BulletIcon && <BulletIcon className="w-3 h-3 text-teal" />}
                        </div>
                        <span className="text-sm text-[#6B7280]">{bullet.text}</span>
                      </li>
                    );
                  })}
                </ul>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-600 transition-colors group">
                  Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
              <div className={feature.reverse ? 'lg:order-1' : ''}>
                <FeatureVisual type={feature.image} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
