import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, Camera, Upload, Check, AlertTriangle, Clock, Ban, Pill, RefreshCw } from 'lucide-react';
import { MEDICINE_SAMPLE } from '@/data/content';

export default function MedicineScanner() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setResult(true);
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9]">
      <div className="max-w-lg mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-2">Medicine Scanner</h1>
          <p className="text-[#6B7280]">Point camera at medicine name or strip</p>
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="scanner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Camera Viewfinder */}
              <div className="relative bg-gray-900 rounded-3xl overflow-hidden aspect-[3/4] mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-3xl font-bold text-gray-600 tracking-wider opacity-30">
                    METFORMIN
                  </div>
                </div>

                {/* Scan frame */}
                <div className="absolute inset-8 border-2 border-dashed border-white/30 rounded-2xl">
                  {/* Corner brackets */}
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-teal" />
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-teal" />
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-teal" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-teal" />
                </div>

                {/* Scanning line */}
                {scanning && (
                  <motion.div
                    className="absolute left-8 right-8 h-0.5 bg-teal shadow-glow"
                    animate={{ top: ['10%', '90%', '10%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                )}

                {/* Status */}
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  {scanning ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/60 rounded-full">
                      <RefreshCw className="w-4 h-4 text-teal animate-spin" />
                      <span className="text-sm text-white">Analyzing medicine...</span>
                    </div>
                  ) : (
                    <span className="text-sm text-white/60">Align medicine within frame</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleScan}
                  disabled={scanning}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-teal text-white font-medium rounded-2xl hover:bg-teal-500 transition-colors disabled:opacity-50"
                >
                  <Camera className="w-5 h-5" />
                  {scanning ? 'Scanning...' : 'Scan'}
                </button>
                <button className="flex items-center justify-center gap-2 px-6 py-4 border border-gray-200 text-[#1F2937] font-medium rounded-2xl hover:bg-gray-50 transition-colors">
                  <Upload className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Result Card */}
              <div className="glass-card p-6 mb-4">
                <div className="flex items-center gap-2 mb-6">
                  <Check className="w-5 h-5 text-success" />
                  <span className="text-sm font-medium text-success">Medicine Identified</span>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-[#1F2937]">{MEDICINE_SAMPLE.name}</h2>
                  <p className="text-sm text-[#6B7280]">{MEDICINE_SAMPLE.manufacturer}</p>
                  <span className="inline-block mt-2 px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                    Expiry: {MEDICINE_SAMPLE.expiry}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Pill className="w-4 h-4 text-teal" />
                      <span className="text-sm font-medium">Dosage</span>
                    </div>
                    <p className="text-sm text-[#6B7280]">{MEDICINE_SAMPLE.dosage}</p>
                  </div>

                  <div className="p-4 bg-warning/5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      <span className="text-sm font-medium">Side Effects</span>
                    </div>
                    {MEDICINE_SAMPLE.sideEffects.map((effect) => (
                      <p key={effect} className="text-sm text-[#6B7280]">{effect}</p>
                    ))}
                  </div>

                  <div className="p-4 bg-emergency/5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Ban className="w-4 h-4 text-emergency" />
                      <span className="text-sm font-medium">Do Not Take With</span>
                    </div>
                    <p className="text-sm text-[#6B7280]">{MEDICINE_SAMPLE.contraindications.join(' · ')}</p>
                  </div>

                  <div className="p-4 bg-success/5 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-4 h-4 text-success" />
                      <span className="text-sm font-medium">Drug Interactions</span>
                    </div>
                    <p className="text-sm text-success">{MEDICINE_SAMPLE.interactions}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal text-white text-sm font-medium rounded-2xl hover:bg-teal-500 transition-colors">
                  <Clock className="w-4 h-4" /> Set Reminder
                </button>
                <button
                  onClick={() => setResult(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 text-sm font-medium rounded-2xl hover:bg-gray-50 transition-colors"
                >
                  <Scan className="w-4 h-4" /> Scan Another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
