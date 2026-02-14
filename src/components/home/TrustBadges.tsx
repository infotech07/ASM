import { Clock, Shield, Award, Globe, Wallet, Heart } from "lucide-react";
import { motion } from "framer-motion";

const badges = [
  { icon: Award, title: "5+ Years", subtitle: "of Experience" },
  { icon: Clock, title: "On-Time", subtitle: "Delivery" },
  { icon: Shield, title: "Quality", subtitle: "Materials" },
  { icon: Globe, title: "Pan India", subtitle: "Service" },
  { icon: Wallet, title: "Fair", subtitle: "Pricing" },
  { icon: Heart, title: "Client", subtitle: "Focus" },
];

export function TrustBadges() {
  return (
    <section className="py-10 bg-charcoal border-b border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card flex flex-col items-center text-center p-4 rounded-xl border border-white/5 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors shadow-[0_0_15px_rgba(180,140,50,0.1)] group-hover:shadow-[0_0_20px_rgba(180,140,50,0.3)]">
                <badge.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold text-white text-base mb-1">{badge.title}</h3>
              <p className="text-xs text-white/50">{badge.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
