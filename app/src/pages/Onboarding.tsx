import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';

const STEPS = [
  {
    title: 'How old are you?',
    type: 'number' as const,
    placeholder: 'Enter your age (18-90)',
  },
  {
    title: 'What is your biological sex?',
    type: 'choice' as const,
    options: ['Male', 'Female', 'Prefer not to say'],
  },
  {
    title: 'Any chronic conditions?',
    type: 'chips' as const,
    options: ['Diabetes', 'Hypertension', 'Asthma', 'Heart disease', 'Thyroid', 'None of these'],
    multi: true,
  },
  {
    title: 'Any known allergies?',
    type: 'chips' as const,
    options: ['Penicillin', 'Sulfa drugs', 'Aspirin', 'Latex', 'No allergies'],
    multi: true,
  },
  {
    title: 'Preferred language?',
    type: 'choice' as const,
    options: ['Telugu', 'Hindi', 'Tamil', 'Kannada', 'English'],
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, any>>({});

  const currentStep = STEPS[step];

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  if (completed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9] px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-teal" />
          </div>
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-3">You&apos;re all set!</h1>
          <p className="text-[#6B7280] max-w-sm mx-auto mb-8">
            Your profile is ready. You can now use all samaramAI features.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal text-white font-semibold rounded-3xl hover:bg-teal-500 transition-colors"
          >
            Go to Dashboard <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9] px-4">
      <div className="w-full max-w-md">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((_, i) => (
            <div key={i} className="flex-1">
              <div className={`h-1 rounded-full transition-colors ${i <= step ? 'bg-teal' : 'bg-gray-200'}`} />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-6">
              {currentStep.title}
            </h1>

            {currentStep.type === 'number' && (
              <input
                type="number"
                min={18}
                max={90}
                placeholder={currentStep.placeholder}
                className="w-full h-16 px-6 text-2xl text-center bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
              />
            )}

            {currentStep.type === 'choice' && (
              <div className="space-y-3">
                {currentStep.options?.map((option) => (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setAnswers((prev) => ({ ...prev, [step]: option }))}
                    className={`w-full text-left px-6 py-4 rounded-2xl border-2 transition-all ${
                      answers[step] === option
                        ? 'border-teal bg-teal/5'
                        : 'border-gray-200 hover:border-teal/50'
                    }`}
                  >
                    <span className="text-[#1F2937]">{option}</span>
                  </motion.button>
                ))}
              </div>
            )}

            {currentStep.type === 'chips' && (
              <div className="flex flex-wrap gap-2">
                {currentStep.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      const current = answers[step] || [];
                      const updated = current.includes(option)
                        ? current.filter((o: string) => o !== option)
                        : [...current, option];
                      setAnswers((prev) => ({ ...prev, [step]: updated }));
                    }}
                    className={`px-4 py-2.5 rounded-full text-sm transition-all ${
                      (answers[step] || []).includes(option)
                        ? 'bg-teal text-white'
                        : 'bg-gray-100 text-[#6B7280] hover:bg-teal/10'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#1F2937] disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-teal text-white font-medium rounded-2xl hover:bg-teal-500 transition-colors"
          >
            {step === STEPS.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
