import { motion } from 'framer-motion';
import { Heart, Clock, Syringe, Check } from 'lucide-react';
import { FAMILY_MEMBERS } from '@/data/content';

const alertIcons: Record<string, any> = { Heart, Clock, Syringe, Check };
const alertColors: Record<string, string> = {
  red: 'text-emergency bg-emergency/10',
  green: 'text-success bg-success/10',
  amber: 'text-warning bg-warning/10',
};

export default function FamilyCareSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Family Care
          </span>
          <h2 className="font-editorial italic text-3xl lg:text-4xl text-[#1F2937] mb-4">
            &ldquo;One app. Every family member.&rdquo;
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FAMILY_MEMBERS.map((member, index) => {
            const AlertIcon = alertIcons[member.alertColor === 'red' ? 'Heart' : member.alertColor === 'amber' ? 'Syringe' : 'Check'];
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card p-6 text-center cursor-pointer group hover:shadow-elevated transition-all"
              >
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-2 border-white shadow-card"
                  />
                  <div className={`absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 ${alertColors[member.alertColor]}`}>
                    <AlertIcon className="w-3 h-3" />
                    {member.alert === 'All good' ? 'OK' : member.alert === 'BP high' ? 'BP' : 'Vac'}
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#1F2937]">{member.name}</h3>
                <p className="text-xs text-[#6B7280] mb-1">{member.relation}, {member.age} years</p>
                <p className="text-xs text-[#9CA3AF]">{member.status}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
