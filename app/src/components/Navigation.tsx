import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cross, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const scrollToSection = (href: string) => {
    if (!isHome) return;
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={scrolled ? {
          background: 'rgba(247,250,252,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(78,205,196,0.12)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        } : {
          background: 'transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center">
                <Cross className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-[#1F2937]">
                samaram<span className="text-teal">AI</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="nav-link-hover relative text-sm font-medium text-[#6B7280] hover:text-[#1F2937] transition-colors"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-teal transform scale-x-0 transition-transform duration-300 origin-left hover-line" style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }} />
                </button>
              ))}
              <div className="relative">
                <button
                  onClick={() => setFeaturesOpen(!featuresOpen)}
                  className="flex items-center gap-1 text-sm font-medium text-[#6B7280] hover:text-[#1F2937] transition-colors"
                >
                  Modules <ChevronDown className={`w-3 h-3 transition-transform ${featuresOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {featuresOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full right-0 mt-2 w-56 glass-card py-2 z-50"
                    >
                      {[
                        { label: 'Symptom Checker', href: '/symptom-checker' },
                        { label: 'Medicine Scanner', href: '/medicine-scanner' },
                        { label: 'Emergency Triage', href: '/emergency' },
                        { label: 'Voice Assistant', href: '/voice' },
                        { label: 'Health Records', href: '/health-records' },
                        { label: 'Fact Checker', href: '/fact-check' },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="block px-4 py-2.5 text-sm text-[#1F2937] hover:bg-teal/10 hover:text-teal transition-colors"
                          onClick={() => setFeaturesOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/auth/login"
                className="text-sm font-medium text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/auth/signup"
                className="btn-primary px-5 py-2.5 text-sm"
              >
                Start Free
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-2xl font-medium text-[#1F2937]"
                >
                  {link.label}
                </button>
              ))}
              <div className="w-16 h-px bg-gray-200" />
              <Link to="/symptom-checker" className="text-xl text-[#6B7280]">Symptom Checker</Link>
              <Link to="/medicine-scanner" className="text-xl text-[#6B7280]">Medicine Scanner</Link>
              <Link to="/emergency" className="text-xl text-[#6B7280]">Emergency</Link>
              <Link to="/voice" className="text-xl text-[#6B7280]">Voice Assistant</Link>
              <div className="w-16 h-px bg-gray-200" />
              <Link to="/auth/signup" className="btn-primary px-8 py-3 text-lg">
                Start Free
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav link hover underline CSS */}
      <style>{`
        .nav-link-hover:hover .hover-line {
          transform: scaleX(1) !important;
        }
      `}</style>
    </>
  );
}
