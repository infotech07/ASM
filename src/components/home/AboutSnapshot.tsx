import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import teamImage from "@/assets/team-meeting.jpg";

export function AboutSnapshot() {
  return (
    <section className="py-20 md:py-24 bg-charcoal-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-gold/10">
              <div className="absolute inset-0 bg-accent/5 mix-blend-overlay z-10" />
              <img
                src={teamImage}
                alt="ASM Construction Team"
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-white/5 rounded-2xl -z-10 translate-x-4 translate-y-4" />

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 glass-card p-6 rounded-xl border border-white/10 shadow-gold z-20 hidden sm:block"
            >
              <div className="text-4xl font-heading font-bold text-gradient-gold mb-1">50+</div>
              <div className="text-sm font-medium text-white/80">Projects Completed</div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center px-4 py-1.5 bg-accent/10 rounded-full border border-white/5 backdrop-blur-sm">
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Our Legacy</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
              Building <span className="text-gradient-gold">Trust</span>,<br />
              Creating <span className="italic font-serif text-white/90">Landmarks</span>
            </h2>

            <div className="space-y-4 text-white/60 text-lg font-light leading-relaxed">
              <p>
                ASM Construction & Development isn't just about bricks and mortar; it's about crafting spaces that define lifestyles. Founded by <span className="text-white font-medium">Shadab Shaikh</span>, we represent the new era of construction in India.
              </p>

              <p>
                From luxury residences to commercial hubs, our commitment to <span className="text-accent">precision</span> and <span className="text-accent">transparency</span> remains unwavering.
              </p>
            </div>

            <div className="pt-4">
              <Link to="/about">
                <Button size="lg" className="bg-white text-charcoal-dark hover:bg-accent hover:text-charcoal-dark font-medium rounded-full px-8 py-6 transition-all duration-300 shadow-lg hover:shadow-gold">
                  Discover Our Story
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
