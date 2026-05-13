import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, HelpCircle, ChevronLeft, Check, AlertTriangle, MapPin, FileText, Lock as LockIcon } from 'lucide-react';
import { Link } from 'react-router';
import { BODY_REGIONS_FRONT, SYMPTOM_QUESTIONS, SEVERITY_LEVELS, SAMPLE_RESULTS } from '@/data/content';

type FlowState = 'entry' | 'questions' | 'severity' | 'confirmation' | 'results' | 'emergency';

export default function SymptomChecker() {
  const [flowState, setFlowState] = useState<FlowState>('entry');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [severity, setSeverity] = useState<number | null>(null);

  const handleRegionSelect = (regionId: string) => {
    setSelectedRegion(regionId);
    setFlowState('questions');
  };

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [currentStep]: answer }));
    if (currentStep < SYMPTOM_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setFlowState('severity');
    }
  };

  const handleSeveritySelect = (index: number) => {
    setSeverity(index);
    setFlowState('confirmation');
  };

  const handleSubmit = () => {
    setFlowState('results');
  };

  const currentQuestion = SYMPTOM_QUESTIONS[currentStep];

  return (
    <div className="min-h-screen pt-20 pb-12" style={{
      background: 'linear-gradient(160deg, #0D1B2A 0%, #0f2235 100%)',
    }}>
      <div className="max-w-2xl mx-auto px-4">
        {/* Progress */}
        {flowState !== 'entry' && flowState !== 'results' && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => {
                  if (currentStep > 0 && flowState === 'questions') setCurrentStep((p) => p - 1);
                  else if (flowState === 'questions') setFlowState('entry');
                  else if (flowState === 'severity') setFlowState('questions');
                  else if (flowState === 'confirmation') setFlowState('severity');
                }}
                className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <span className="text-xs text-gray-500">
                {flowState === 'questions' && `Step ${currentStep + 1} of ${SYMPTOM_QUESTIONS.length}`}
                {flowState === 'severity' && 'Severity'}
                {flowState === 'confirmation' && 'Review'}
              </span>
            </div>
            <div className="h-[3px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #4ECDC4, #5B8DEF)',
                  boxShadow: '0 0 8px rgba(78,205,196,0.4)',
                }}
                initial={{ width: 0 }}
                animate={{
                  width: flowState === 'questions'
                    ? `${((currentStep + 1) / SYMPTOM_QUESTIONS.length) * 100}%`
                    : flowState === 'severity' ? '85%'
                    : '95%',
                }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* ENTRY - Body Diagram */}
          {flowState === 'entry' && (
            <motion.div
              key="entry"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h1
                  className="font-display font-extrabold text-3xl lg:text-4xl mb-3"
                  style={{
                    background: 'linear-gradient(135deg, #F1F5F9, #4ECDC4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Where does it hurt?
                </h1>
                <p className="text-gray-400">Tap the affected area to begin your check</p>
              </div>

              <div className="flex justify-center mb-8">
                <div className="relative rounded-3xl p-6" style={{
                  background: 'linear-gradient(180deg, rgba(13,27,42,0.8) 0%, rgba(10,22,40,0.8) 100%)',
                }}>
                  {/* Ambient glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[240px] pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse, rgba(78,205,196,0.1) 0%, transparent 70%)' }}
                  />
                  <svg viewBox="0 0 200 480" className="w-[200px] h-[480px] relative z-10">
                    {/* Outline */}
                    <path
                      d="M100,5 C113,8 118,22 118,40 C118,55 114,62 108,66 L112,82 C112,82 120,84 135,88 C155,93 168,100 168,108 L175,185 C178,210 178,235 176,240 C172,244 168,242 166,236 L158,195 L148,148 L142,142 C142,148 134,155 132,158 L134,200 L136,240 C136,244 132,250 130,252 L128,310 L126,370 L126,418 C126,428 120,435 116,435 C112,433 108,425 108,412 L106,370 L104,320 L102,272 L100,255 L98,272 L96,320 L94,370 L92,412 C92,425 88,433 84,435 C80,435 74,428 74,418 L74,370 L72,310 L70,252 C68,250 64,244 64,240 L66,200 L68,158 C66,155 58,148 58,142 L52,148 L42,195 L34,236 C32,242 28,244 24,240 C22,235 22,210 25,185 L32,108 C32,100 45,93 65,88 C80,84 88,82 88,82 L92,66 C86,62 82,55 82,40 C82,22 87,8 100,5 Z"
                      fill="rgba(78,205,196,0.05)"
                      stroke="rgba(78,205,196,0.2)"
                      strokeWidth="1"
                      pointerEvents="none"
                    />
                    {BODY_REGIONS_FRONT.map((region) => (
                      <path
                        key={region.id}
                        d={region.d}
                        fill={selectedRegion === region.id ? 'rgba(78,205,196,0.5)' : 'rgba(78,205,196,0.08)'}
                        stroke={selectedRegion === region.id ? '#4ECDC4' : 'rgba(78,205,196,0.2)'}
                        strokeWidth={selectedRegion === region.id ? 2 : 1}
                        className="cursor-pointer"
                        style={{
                          transition: 'all 0.25s ease',
                          filter: selectedRegion === region.id ? 'drop-shadow(0 0 10px rgba(78,205,196,0.5))' : 'none',
                        }}
                        onClick={() => handleRegionSelect(region.id)}
                        onMouseEnter={(e) => {
                          if (selectedRegion !== region.id) {
                            e.currentTarget.setAttribute('fill', 'rgba(78,205,196,0.3)');
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (selectedRegion !== region.id) {
                            e.currentTarget.setAttribute('fill', 'rgba(78,205,196,0.08)');
                          }
                        }}
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {selectedRegion && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <p className="text-sm text-gray-400 mb-4">
                    Selected: <span className="text-teal">{BODY_REGIONS_FRONT.find((r) => r.id === selectedRegion)?.name}</span>
                  </p>
                  <button
                    onClick={() => setFlowState('questions')}
                    className="btn-primary px-8 py-3"
                  >
                    Continue
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* QUESTIONS */}
          {flowState === 'questions' && currentQuestion && (
            <motion.div
              key={`q-${currentStep}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl p-6 lg:p-8"
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(78,205,196,0.15)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-container-dark">
                  <AlertTriangle className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{BODY_REGIONS_FRONT.find((r) => r.id === selectedRegion)?.name}</p>
                </div>
              </div>

              <h2 className="font-display font-semibold text-xl text-white mb-6">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option) => (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.01, x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left px-5 py-4 rounded-2xl transition-all"
                    style={{
                      background: answers[currentStep] === option
                        ? 'rgba(78,205,196,0.18)'
                        : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${answers[currentStep] === option
                        ? '#4ECDC4'
                        : 'rgba(78,205,196,0.2)'}`,
                      color: answers[currentStep] === option ? '#4ECDC4' : '#E2E8F0',
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <span className="text-sm">{option}</span>
                  </motion.button>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-teal transition-colors">
                  <Mic className="w-4 h-4" /> Voice answer
                </button>
                <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-white transition-colors">
                  <HelpCircle className="w-4 h-4" /> Explain
                </button>
              </div>
            </motion.div>
          )}

          {/* SEVERITY */}
          {flowState === 'severity' && (
            <motion.div
              key="severity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <h2 className="font-display font-semibold text-2xl text-white mb-2">
                  How severe is it?
                </h2>
                <p className="text-sm text-gray-400">Be honest — this helps us guide you better</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {SEVERITY_LEVELS.map((level, index) => (
                  <motion.button
                    key={level.label}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSeveritySelect(index)}
                    className="glass-dark p-6 text-center"
                    style={{
                      ...(severity === index ? {
                        borderColor: '#4ECDC4',
                        boxShadow: '0 0 30px rgba(78,205,196,0.2)',
                        background: 'rgba(78,205,196,0.1)',
                      } : {}),
                    }}
                  >
                    <span className="text-4xl block mb-3">{level.emoji}</span>
                    <p className="font-medium text-sm text-white">{level.label}</p>
                    <p className="text-xs text-gray-400 mt-1">{level.description}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* CONFIRMATION */}
          {flowState === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl p-6 lg:p-8"
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(78,205,196,0.15)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
              }}
            >
              <h2 className="font-display font-semibold text-xl text-white mb-6">
                Review Your Symptoms
              </h2>

              <div className="space-y-4 mb-8">
                {[
                  { label: 'Body area', value: BODY_REGIONS_FRONT.find((r) => r.id === selectedRegion)?.name },
                  { label: 'Duration', value: answers[0] },
                  { label: 'Severity', value: severity !== null ? SEVERITY_LEVELS[severity].label : '' },
                  { label: 'Associated symptoms', value: answers[2] },
                  { label: 'Medications', value: answers[4] },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-200">{item.value || 'Not specified'}</span>
                      <button className="text-xs text-teal hover:underline">Edit</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-500 mb-6">
                <LockIcon className="w-3 h-3" />
                <span>Your data is encrypted and never shared</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSubmit}
                  className="btn-primary flex-1 px-6 py-4 text-sm"
                >
                  Submit for Analysis
                </button>
              </div>
            </motion.div>
          )}

          {/* RESULTS */}
          {flowState === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-3xl p-6 lg:p-8 mb-6"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(78,205,196,0.12)',
                }}
              >
                <h2 className="font-display font-semibold text-xl text-white mb-6">
                  samaramAI Analysis
                </h2>

                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-2">Most likely:</p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">{SAMPLE_RESULTS.likely.name}</span>
                    <span className="text-teal font-bold">{SAMPLE_RESULTS.likely.confidence}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, #4ECDC4, #5B8DEF)',
                        boxShadow: '0 0 12px rgba(78,205,196,0.4)',
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${SAMPLE_RESULTS.likely.confidence}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-3">Also possible:</p>
                  {SAMPLE_RESULTS.possible.map((condition, i) => (
                    <div key={condition.name} className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-300">{condition.name}</span>
                        <span className="text-sm text-gray-500">{condition.confidence}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: 'rgba(78,205,196,0.4)' }}
                          initial={{ width: 0 }}
                          animate={{ width: `${condition.confidence}%` }}
                          transition={{ duration: 0.6, delay: 0.5 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-6 p-3 rounded-xl" style={{ background: 'rgba(149,213,178,0.1)' }}>
                  <Check className="w-5 h-5 text-success" />
                  <span className="text-sm font-medium text-success">{SAMPLE_RESULTS.urgency}</span>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-medium text-white mb-3">Recommended steps:</p>
                  <ol className="space-y-2">
                    {SAMPLE_RESULTS.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-teal font-medium">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex gap-3">
                  <Link
                    to="/nearby"
                    className="btn-primary flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm"
                  >
                    <MapPin className="w-4 h-4" /> Find Doctor
                  </Link>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-full transition-colors"
                    style={{
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: '#E2E8F0',
                    }}
                  >
                    <FileText className="w-4 h-4" /> Export PDF
                  </button>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="p-4 rounded-r-xl"
                style={{
                  borderLeft: '3px solid rgba(255,209,102,0.6)',
                  background: 'rgba(255,209,102,0.06)',
                  borderRadius: '0 12px 12px 0',
                }}
              >
                <p className="text-xs flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  <AlertTriangle className="w-4 h-4 inline" />
                  This is guidance, not a diagnosis. Please consult a licensed doctor.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
