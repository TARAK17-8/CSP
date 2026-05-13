import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { BODY_REGIONS_FRONT, BODY_REGIONS_BACK } from '@/data/content';

/* ========================================
   ANATOMICAL BODY OUTLINE (non-interactive)
   Smooth bezier silhouette
   ======================================== */
const BodySilhouette = ({ view }: { view: 'front' | 'back' }) => {
  // Smooth anatomical outline path
  const outlinePath = "M100,5 C113,8 118,22 118,40 C118,55 114,62 108,66 L112,82 C112,82 120,84 135,88 C155,93 168,100 168,108 L175,185 C178,210 178,235 176,240 C172,244 168,242 166,236 L158,195 L148,148 L142,142 C142,148 134,155 132,158 L134,200 L136,240 C136,244 132,250 130,252 L128,310 L126,370 L126,418 C126,428 120,435 116,435 C112,433 108,425 108,412 L106,370 L104,320 L102,272 L100,255 L98,272 L96,320 L94,370 L92,412 C92,425 88,433 84,435 C80,435 74,428 74,418 L74,370 L72,310 L70,252 C68,250 64,244 64,240 L66,200 L68,158 C66,155 58,148 58,142 L52,148 L42,195 L34,236 C32,242 28,244 24,240 C22,235 22,210 25,185 L32,108 C32,100 45,93 65,88 C80,84 88,82 88,82 L92,66 C86,62 82,55 82,40 C82,22 87,8 100,5 Z";

  return (
    <g opacity="0.5" pointerEvents="none">
      <defs>
        <linearGradient id={`bodyGrad-${view}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(78,205,196,0.06)" />
          <stop offset="50%" stopColor="rgba(78,205,196,0.1)" />
          <stop offset="100%" stopColor="rgba(78,205,196,0.04)" />
        </linearGradient>
      </defs>
      <path
        d={outlinePath}
        fill={`url(#bodyGrad-${view})`}
        stroke="rgba(78,205,196,0.25)"
        strokeWidth="1.2"
      />
    </g>
  );
};

/* ========================================
   ANATOMICAL DETAIL LINES (non-interactive)
   ======================================== */
const AnatomyDetails = ({ view }: { view: 'front' | 'back' }) => {
  if (view === 'front') {
    return (
      <g pointerEvents="none" opacity="0.6">
        {/* Clavicle lines */}
        <path d="M72,90 Q86,86 100,88" fill="none" stroke="rgba(78,205,196,0.12)" strokeWidth="0.6" />
        <path d="M100,88 Q114,86 128,90" fill="none" stroke="rgba(78,205,196,0.12)" strokeWidth="0.6" />
        {/* Rib cage suggestion */}
        <ellipse cx="100" cy="125" rx="28" ry="22" fill="none" stroke="rgba(78,205,196,0.1)" strokeWidth="0.6" />
        {/* Navel dot */}
        <circle cx="100" cy="200" r="2" fill="none" stroke="rgba(78,205,196,0.15)" strokeWidth="0.5" />
        {/* Knee joints */}
        <circle cx="88" cy="340" r="5" fill="none" stroke="rgba(78,205,196,0.1)" strokeWidth="0.5" />
        <circle cx="112" cy="340" r="5" fill="none" stroke="rgba(78,205,196,0.1)" strokeWidth="0.5" />
      </g>
    );
  }

  return (
    <g pointerEvents="none" opacity="0.6">
      {/* Spine line */}
      <line x1="100" y1="70" x2="100" y2="240" stroke="rgba(78,205,196,0.12)" strokeWidth="0.6" />
      {/* Shoulder blades */}
      <ellipse cx="80" cy="115" rx="14" ry="20" fill="none" stroke="rgba(78,205,196,0.08)" strokeWidth="0.6" />
      <ellipse cx="120" cy="115" rx="14" ry="20" fill="none" stroke="rgba(78,205,196,0.08)" strokeWidth="0.6" />
      {/* Kidney regions */}
      <ellipse cx="82" cy="185" rx="8" ry="12" fill="none" stroke="rgba(78,205,196,0.08)" strokeWidth="0.5" />
      <ellipse cx="118" cy="185" rx="8" ry="12" fill="none" stroke="rgba(78,205,196,0.08)" strokeWidth="0.5" />
      {/* Knee joints */}
      <circle cx="88" cy="340" r="5" fill="none" stroke="rgba(78,205,196,0.1)" strokeWidth="0.5" />
      <circle cx="112" cy="340" r="5" fill="none" stroke="rgba(78,205,196,0.1)" strokeWidth="0.5" />
    </g>
  );
};

/* ========================================
   HOVER TOOLTIP LABEL
   ======================================== */
function RegionLabel({ region, position }: { region: { name: string; conditions: number }; position: { x: number; y: number } }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -4 }}
      transition={{ duration: 0.2 }}
      className="absolute pointer-events-none z-30"
      style={{
        left: `${Math.min(position.x + 16, 200)}px`,
        top: `${position.y}px`,
        transform: 'translateY(-50%)',
      }}
    >
      <div className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
        style={{
          background: 'rgba(15, 30, 45, 0.85)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(78,205,196,0.3)',
          color: '#E2E8F0',
        }}
      >
        {region.name} — <span className="text-teal">{region.conditions} conditions</span>
      </div>
    </motion.div>
  );
}

/* ========================================
   BODY DIAGRAM SECTION
   ======================================== */
export default function BodyDiagramSection() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [view, setView] = useState<'front' | 'back'>('front');

  const regions = view === 'front' ? BODY_REGIONS_FRONT : BODY_REGIONS_BACK;
  const selected = regions.find((r) => r.id === selectedRegion);
  const hovered = regions.find((r) => r.id === hoveredRegion);

  // Get center point of a path for the pulse ring
  const getPathCenter = (d: string) => {
    const nums = d.match(/[\d.]+/g)?.map(Number) || [];
    if (nums.length < 4) return { x: 100, y: 200 };
    let sumX = 0, sumY = 0, count = 0;
    for (let i = 0; i < nums.length - 1; i += 2) {
      sumX += nums[i];
      sumY += nums[i + 1];
      count++;
    }
    return { x: sumX / count, y: sumY / count };
  };

  return (
    <section id="how-it-works" className="py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0D1B2A 0%, #0f2030 60%, #0D1B2A 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-teal mb-4 block">
            Interactive Demo
          </span>
          <h2
            className="font-display font-extrabold mb-4"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              letterSpacing: '-0.025em',
              background: 'linear-gradient(135deg, #F1F5F9, #4ECDC4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Where does it hurt?
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Tap any body region to start your symptom check. Select front or back view.
          </p>
        </motion.div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-full" style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(78,205,196,0.2)',
          }}>
            {(['front', 'back'] as const).map((v) => (
              <button
                key={v}
                onClick={() => { setView(v); setSelectedRegion(null); setHoveredRegion(null); }}
                className="px-6 py-2.5 text-sm font-medium transition-all duration-300"
                style={{
                  borderRadius: '100px',
                  ...(view === v ? {
                    background: '#4ECDC4',
                    color: 'white',
                    boxShadow: '0 0 20px rgba(78,205,196,0.4)',
                  } : {
                    color: '#9CA3AF',
                  }),
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Body Diagram */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Dark container with glow */}
            <div className="relative rounded-3xl p-8" style={{
              background: 'linear-gradient(180deg, #0D1B2A 0%, #0a1628 100%)',
            }}>
              {/* Ambient glow behind body */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[300px] pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse, rgba(78,205,196,0.12) 0%, transparent 70%)',
                }}
              />

              <AnimatePresence mode="wait">
                <motion.svg
                  key={view}
                  viewBox="0 0 200 480"
                  className="w-[220px] h-[528px] lg:w-[280px] lg:h-[672px] relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Body silhouette outline */}
                  <BodySilhouette view={view} />

                  {/* Anatomical detail lines */}
                  <AnatomyDetails view={view} />

                  {/* Interactive regions */}
                  {regions.map((region) => {
                    const isSelected = selectedRegion === region.id;
                    const isHovered = hoveredRegion === region.id;

                    return (
                      <path
                        key={`${view}-${region.id}`}
                        d={region.d}
                        fill={isSelected ? 'rgba(78,205,196,0.50)' : isHovered ? 'rgba(78,205,196,0.30)' : 'rgba(78,205,196,0.08)'}
                        stroke={isSelected || isHovered ? '#4ECDC4' : 'rgba(78,205,196,0.2)'}
                        strokeWidth={isSelected ? 2.2 : isHovered ? 1.8 : 1}
                        className="cursor-pointer"
                        style={{
                          transition: 'all 0.25s ease',
                          filter: isSelected
                            ? 'drop-shadow(0 0 14px rgba(78,205,196,0.6))'
                            : isHovered
                            ? 'drop-shadow(0 0 8px rgba(78,205,196,0.4))'
                            : 'none',
                        }}
                        onClick={() => setSelectedRegion(region.id === selectedRegion ? null : region.id)}
                        onMouseEnter={() => setHoveredRegion(region.id)}
                        onMouseLeave={() => setHoveredRegion(null)}
                      />
                    );
                  })}

                  {/* Pulse ring for selected region */}
                  {selectedRegion && (() => {
                    const sr = regions.find((r) => r.id === selectedRegion);
                    if (!sr) return null;
                    const center = getPathCenter(sr.d);
                    return (
                      <>
                        <circle cx={center.x} cy={center.y} r="15" fill="none" stroke="rgba(78,205,196,0.4)" strokeWidth="1">
                          <animate attributeName="r" values="15;30;15" dur="1.5s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.4;0;0.4" dur="1.5s" repeatCount="indefinite" />
                        </circle>
                      </>
                    );
                  })()}
                </motion.svg>
              </AnimatePresence>

              {/* Hover tooltip */}
              <AnimatePresence>
                {hovered && !selectedRegion && (
                  <RegionLabel
                    region={hovered}
                    position={getPathCenter(hovered.d)}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Info Panel */}
          <div className="flex-1 max-w-md">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-dark p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-2">{selected.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {selected.name} — {selected.conditions} possible conditions
                  </p>
                  <Link
                    to="/symptom-checker"
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
                  >
                    Begin Check <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center lg:text-left"
                >
                  <p className="text-gray-400 mb-6">
                    Select a body region to see how samaramAI analyzes symptoms and provides guidance.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {regions.slice(0, 6).map((region) => (
                      <button
                        key={region.id}
                        onClick={() => setSelectedRegion(region.id)}
                        className="px-4 py-2.5 rounded-xl text-sm text-gray-300 text-left transition-all"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(78,205,196,0.15)';
                          e.currentTarget.style.color = '#4ECDC4';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                          e.currentTarget.style.color = '#D1D5DB';
                        }}
                      >
                        {region.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
