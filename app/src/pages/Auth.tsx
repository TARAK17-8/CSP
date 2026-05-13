import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import { Eye, EyeOff, ArrowLeft, Check } from 'lucide-react';

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-deep to-[#1a3a4a] items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal/10 rounded-full blur-3xl" />
        <div className="relative z-10 text-center px-8">
          <h2 className="font-display font-bold text-4xl text-white mb-4">Welcome back</h2>
          <p className="text-gray-400 max-w-sm">Your health data is waiting. Continue your journey to better health.</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#1F2937] mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
          <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-2">Log In</h1>
          <p className="text-[#6B7280] mb-8">Access your health dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-2">Email or Phone</label>
              <input
                type="text"
                placeholder="you@example.com"
                className="w-full h-14 px-4 bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  className="w-full h-14 px-4 pr-12 bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-[#6B7280]">Remember me</span>
              </label>
              <a href="#" className="text-teal hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full h-14 bg-teal text-white font-semibold rounded-2xl hover:bg-teal-500 transition-colors shadow-glow"
            >
              {submitted ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" /> Success
                </span>
              ) : 'Log In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#6B7280]">
              Don&apos;t have an account?{' '}
              <Link to="/auth/signup" className="text-teal hover:underline font-medium">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Signup() {
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const steps = ['Name & Phone', 'Password', 'Verify'];

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-deep to-[#1a3a4a] items-center justify-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal/10 rounded-full blur-3xl" />
        <div className="relative z-10 text-center px-8">
          <h2 className="font-display font-bold text-4xl text-white mb-4">Join samaramAI</h2>
          <p className="text-gray-400 max-w-sm">Start your journey to better health for you and your family.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#1F2937] mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex-1">
                <div className={`h-1 rounded-full transition-colors ${i <= step ? 'bg-teal' : 'bg-gray-200'}`} />
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-2">Create Account</h1>
                <p className="text-[#6B7280] mb-6">Step 1 of 3</p>
                <div className="space-y-4">
                  <input type="text" placeholder="Full name" className="w-full h-14 px-4 bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none" />
                  <input type="text" placeholder="Phone or email" className="w-full h-14 px-4 bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none" />
                  <button onClick={() => setStep(1)} className="w-full h-14 bg-teal text-white font-semibold rounded-2xl hover:bg-teal-500 transition-colors">
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-2">Set Password</h1>
                <p className="text-[#6B7280] mb-6">Step 2 of 3</p>
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create password"
                      className="w-full h-14 px-4 pr-12 bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280]">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <button onClick={() => setStep(2)} className="w-full h-14 bg-teal text-white font-semibold rounded-2xl hover:bg-teal-500 transition-colors">
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-2">Verify OTP</h1>
                <p className="text-[#6B7280] mb-6">Enter the 6-digit code sent to your phone</p>
                <div className="flex justify-center gap-2 mb-6">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      className="w-12 h-14 text-center text-xl font-bold bg-gray-50 rounded-2xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
                    />
                  ))}
                </div>
                <p className="text-center text-sm text-[#6B7280] mb-4">
                  Didn&apos;t receive? <button className="text-teal hover:underline">Resend</button>
                </p>
                <button className="w-full h-14 bg-teal text-white font-semibold rounded-2xl hover:bg-teal-500 transition-colors">
                  Verify & Continue
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#6B7280]">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-teal hover:underline font-medium">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
