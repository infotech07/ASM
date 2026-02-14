import { Phone, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Dynamic Gold Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-700 via-yellow-600 to-amber-700 animate-shimmer bg-[length:200%_100%]" />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZoLTJ2LTRoMnY0em0tNiA2aC0ydi00aDJ2NHptMC02aC0ydi00aDJ2NHptLTYgNmgtMnYtNGgydjR6bTAtNmgtMnYtNGgydjR6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-block p-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 mb-8 shadow-2xl">
            <Home className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-3xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-md">
            Let's Build Something <br /><span className="italic font-serif">Extraordinary</span>
          </h2>

          <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-sm">
            Ready to start your construction journey? Contact ASM Construction today for a consultation that defines excellence.
          </p>

          {/* Detailed Contact Numbers */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 text-white font-medium">
            <div className="flex items-center gap-2 bg-black/20 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10 hover:bg-black/30 transition-colors">
              <Phone className="w-4 h-4" />
              <span>Akram Shaikh: +91 7724-014274</span>
            </div>
            <div className="flex items-center gap-2 bg-black/20 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10 hover:bg-black/30 transition-colors">
              <Phone className="w-4 h-4" />
              <span>Irfan Shaikh: +91 78690-67365</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <a
              href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%27m%20interested%20in%20your%20construction%20services."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-charcoal-dark hover:bg-black text-white px-10 py-8 text-xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full sm:w-auto rounded-full border border-white/10 hover:scale-105 active:scale-95">
                <Phone className="w-6 h-6 mr-3 text-accent" />
                Call Now
              </Button>
            </a>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md px-8 py-7 text-lg w-full sm:w-auto rounded-full transition-all duration-300"
              >
                Request a Quote
                <ArrowRight className="w-5 h-5 ml-3" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
