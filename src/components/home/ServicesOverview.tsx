import { Home, Building2, Landmark, Paintbrush, HardHat, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import residentialImg from "@/assets/residential-building.jpg";
import commercialImg from "@/assets/commercial-building.jpg";
import realEstateImg from "@/assets/real-estate-development.jpg";
import renovationImg from "@/assets/renovation-interior.jpg";
import civilImg from "@/assets/civil-contracting.jpg";

const services = [
  {
    icon: Home,
    title: "Residential",
    description: "Crafting dream homes with precision and elegance.",
    image: residentialImg,
    href: "/services#residential",
  },
  {
    icon: Building2,
    title: "Commercial",
    description: "State-of-the-art spaces for business success.",
    image: commercialImg,
    href: "/services#commercial",
  },
  {
    icon: Landmark,
    title: "Real Estate",
    description: "Strategic developments that define communities.",
    image: realEstateImg,
    href: "/services#realestate",
  },
  {
    icon: Paintbrush,
    title: "Renovation",
    description: "Transforming spaces with modern luxury.",
    image: renovationImg,
    href: "/services#renovation",
  },
  {
    icon: HardHat,
    title: "Civil Works",
    description: "Robust infrastructure and engineering excellence.",
    image: civilImg,
    href: "/services#civil",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 -translate-y-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-accent/10 rounded-full border border-white/5 backdrop-blur-sm mb-6">
            <span className="text-accent text-sm font-medium tracking-wider uppercase">Our Expertise</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Complete Construction <span className="text-gradient-gold">Solutions</span>
          </h2>
          <p className="text-white/60 text-lg font-light leading-relaxed">
            From residential homes to commercial complexes, we offer comprehensive construction services tailored to your needs — all across India.
          </p>
        </motion.div>

        {/* Services Grid with Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="group relative h-full rounded-2xl overflow-hidden glass-card hover:border-accent/50 hover:shadow-2xl hover:shadow-gold/20 transition-all duration-500 bg-white/5 backdrop-blur-md">
                {/* Spotlight Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

                {/* Service Image */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <div className="absolute inset-0 bg-charcoal-dark/20 group-hover:bg-charcoal-dark/0 transition-colors duration-500 z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Floating Icon */}
                  <div className="absolute -bottom-6 right-6 w-12 h-12 bg-charcoal rounded-xl flex items-center justify-center border border-white/10 shadow-lg z-20 group-hover:bg-accent group-hover:text-charcoal-dark transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-accent group-hover:text-charcoal-dark transition-colors" />
                  </div>
                </div>

                <div className="p-6 pt-10 relative z-10">
                  <h3 className="text-2xl font-heading font-semibold text-white mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">{service.description}</p>
                  <Link to={service.href} className="inline-flex items-center text-accent text-sm font-medium hover:text-white transition-colors group/link">
                    Explore Service <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Link to="/services">
            <Button size="lg" className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-charcoal-dark font-medium px-8 py-6 rounded-full transition-all duration-300">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
