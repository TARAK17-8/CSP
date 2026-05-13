import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, Share2, RotateCcw, XCircle, CheckCircle, ExternalLink } from 'lucide-react';

export default function FactCheck() {
  const [input, setInput] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<null | { verdict: string; color: string; explanation: string; sources: { name: string; url: string }[] }>(null);

  const handleCheck = () => {
    if (!input.trim()) return;
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setResult({
        verdict: 'MISLEADING',
        color: 'text-emergency',
        explanation: 'No clinical evidence supports this claim. COVID-19 is a viral infection requiring antiviral treatment, not diet remedies. Hot water with lemon may provide comfort but does not cure the disease.',
        sources: [
          { name: 'WHO \u2014 Novel Coronavirus Advisory', url: '#' },
          { name: 'ICMR \u2014 Treatment Guidelines', url: '#' },
          { name: 'NIH \u2014 COVID-19 Treatment Info', url: '#' },
        ],
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9]">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-3xl text-[#1F2937] mb-2">Fact Checker</h1>
          <p className="text-[#6B7280]">Verify health claims from WhatsApp or social media</p>
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Input Area */}
              <div className="glass-card p-6 mb-6">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Paste the health claim here... For example: Drinking hot water with lemon cures COVID-19"
                  className="w-full min-h-[150px] p-4 bg-gray-50 rounded-2xl text-sm text-[#1F2937] placeholder:text-[#9CA3AF] resize-none focus:outline-none focus:ring-2 focus:ring-teal/30 border border-transparent focus:border-teal/30 transition-all"
                />
                <div className="flex items-center justify-between mt-4">
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-[#6B7280] hover:bg-gray-50 transition-colors">
                    <Mic className="w-4 h-4" /> Voice
                  </button>
                  <button
                    onClick={handleCheck}
                    disabled={!input.trim() || checking}
                    className="flex items-center gap-2 px-6 py-3 bg-teal text-white font-medium rounded-2xl hover:bg-teal-500 transition-colors disabled:opacity-50"
                  >
                    {checking ? (
                      <>
                        <RotateCcw className="w-4 h-4 animate-spin" /> Checking...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" /> Check Claim
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Examples */}
              <div className="text-center">
                <p className="text-xs text-[#6B7280] mb-3">Try these examples:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    'Eating garlic prevents heart attacks',
                    'Turmeric can cure cancer',
                    'Drinking cold water after meals causes cancer',
                  ].map((example) => (
                    <button
                      key={example}
                      onClick={() => setInput(example)}
                      className="px-4 py-2 bg-white rounded-full text-xs text-[#6B7280] hover:bg-teal/10 hover:text-teal transition-colors border border-gray-100"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Claim */}
              <div className="glass-card p-4 mb-4">
                <p className="text-xs text-[#6B7280] mb-1">Claim checked:</p>
                <p className="text-sm text-[#1F2937] italic">&ldquo;{input || 'Drinking hot water with lemon cures COVID-19'}&rdquo;</p>
              </div>

              {/* Verdict */}
              <div className="glass-card p-6 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <XCircle className={`w-8 h-8 ${result.color}`} />
                  <span className={`text-2xl font-bold ${result.color}`}>{result.verdict}</span>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-medium text-[#1F2937] mb-2">What&apos;s wrong:</p>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{result.explanation}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#1F2937] mb-3">Trusted sources:</p>
                  <div className="space-y-2">
                    {result.sources.map((source) => (
                      <a
                        key={source.name}
                        href={source.url}
                        className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-teal/5 transition-colors group"
                      >
                        <CheckCircle className="w-4 h-4 text-teal" />
                        <span className="text-sm text-[#1F2937] group-hover:text-teal transition-colors">{source.name}</span>
                        <ExternalLink className="w-3 h-3 text-[#9CA3AF] ml-auto" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-teal text-white text-sm font-medium rounded-2xl hover:bg-teal-500 transition-colors">
                  <Share2 className="w-4 h-4" /> Share Correction
                </button>
                <button
                  onClick={() => { setResult(null); setInput(''); }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 text-sm font-medium rounded-2xl hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Check Another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
