import { motion } from 'framer-motion';
import { Siren, Phone, MapPin, User, AlertTriangle, ChevronRight } from 'lucide-react';

export default function Emergency() {
  return (
    <div className="min-h-screen pt-16" style={{
      background: 'linear-gradient(160deg, #1a0a0a 0%, #2d0d0d 100%)',
    }}>
      <div className="max-w-lg mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'rgba(255,107,107,0.15)', border: '1px solid rgba(255,107,107,0.3)' }}
          >
            <Siren className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">samaramAI Emergency Alert</h1>
          <p className="text-red-200/70">Your symptoms suggest an emergency. Please act immediately.</p>
        </motion.div>

        {/* 108 Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mb-6"
        >
          <a
            href="tel:108"
            data-emergency
            className="block relative z-10 text-white p-6 text-center animate-emergency-pulse"
            style={{
              background: 'linear-gradient(135deg, #FF6B6B, #e85555)',
              borderRadius: '20px',
              fontSize: '22px',
              fontWeight: 800,
            }}
          >
            <div className="flex items-center justify-center gap-3 mb-2">
              <Phone className="w-6 h-6" />
              <span className="text-4xl font-bold">108</span>
            </div>
            <p className="text-red-100 text-sm font-normal">National Emergency Ambulance</p>
            <p className="text-red-200 text-xs mt-1 font-normal">Tap to call now</p>
          </a>
        </motion.div>

        {/* Nearest Hospitals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl p-4 mb-6"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,107,107,0.15)',
          }}
        >
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-400" />
            Nearest Hospitals
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Apollo Hospital', distance: '2.3 km', time: '8 min' },
              { name: 'City General Hospital', distance: '4.1 km', time: '12 min' },
              { name: 'AIIMS', distance: '7.5 km', time: '20 min' },
            ].map((hospital) => (
              <div key={hospital.name} className="flex items-center justify-between p-3 rounded-xl transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,107,107,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              >
                <div>
                  <p className="text-sm text-white font-medium">{hospital.name}</p>
                  <p className="text-xs text-gray-400">{hospital.distance} • {hospital.time}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* First Aid Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl p-4 mb-6"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,107,107,0.15)',
          }}
        >
          <h3 className="text-sm font-semibold text-white mb-3">While you wait:</h3>
          <ol className="space-y-3">
            {[
              'Sit or lie down in a safe position',
              'Loosen tight clothing',
              'Do not eat or drink',
              'Keep phone nearby',
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium text-red-400"
                  style={{ background: 'rgba(255,107,107,0.15)' }}
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Alert Family */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl text-white transition-colors"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
        >
          <User className="w-4 h-4" />
          <span className="text-sm">Alert a family member</span>
        </motion.button>

        <p className="text-xs text-gray-500 text-center mt-6 flex items-center justify-center gap-1">
          <AlertTriangle className="w-3 h-3" />
          This is not a substitute for emergency medical care.
        </p>
      </div>
    </div>
  );
}
