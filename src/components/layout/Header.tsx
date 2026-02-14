import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import asmLogo from "@/assets/asm-logo-new.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
        ? "py-2 bg-charcoal-dark/95 backdrop-blur-xl border-b border-white/5 shadow-lg"
        : "py-6 bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 shrink-0 group relative z-50">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className={`p-1 rounded-lg transition-all duration-300 ${scrolled ? "bg-white/5 backdrop-blur-sm border border-white/5" : ""}`}
            >
              <img
                src={asmLogo}
                alt="ASM Construction & Development"
                className="h-16 sm:h-20 w-auto object-contain transition-all duration-300 drop-shadow-md brightness-0 invert opacity-90 hover:opacity-100"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative py-2 text-sm font-medium transition-colors duration-300 group"
              >
                <span
                  className={`relative z-10 font-heading tracking-wide text-base ${location.pathname === link.href
                    ? "text-accent"
                    : "text-white/80 group-hover:text-white"
                    }`}
                >
                  {link.label}
                </span>

                {/* Animated Gold Underline */}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent shadow-[0_0_10px_rgba(255,193,7,0.5)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}

                {/* Hover Underline (for non-active items) */}
                {location.pathname !== link.href && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white/50 transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <motion.a
              href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20need%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="sm"
                className="bg-transparent hover:bg-white/10 text-white font-medium rounded-full px-6 border border-white/20 hover:border-accent/50 transition-all duration-300 h-10 backdrop-blur-sm"
              >
                <Phone className="w-4 h-4 mr-2 text-accent" />
                Free Consultation
              </Button>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors relative z-50 border border-white/10 bg-charcoal/50 backdrop-blur-md"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 top-0 bg-charcoal-dark/98 backdrop-blur-3xl z-40 flex flex-col justify-center items-center"
          >
            {/* Background Decor */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
              <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
            </div>

            <nav className="flex flex-col space-y-6 text-center w-full max-w-sm relative z-10 px-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 text-3xl font-heading font-light tracking-wide transition-all duration-300 ${location.pathname === link.href
                      ? "text-accent scale-110 font-normal"
                      : "text-white/60 hover:text-white"
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-8 w-full"
              >
                <a
                  href="tel:+917724014274"
                  className="block w-full"
                >
                  <Button className="w-full bg-accent text-charcoal-dark font-bold py-6 text-lg rounded-full shadow-gold hover:brightness-110 transition-all">
                    <Phone className="w-5 h-5 mr-2" />
                    Call Us Now
                  </Button>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
