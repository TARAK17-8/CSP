import { motion } from 'framer-motion';
import { Heart, Activity, Droplets, Wind, Thermometer } from 'lucide-react';

const vitals = [
  { label: 'Heart Rate', value: '92', unit: 'bpm', icon: Heart, color: 'text-success', bg: 'bg-success/10', status: 'Normal' },
  { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', icon: Activity, color: 'text-success', bg: 'bg-success/10', status: 'Normal' },
  { label: 'Blood Sugar', value: '180', unit: 'mg/dL', icon: Droplets, color: 'text-warning', bg: 'bg-warning/10', status: 'High' },
  { label: 'SpO2', value: '98', unit: '%', icon: Wind, color: 'text-success', bg: 'bg-success/10', status: 'Normal' },
  { label: 'Temperature', value: '98.4', unit: '\u00b0F', icon: Thermometer, color: 'text-success', bg: 'bg-success/10', status: 'Normal' },
];

const labs = [
  { name: 'Hemoglobin', value: '11.2', range: '12\u201316', unit: 'g/dL', status: 'warning' },
  { name: 'Blood Glucose', value: '180', range: '70\u2013100', unit: 'mg/dL', status: 'danger' },
  { name: 'Creatinine', value: '1.0', range: '0.6\u20131.2', unit: 'mg/dL', status: 'normal' },
  { name: 'WBC Count', value: '7.5', range: '4\u201311', unit: 'K/\u03bcL', status: 'normal' },
  { name: 'Platelets', value: '250', range: '150\u2013400', unit: 'K/\u03bcL', status: 'normal' },
];

const medications = [
  { name: 'Metformin 500mg', dose: 'Twice daily', time: '8:00 AM', status: 'taken', date: 'Today' },
  { name: 'Vitamin D', dose: 'Once daily', time: '9:00 AM', status: 'taken', date: 'Today' },
  { name: 'Amlodipine 5mg', dose: 'Once daily', time: '8:00 PM', status: 'upcoming', date: 'Today' },
  { name: 'Metformin 500mg', dose: 'Twice daily', time: '2:00 PM', status: 'missed', date: 'Yesterday' },
];

export default function HealthRecords() {
  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-2">Health Records</h1>
          <p className="text-[#6B7280]">Your personal health dashboard</p>
        </div>

        {/* Vitals Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {vitals.map((vital, index) => {
            const Icon = vital.icon;
            return (
              <motion.div
                key={vital.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-4"
              >
                <div className={`w-8 h-8 rounded-lg ${vital.bg} flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${vital.color}`} />
                </div>
                <div className="text-2xl font-bold text-[#1F2937]">{vital.value}</div>
                <div className="text-xs text-[#6B7280]">{vital.unit}</div>
                <div className={`text-xs mt-1 ${vital.color}`}>{vital.status}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Lab Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1F2937]">Lab Reports</h2>
            <button className="text-sm text-teal hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 text-xs font-medium text-[#6B7280]">Test</th>
                  <th className="text-right py-2 text-xs font-medium text-[#6B7280]">Value</th>
                  <th className="text-right py-2 text-xs font-medium text-[#6B7280] hidden sm:table-cell">Range</th>
                  <th className="text-right py-2 text-xs font-medium text-[#6B7280]">Status</th>
                </tr>
              </thead>
              <tbody>
                {labs.map((lab) => (
                  <tr
                    key={lab.name}
                    className={`border-b border-gray-50 ${
                      lab.status === 'danger' ? 'bg-emergency/5' : lab.status === 'warning' ? 'bg-warning/5' : ''
                    }`}
                  >
                    <td className="py-3 text-sm text-[#1F2937]">{lab.name}</td>
                    <td className="py-3 text-sm text-right font-medium text-[#1F2937]">{lab.value} {lab.unit}</td>
                    <td className="py-3 text-sm text-right text-[#6B7280] hidden sm:table-cell">{lab.range}</td>
                    <td className="py-3 text-right">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                        lab.status === 'normal' ? 'bg-success' : lab.status === 'warning' ? 'bg-warning' : 'bg-emergency'
                      }`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Medication Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1F2937]">Medication History</h2>
            <button className="text-sm text-teal hover:underline">View All</button>
          </div>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gray-200" />
            {medications.map((med, index) => (
              <motion.div
                key={`${med.name}-${index}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="relative mb-4 last:mb-0"
              >
                <div className={`absolute -left-4 top-3 w-2.5 h-2.5 rounded-full border-2 border-white ${
                  med.status === 'taken' ? 'bg-success' : med.status === 'missed' ? 'bg-emergency' : 'bg-gray-300'
                }`} />
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#1F2937]">{med.name}</p>
                      <p className="text-xs text-[#6B7280]">{med.dose} • {med.time}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      med.status === 'taken' ? 'bg-success/10 text-success' :
                      med.status === 'missed' ? 'bg-emergency/10 text-emergency' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {med.status.charAt(0).toUpperCase() + med.status.slice(1)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
