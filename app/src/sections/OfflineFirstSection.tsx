import { motion } from 'framer-motion';
import { WifiOff, Check } from 'lucide-react';
import { OFFLINE_FEATURES } from '@/data/content';

export default function OfflineFirstSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
              Offline First
            </span>
            <h2 className="font-display font-bold text-[#1F2937] mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              Works where India<br />actually lives
            </h2>
            <p className="text-body-lg text-[#6B7280] mb-8">
              Rural areas. 2G connections. Network dropouts. samaramAI works fully 
              offline for symptom checking, medicine lookup, and emergency guidance. 
              Syncs when connectivity returns.
            </p>

            <div className="space-y-3">
              {OFFLINE_FEATURES.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-teal" />
                  </div>
                  <span className="text-sm text-[#1F2937]">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
          >
            <div className="relative w-64 lg:w-72">
              {/* Phone frame */}
              <div className="bg-[#1F2937] rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-[#F7FAFC] rounded-[2rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 py-2 bg-[#F7FAFC]">
                    <span className="text-xs text-[#6B7280]">9:41</span>
                    <div className="flex items-center gap-1">
                      <WifiOff className="w-3 h-3 text-emergency" />
                    </div>
                  </div>

                  {/* Offline badge */}
                  <div className="mx-4 mt-2 px-3 py-2 bg-warning/10 rounded-xl flex items-center gap-2">
                    <WifiOff className="w-4 h-4 text-warning" />
                    <span className="text-xs font-medium text-warning">Offline Mode Active</span>
                  </div>

                  {/* Sync queue */}
                  <div className="p-4">
                    <h4 className="text-sm font-semibold text-[#1F2937] mb-3">Sync Queue</h4>
                    <div className="space-y-2">
                      {[
                        { item: 'Symptom check', status: 'Queued', time: '2 min ago' },
                        { item: 'Lab result entry', status: 'Queued', time: '1 hr ago' },
                      ].map((q) => (
                        <div key={q.item} className="flex items-center justify-between p-3 bg-white rounded-xl">
                          <div>
                            <div className="text-xs font-medium text-[#1F2937]">{q.item}</div>
                            <div className="text-xs text-[#6B7280]">{q.time}</div>
                          </div>
                          <span className="text-xs text-warning font-medium">{q.status}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 p-3 bg-teal/5 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <Check className="w-3 h-3 text-teal" />
                        <span className="text-xs font-medium text-teal">Cached Locally</span>
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        12,400 medicine entries available offline
                      </p>
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="flex items-center justify-around py-3 bg-white border-t border-gray-100">
                    {['Home', 'Check', 'Scan', 'Records'].map((item) => (
                      <div key={item} className="text-center">
                        <div className="w-8 h-8 rounded-xl bg-gray-100 mx-auto mb-1" />
                        <span className="text-[10px] text-[#6B7280]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-teal/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-accent/10 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
