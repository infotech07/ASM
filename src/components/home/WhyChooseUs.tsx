import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import commercialImg from "@/assets/commercial-building.jpg";

const reasons = [
  {
    title: "On-Time Delivery",
    description: "We understand the importance of timely project completion and always meet our deadlines.",
  },
  {
    title: "Quality Materials",
    description: "We use only the finest construction materials to ensure durability and safety.",
  },
  {
    title: "Experienced Team",
    description: "Our skilled professionals bring years of expertise to every project.",
  },
  {
    title: "Transparent Pricing",
    description: "No hidden costs. We provide detailed estimates and stick to our quotes.",
  },
  {
    title: "Pan-India Operations",
    description: "We operate across India, bringing quality construction services everywhere.",
  },
  {
    title: "Client-Centric Approach",
    description: "Your satisfaction is our priority. We listen, adapt, and deliver excellence.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-charcoal-dark relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-1.5 bg-accent/10 rounded-full border border-white/5 backdrop-blur-sm mb-6">
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Your Trusted <span className="text-gradient-gold">Construction Partner</span>
            </h2>
            <p className="text-white/60 mb-10 text-lg font-light leading-relaxed">
              At ASM Construction & Development, we don't just build structures – we build relationships. Our commitment to quality, transparency, and client satisfaction sets us apart across India.
            </p>

            <div className="grid gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/5"
                >
                  <div className="mt-1 bg-accent/10 p-2 rounded-full">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg mb-1">{reason.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border-[8px] border-white/5 shadow-2xl relative z-10">
              <div className="absolute inset-0 bg-charcoal/20 z-10" />
              <img
                src={commercialImg}
                alt="Modern commercial construction by ASM"
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
              />
            </div>

            {/* Background Decor */}
            <div className="absolute inset-0 border-[40px] border-white/5 rounded-full blur-xl -z-10 scale-90 animate-pulse-gold opacity-30" />

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="absolute bottom-10 -left-10 bg-gradient-gold text-charcoal-dark p-8 rounded-full shadow-gold z-20 flex flex-col items-center justify-center text-center w-40 h-40 border-4 border-white/20 backdrop-blur-sm"
            >
              <div className="text-5xl font-bold font-heading mb-1">5+</div>
              <div className="text-xs font-semibold uppercase tracking-wider leading-tight">Years of<br />Excellence</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
