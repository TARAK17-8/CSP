# samaramAI — Technical Specification

## Dependencies

### Core
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.28.0",
  "typescript": "^5.6.3",
  "vite": "^6.0.3"
}
```

### Styling
```json
{
  "tailwindcss": "^3.4.19",
  "autoprefixer": "^10.4.20",
  "postcss": "^8.4.49",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "tailwind-merge": "^2.6.0"
}
```

### Animation
```json
{
  "gsap": "^3.12.5",
  "@gsap/react": "^2.1.1",
  "framer-motion": "^11.15.0",
  "lenis": "^1.1.18"
}
```

### 3D / WebGL
```json
{
  "@react-three/fiber": "^8.17.10",
  "@react-three/drei": "^9.120.4",
  "three": "^0.171.0",
  "@types/three": "^0.171.0"
}
```

### Icons
```json
{
  "lucide-react": "^0.468.0"
}
```

### Fonts (Google Fonts via HTML link)
- Manrope (300, 400, 500, 600, 700, 800)
- Cormorant Garamond (300 italic, 400, 600)

---

## Component Inventory

### Layout Components (shared across pages)
| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navigation | Custom | All pages | Sticky with glassmorphism, mobile hamburger |
| Footer | Custom | All pages | Dark bg, multi-column |
| CustomCursor | Custom | Desktop only | 8px teal dot, expands on interactive |
| PageLayout | Custom | All pages | Wraps Lenis + cursor + nav + content |
| GlassCard | Custom | All pages | Reusable glassmorphism card primitive |

### Section Components (landing page - scroll-driven)
| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | WebGL background + outlined text + floating cards |
| WhyExistsSection | Custom | Dark section, 4 stat cards with count-up |
| FeaturesSection | Custom | Alternating split layouts, 6 feature blocks |
| BodyDiagramSection | Custom | Interactive SVG body diagram |
| EmojiSeveritySection | Custom | 4 severity cards with emoji |
| TrustSafetySection | Custom | Safety checklist + comparison matrix |
| MultilingualSection | Custom | Morphing language headline + waveform |
| OfflineFirstSection | Custom | Split layout with phone mockup |
| FamilyCareSection | Custom | 4 family profile cards |
| TestimonialsSection | Custom | 3 testimonial cards, glassmorphism dark |
| CTACloseSection | Custom | Full-bleed gradient, large CTAs |
| FooterSection | Custom | Final footer on landing |

### Module Pages (routed features)
| Module | Route | Complexity |
|--------|-------|------------|
| SymptomChecker | /symptom-checker | HIGH - Body diagram + question flow |
| EmergencyTriage | /emergency | MEDIUM - Override UI |
| MedicineScanner | /medicine-scanner | MEDIUM - Camera interface + results |
| VoiceAssistant | /voice | MEDIUM - Waveform + transcript |
| HealthRecords | /health-records | HIGH - Charts + timeline |
| FamilyProfiles | /family | MEDIUM - Profile cards + switcher |
| MedicationReminders | /reminders | MEDIUM - Calendar timeline |
| FactChecker | /fact-check | LOW - Input + result |
| NearbyHospitals | /nearby | MEDIUM - Leaflet map |
| OfflineSync | /offline | LOW - Status display |
| AccessibilitySettings | /settings | LOW - Toggle controls |
| AdminDashboard | /admin | HIGH - Charts + analytics |
| PDFExport | /export | LOW - Preview screen |
| AuthSystem | /auth/* | HIGH - Login/Signup/OTP flow |
| Onboarding | /onboarding | HIGH - 7-step wizard |

### Reusable Animation Components
| Component | Source | Used By |
|-----------|--------|---------|
| FloatingCards | Custom | HeroSection |
| CountUpNumber | Custom | WhyExistsSection, ImpactGrid |
| ScrollReveal | Custom | All sections |
| WaveformVisualizer | Custom | VoiceAssistant, MultilingualSection |
| ProgressBar | Custom | Onboarding, SymptomChecker |
| SkeletonLoader | Custom | All data sections |
| ParallaxLayer | Custom | HeroSection, FeaturesSection |
| GlassmorphismCard | Custom | All sections |

### 3D Components
| Component | Source | Notes |
|-----------|--------|-------|
| WaterPlane | R3F custom shader | Hero + Morphing Stream sections |
| DisplacementShader | Custom GLSL | Vertex + fragment shaders |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| **GLOBAL** | | | |
| Lenis smooth scroll | Lenis | Global provider wrapping app, lerp: 0.08, duration: 1.4 | Low |
| Custom cursor | Framer Motion | motion.div with spring physics, hover detection via context | Medium |
| Scroll-triggered reveals | GSAP ScrollTrigger | Batch function with stagger, fade + blur filter | Medium |
| **HERO** | | | |
| Floating card bob | Framer Motion | animate y ±20px with repeat: Infinity, ease: sine | Low |
| Floating card tilt | Framer Motion | animate rotate ±2deg with repeat | Low |
| WebGL water displacement | R3F + custom shader | ShaderMaterial with displacement map uniform | High |
| Particle system | R3F | 40 point sprites, drift upward via vertex shader | Medium |
| Outlined text reveal | GSAP | Per-letter split, stagger 60ms fade+slideUp | Medium |
| **MORPHING STREAM** | | | |
| Wave intensity driven by scroll | GSAP ScrollTrigger | ScrollTrigger drives uniform progress 0→1 | High |
| Cards ride wave crest | GSAP ScrollTrigger | Card positions mapped to wave vertex heights | High |
| Background color transition | GSAP | interpolate bg color on scroll progress | Low |
| **IMPACT GRID** | | | |
| Count-up numbers | GSAP | snap + to() with innerText tween | Medium |
| Card tilt to 15deg | GSAP ScrollTrigger | rotateY 0→15deg with perspective | Medium |
| Grid assembly | GSAP ScrollTrigger | Cards animate from wave positions to grid | High |
| **FEATURE SHOWCASE** | | | |
| Alternating split reveal | GSAP ScrollTrigger | Left/right elements fade+slide in alternately | Medium |
| **BODY DIAGRAM** | | | |
| SVG region pulse | CSS keyframes | @keyframes regionPulse with box-shadow | Low |
| Region glow on hover | CSS | fill transition + filter: drop-shadow | Low |
| Front/back tab transition | Framer Motion | AnimatePresence with crossfade | Medium |
| **EMOJI SEVERITY** | | | |
| Card lift + emoji scale | Framer Motion | whileHover scale 1.15 with spring | Low |
| **MULTILINGUAL** | | | |
| Morphing text | Framer Motion | AnimatePresence, text exit/enter with blur | Medium |
| **VOICE** | | | |
| Waveform bars | Framer Motion | 7 bars with independent height animation | Medium |
| **EMERGENCY** | | | |
| Pulse ring on 108 button | CSS keyframes | @keyframes pulse with ring expansion | Low |
| **ONBOARDING** | | | |
| Step card slide | Framer Motion | AnimatePresence slide in from right | Medium |
| Progress line fill | GSAP | width 0→100% tied to step index | Low |
| **AUTH** | | | |
| Floating labels | CSS | label translateY on focus | Low |
| OTP auto-advance | React state | Focus next input on keyup | Low |

---

## State & Logic Plan

### Global State (Zustand)
```typescript
interface AppStore {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials) => void;
  logout: () => void;

  // Symptom Session
  currentSession: SymptomSession | null;
  sessionStep: number;
  answers: Record<string, any>;
  detectedEmergency: boolean;

  // Offline
  isOffline: boolean;
  pendingSyncs: PendingSync[];

  // UI
  language: 'en' | 'te' | 'hi' | 'ta' | 'kn';
  fontSize: 'normal' | 'large' | 'extra-large';
  highContrast: boolean;
  reduceMotion: boolean;
}
```

### Symptom Checker State Machine
```typescript
type SymptomFlow =
  | 'entry'           // Body diagram selection
  | 'questions'       // AI question flow (dynamic steps)
  | 'severity'        // Emoji severity selection
  | 'contradiction'   // Conflict resolution (if detected)
  | 'confirmation'    // Review before submit
  | 'results'         // AI analysis results
  | 'emergency';      // Emergency override
```

### Scroll Orchestration (GSAP)
- **Global timeline**: Master ScrollTrigger timeline that coordinates all section animations
- **Pinned sections**: Hero (0-20%), Morphing Stream (20-60%), Impact Grid (60-90%), Product (90-120%)
- **Snap points**: snapTo [0, 0.2, 0.6, 0.9, 1.0] with power2.inOut easing
- **Z-index stacking**: Sections layered with increasing z-index (10, 20, 30, 40, 50, 60)

### Lenis + GSAP Sync
```typescript
// In LenisProvider:
lenis.on('scroll', () => {
  ScrollTrigger.update(); // Sync GSAP with Lenis scroll position
});
```

### WebGL Scroll Integration
- WaterPlane shader uniforms updated via ScrollTrigger onUpdate
- Displacement scale: 0.1 → 0.8 over scroll progress
- Vertex positions calculated in shader from displacement map
- Card positions computed from CPU-side wave height approximation

---

## Other Key Decisions

### Routing
- React Router v6 for client-side routing
- All module pages lazy-loaded via React.lazy + Suspense
- Landing page is default route `/`
- Module routes: `/symptom-checker`, `/emergency`, etc.

### WebGL Fallback
- If WebGL unavailable → fallback to CSS gradient animation
- Mobile portrait → simplified video/gradient instead of full shader

### Performance Strategy
- Dynamic imports for all module pages
- IntersectionObserver pauses WebGL render loop when off-screen
- Texture compression via KTX2 (drei/useTexture)
- Pixel ratio capped at 2

### Accessibility
- prefers-reduced-motion respected globally
- Minimum 18px body text
- 7:1 contrast ratio for body text
- Skip-to-content link
- ARIA labels on all interactive elements
- Keyboard navigation for body diagram (tab + enter)
