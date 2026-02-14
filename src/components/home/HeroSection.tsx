import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroVideo from "@/assets/hero-construction-video.mp4";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-105"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Cinematic Overlay - Premium Mesh Gradient */}
      {/* Cinematic Overlay - Premium Mesh Gradient - Increased Contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/90 via-charcoal/85 to-charcoal-dark/95 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] z-0" />

      {/* Animated Particles/Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-50 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-32 md:pt-40">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Badge - Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md rounded-full mb-8 border border-white/10 shadow-lg"
          >
            <div className="w-2 h-2 rounded-full bg-accent mr-3 animate-pulse" />
            <span className="text-white/90 text-xs sm:text-sm font-medium tracking-wide">
              INDIA'S PREMIER CONSTRUCTION PARTNER
            </span>
          </motion.div>

          {/* Main Headline - Ultra Premium Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 leading-[1.1] tracking-tight"
          >
            Building the <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="text-gradient-gold relative z-10">Future</span>
              <span className="absolute -inset-1 bg-accent/20 blur-xl -z-10 rounded-full opacity-50" />
            </span>{" "}
            Across India
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-white/70 mb-10 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Experience the pinnacle of construction and real estate development.
            We deliver uncompromising quality in residential, commercial, and infrastructure projects.
          </motion.p>

          {/* CTA Buttons - Magnetic Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <motion.a
              href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20need%20a%20free%20consultation%20for%20construction%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-7 text-base font-semibold shadow-gold hover:shadow-glow rounded-xl w-full sm:w-auto transition-all duration-300"
              >
                <Phone className="w-5 h-5 mr-2.5" />
                Get Free Consultation
              </Button>
            </motion.a>
            <Link to="/projects" className="w-full sm:w-auto">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/5 border-white/10 text-white hover:bg-white/10 px-8 py-7 text-base font-medium backdrop-blur-md rounded-xl w-full sm:w-auto transition-all duration-300"
                >
                  View Our Projects
                  <ArrowRight className="w-5 h-5 ml-2.5" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Stats Row - Floating Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 sm:mt-24 w-full max-w-4xl">
            {[
              { label: "Projects Delivered", value: "50+" },
              { label: "Years Experience", value: "5+" },
              { label: "Client Satisfaction", value: "100%" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + (index * 0.1), ease: "easeOut" }}
                className="bg-white/5 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors cursor-default"
              >
                <div className="text-3xl sm:text-4xl font-bold text-accent mb-1 font-heading">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
