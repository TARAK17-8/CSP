import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router';
import { ArrowRight, Scan, Brain, Shield, FileText, Activity } from 'lucide-react';

/* ========================================
   CANVAS PARTICLE SYSTEM
   ======================================== */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particles = useRef<Array<{ x: number; y: number; speed: number; size: number; opacity: number }>>([]);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;

    particles.current = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      speed: 0.3 + Math.random() * 0.5,
      size: 2 + Math.random() * 2,
      opacity: 0.15 + Math.random() * 0.15,
    }));
  }, []);

  useEffect(() => {
    init();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let visible = true;
    const handleVisibility = () => { visible = !document.hidden; };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    function draw() {
      if (!ctx || !canvas || !visible) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const h = canvas.height;

      particles.current.forEach((p) => {
        p.y -= p.speed;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * canvas.width;
        }

        // Fade in at bottom, fade out at top
        const fadeZone = h * 0.2;
        let alpha = p.opacity;
        if (p.y > h - fadeZone) alpha *= (h - p.y) / fadeZone;
        if (p.y < fadeZone) alpha *= p.y / fadeZone;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(78, 205, 196, ${alpha})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    }
    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

/* ========================================
   ECG WAVEFORM SVG
   ======================================== */
function ECGWaveform() {
  // Repeating ECG pattern
  const ecgPath = "M0,50 L30,50 L35,50 L40,30 L45,70 L50,10 L55,90 L60,50 L65,50 L100,50 L130,50 L135,50 L140,30 L145,70 L150,10 L155,90 L160,50 L165,50 L200,50 L230,50 L235,50 L240,30 L245,70 L250,10 L255,90 L260,50 L265,50 L300,50 L330,50 L335,50 L340,30 L345,70 L350,10 L355,90 L360,50 L365,50 L400,50 L430,50 L435,50 L440,30 L445,70 L450,10 L455,90 L460,50 L465,50 L500,50 L530,50 L535,50 L540,30 L545,70 L550,10 L555,90 L560,50 L565,50 L600,50 L630,50 L635,50 L640,30 L645,70 L650,10 L655,90 L660,50 L665,50 L700,50 L730,50 L735,50 L740,30 L745,70 L750,10 L755,90 L760,50 L765,50 L800,50";

  return (
    <svg
      className="absolute bottom-[15%] left-0 w-full pointer-events-none"
      style={{ zIndex: 2, height: '100px' }}
      viewBox="0 0 800 100"
      preserveAspectRatio="none"
    >
      <path
        d={ecgPath}
        fill="none"
        stroke="rgba(78,205,196,0.18)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1000"
        strokeDashoffset="1000"
        className="animate-ecg-draw"
      />
    </svg>
  );
}

/* ========================================
   FLOATING FEATURE CARD (right side)
   ======================================== */
const FloatingCard = ({ title, icon: Icon, delay, x, y }: { title: string; icon: any; delay: number; x: string; y: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 60, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
    className="absolute hidden lg:block"
    style={{ left: x, top: y }}
  >
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: delay * 2 }}
      whileHover={{ scale: 1.05, y: -8 }}
      className="glass-card px-4 py-3 flex items-center gap-3 cursor-pointer"
    >
      <div className="icon-container-sm">
        <Icon className="w-4 h-4 text-teal" />
      </div>
      <span className="text-sm font-medium text-[#1F2937]">{title}</span>
    </motion.div>
  </motion.div>
);

/* ========================================
   FEATURE POLAROID (bottom row)
   ======================================== */
const floatAnimations = [
  { y: [0, -8, 0], duration: 4, delay: 0 },
  { y: [0, -6, 0], duration: 5, delay: 0.8 },
  { y: [0, -10, 0], duration: 3.5, delay: 1.4 },
  { y: [0, -7, 0], duration: 4.5, delay: 0.4 },
  { y: [0, -9, 0], duration: 4.2, delay: 1.0 },
];

const FeaturePolaroid = ({ icon: Icon, label, delay, index }: { icon: any; label: string; delay: number; index: number }) => {
  const anim = floatAnimations[index % floatAnimations.length];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.2 + delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex-shrink-0"
    >
      <motion.div
        animate={{ y: anim.y }}
        transition={{ duration: anim.duration, repeat: Infinity, ease: 'easeInOut', delay: anim.delay }}
        whileHover={{ y: -8, scale: 1.03 }}
        className="glass-card p-4 w-36 cursor-pointer group"
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform"
          style={{ background: 'radial-gradient(circle, rgba(78,205,196,0.15) 0%, transparent 70%)' }}
        >
          <Icon className="w-5 h-5 text-teal" />
        </div>
        <p className="text-xs text-center text-[#6B7280] font-medium">{label}</p>
      </motion.div>
    </motion.div>
  );
};

/* ========================================
   HERO SECTION
   ======================================== */
export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [letters, setLetters] = useState<string[]>([]);

  useEffect(() => {
    setLetters('samaramAI'.split(''));
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background Layer */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        {/* Cinematic radial gradient base */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 120% 80% at 60% 40%, rgba(78,205,196,0.12) 0%, rgba(91,141,239,0.06) 40%, #F7FAFC 100%)',
        }} />

        {/* Ambient lens bloom — top-right */}
        <div className="absolute top-0 right-0 w-[60%] h-[60%] pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 80% 20%, rgba(255,209,102,0.07) 0%, transparent 60%)',
        }} />

        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </motion.div>

      {/* Canvas Particle System */}
      <ParticleCanvas />

      {/* ECG Waveform */}
      <ECGWaveform />

      {/* Outlined Typography Layer */}
      <motion.div
        style={{ opacity, y: textY }}
        className="absolute inset-0 z-[2] flex items-center justify-center pointer-events-none select-none"
      >
        <motion.h1
          className="text-outlined font-display font-extralight tracking-[-0.03em] leading-none animate-breathe"
          style={{ fontSize: 'clamp(5rem, 13vw, 11rem)' }}
        >
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </motion.h1>
      </motion.div>

      {/* Content Layer */}
      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block px-4 py-1.5 bg-teal/10 text-teal text-xs font-semibold uppercase tracking-wider rounded-full mb-6 border border-teal/20">
                AI Healthcare for India
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[#1F2937] leading-[1.1] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              An AI healthcare assistant built for{' '}
              <span className="text-gradient-teal">every Indian</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg text-[#6B7280] max-w-lg mb-8 leading-relaxed"
              style={{ letterSpacing: '0.01em' }}
            >
              Healthcare guidance and protection for every family, in every language. 
              Check symptoms, scan medicines, and get emergency help — all offline.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/symptom-checker"
                className="btn-primary group inline-flex items-center gap-2 px-8 py-4"
              >
                Check Symptoms
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/medicine-scanner"
                className="btn-secondary inline-flex items-center gap-2 px-8 py-4"
              >
                <Scan className="w-4 h-4" />
                Scan Medicine
              </Link>
            </motion.div>
          </div>

          {/* Right - Floating Cards */}
          <div className="relative h-[400px] lg:h-[500px] hidden lg:block">
            <FloatingCard title="AI Powered" icon={Brain} delay={0.6} x="10%" y="5%" />
            <FloatingCard title="Symptom Analysis" icon={Activity} delay={0.75} x="50%" y="0%" />
            <FloatingCard title="Medicine Scanner" icon={Scan} delay={0.9} x="5%" y="40%" />
            <FloatingCard title="24/7 Care" icon={Shield} delay={1.05} x="55%" y="35%" />
            <FloatingCard title="Health Records" icon={FileText} delay={1.2} x="25%" y="65%" />
          </div>
        </div>

        {/* Feature Preview Polaroids */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 lg:mt-20"
        >
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <FeaturePolaroid icon={Activity} label="Body Analysis" delay={0} index={0} />
            <FeaturePolaroid icon={Scan} label="Medicine Scan" delay={0.1} index={1} />
            <FeaturePolaroid icon={Brain} label="AI Assistant" delay={0.2} index={2} />
            <FeaturePolaroid icon={Shield} label="Emergency Care" delay={0.3} index={3} />
            <FeaturePolaroid icon={FileText} label="Health Records" delay={0.4} index={4} />
          </div>
        </motion.div>
      </motion.div>

      {/* Shimmer progress bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] z-20">
        <div className="h-full w-full animate-shimmer-bar" />
      </div>
    </section>
  );
}
