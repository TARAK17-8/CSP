import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, RotateCcw, Edit3, Check, ArrowRight } from 'lucide-react';

const LANGUAGES = [
  { code: 'te', name: 'Telugu' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ta', name: 'Tamil' },
  { code: 'kn', name: 'Kannada' },
  { code: 'en', name: 'English' },
];

export default function VoiceAssistant() {
  const [activeLang, setActiveLang] = useState('te');
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [mapped, setMapped] = useState('');

  const handleListen = () => {
    if (isListening) {
      setIsListening(false);
      setTranscript('Sine mein dard hai, aur saans lene mein takleef ho rahi hai');
      setMapped('Chest pain with breathing difficulty');
    } else {
      setIsListening(true);
      setTranscript('');
      setMapped('');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9]">
      <div className="max-w-lg mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-2">Voice Assistant</h1>
          <p className="text-[#6B7280]">Speak in your language. We will understand.</p>
        </div>

        {/* Language Pills */}
        <div className="flex justify-center gap-2 mb-10">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setActiveLang(lang.code)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeLang === lang.code
                  ? 'bg-teal text-white shadow-glow'
                  : 'bg-white/80 text-[#6B7280] hover:bg-teal/10'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>

        {/* Voice Orb */}
        <div className="flex flex-col items-center mb-10">
          <motion.button
            onClick={handleListen}
            className="relative w-32 h-32 rounded-full flex items-center justify-center"
            animate={{
              scale: isListening ? [1, 1.15, 1] : 1,
              backgroundColor: isListening ? 'rgba(78, 205, 196, 0.2)' : 'rgba(78, 205, 196, 0.1)',
            }}
            transition={{ duration: 1.5, repeat: isListening ? Infinity : 0 }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-teal/30" />
            {isListening && (
              <>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-teal/20"
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-teal/10"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />
              </>
            )}
            {isListening ? (
              <Square className="w-8 h-8 text-teal" />
            ) : (
              <Mic className="w-8 h-8 text-teal" />
            )}
          </motion.button>
          <p className="mt-4 text-sm text-[#6B7280]">
            {isListening ? 'Listening...' : 'Tap to start speaking'}
          </p>
        </div>

        {/* Waveform */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-end justify-center gap-1 h-12 mb-8"
          >
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 bg-teal rounded-full"
                animate={{
                  height: [`${Math.random() * 30 + 20}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 30 + 20}%`],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.05,
                }}
              />
            ))}
          </motion.div>
        )}

        {/* Transcript */}
        <AnimatePresence>
          {transcript && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-card p-6 mb-4"
            >
              <p className="text-sm text-[#6B7280] mb-2">You said:</p>
              <p className="text-[#1F2937] italic mb-3">&ldquo;{transcript}&rdquo;</p>
              {mapped && (
                <div className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-teal" />
                  <span className="text-sm font-medium text-teal">{mapped}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        {transcript && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-3"
          >
            <button
              onClick={() => { setTranscript(''); setMapped(''); setIsListening(false); }}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Replay
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm hover:bg-gray-50 transition-colors">
              <Edit3 className="w-4 h-4" /> Edit
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-teal text-white rounded-xl text-sm hover:bg-teal-500 transition-colors">
              <Check className="w-4 h-4" /> Use this
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
