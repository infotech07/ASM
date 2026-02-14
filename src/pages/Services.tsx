import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Home, Building2, Landmark, Paintbrush, HardHat, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import residentialImg from "@/assets/residential-building.jpg";
import commercialImg from "@/assets/commercial-building.jpg";
import realEstateImg from "@/assets/real-estate-development.jpg";
import renovationImg from "@/assets/renovation-interior.jpg";
import civilImg from "@/assets/civil-contracting.jpg";
import heroServicesImg from "@/assets/hero-services.jpg";

const services = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Construction",
    tagline: "Building Your Dream Home",
    description: "Transforming your dream home into reality with ASM Construction. We blend modern architectural designs with traditional values to create perfect living spaces across India.",
    image: residentialImg,
    features: [
      "Custom Home Design & Planning",
      "2BHK, 3BHK & Luxury Villas",
      "Premium Quality Materials",
      "Modern Amenities & Fittings",
      "Earthquake Resistant Structure",
      "Vastu Compliant Designs",
      "Interior Design Consultation",
      "5-Year Structural Warranty",
    ],
    process: ["Site Survey", "Design Approval", "Foundation", "Structure", "Finishing", "Handover"],
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Construction",
    tagline: "Spaces for Business Growth",
    description: "State-of-the-art commercial spaces designed to elevate your business. From office complexes to showrooms, we construct landmarks that drive success.",
    image: commercialImg,
    features: [
      "Office Buildings & IT Parks",
      "Retail Spaces & Showrooms",
      "Warehouse & Industrial Units",
      "Modern Façade Design",
      "Fire Safety Compliance",
      "Smart Parking Solutions",
      "Energy Efficient Systems",
      "On-Time Project Delivery",
    ],
    process: ["Analysis", "Design Strategy", "Approvals", "Construction", "MEP Installation", "Handover"],
  },
  {
    id: "realestate",
    icon: Landmark,
    title: "Real Estate Development",
    tagline: "Strategic Property Development",
    description: "Creating value through strategic real estate development. From residential townships to commercial hubs, we offer comprehensive development solutions.",
    image: realEstateImg,
    features: [
      "Integrated Township Development",
      "Gated Residential Communities",
      "Commercial Complexes",
      "Land Development & Plotted Schemes",
      "Urban Infrastructure Planning",
      "Modern Amenities & Landscaping",
      "Legal Compliance & RERA Approvals",
      "High ROI Investment Opportunities",
    ],
    process: ["Acquisition", "Master Planning", "Approvals", "Development", "Marketing", "Sales"],
  },
  {
    id: "renovation",
    icon: Paintbrush,
    title: "Renovation & Remodeling",
    tagline: "Revitalize Your Space",
    description: "Transform existing structures with our modern renovation services. Whether it's a kitchen upgrade or a complete property overhaul, we breathe new life into your space.",
    image: renovationImg,
    features: [
      "Complete Home Restoration",
      "Kitchen & Bathroom Remodeling",
      "Structural Extensions",
      "Interior Design Upgrades",
      "Electrical & Plumbing Modernization",
      "Premium Flooring & Ceiling Work",
      "Exterior Painting & Finishing",
      "Smart Home Integration",
    ],
    process: ["Inspection", "Concept Design", "Material Selection", "Demolition", "Renovation", "Finishing"],
  },
  {
    id: "civil",
    icon: HardHat,
    title: "Civil Contracting",
    tagline: "Robust Infrastructure",
    description: "Professional civil works and infrastructure development ensuring quality, durability, and safety. Roads, drainage, and structural projects handled with expertise.",
    image: civilImg,
    features: [
      "Road & Highway Construction",
      "Advanced Drainage Systems",
      "Heavy Structural Works",
      "Deep Foundation & Basements",
      "Retaining Walls & Fencing",
      "Industrial Compound Walls",
      "Water Tanks & Reservoirs",
      "Comprehensive Site Development",
    ],
    process: ["Survey", "Engineering", "Approvals", "Execution", "Quality Control", "Handover"],
  },
];

export default function Services() {
  return (
    <Layout>
      <SEOHead
        title="Construction Services | ASM Construction & Development"
        description="Complete construction services - residential, commercial, real estate, renovation & civil contracting across India. Quality guaranteed."
        keywords="construction services India, residential construction, commercial building, renovation, civil contracting"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          "provider": {
            "@type": "LocalBusiness",
            "name": "ASM Construction & Development"
          },
          "serviceType": ["Residential Construction", "Commercial Construction", "Real Estate Development", "Renovation", "Civil Contracting"],
          "areaServed": "India"
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroServicesImg} alt="Our Services" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal/30 to-charcoal" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full mb-6 md:mb-8">
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Expertise</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 md:mb-8 leading-tight">
              Complete <span className="text-gradient-gold">Construction</span> <br /> Solutions
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/70 px-4 max-w-2xl mx-auto font-light leading-relaxed">
              From residential havens to commercial landmarks, we fulfill every construction need with unwavering quality and trust across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24 bg-charcoal relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-20 md:space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-10 md:gap-16 items-center scroll-mt-32 ${index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
              >
                {/* Image */}
                <div className={`relative group ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group-hover:border-accent/30 transition-all duration-700 relative z-10">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-500" />
                    {/* Gold Overlay Sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" />
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute -bottom-6 -right-6 bg-charcoal-light border border-white/10 p-4 md:p-6 rounded-2xl shadow-xl glass-panel group-hover:scale-110 transition-transform duration-500 z-20 hover:shadow-gold/20 hover:border-accent/30">
                    <service.icon className="w-8 h-8 md:w-10 md:h-10 text-accent" />
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-6 md:space-y-8 ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <div>
                    <div className="inline-flex items-center px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
                      <span className="text-accent text-xs md:text-sm font-medium uppercase tracking-wider">{service.tagline}</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                      {service.title.split(' ').map((word, i, arr) => (
                        <span key={i} className={i === arr.length - 1 ? "text-gradient-gold" : ""}>
                          {word}{" "}
                        </span>
                      ))}
                    </h2>
                    <p className="text-white/70 leading-relaxed text-base md:text-lg font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Features Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-3 group/item">
                        <CheckCircle className="w-5 h-5 text-accent/50 group-hover/item:text-accent transition-colors shrink-0 mt-0.5" />
                        <span className="text-sm md:text-base text-white/80 group-hover/item:text-white transition-colors">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Process Steps */}
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-xs md:text-sm text-white/40 uppercase tracking-widest mb-4">Process Workflow</p>
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {service.process.map((step, i) => (
                        <div
                          key={step}
                          className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5"
                        >
                          <span className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold">
                            {i + 1}
                          </span>
                          <span className="text-xs md:text-sm text-white/80">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <a
                      href={`https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I'm%20interested%20in%20${encodeURIComponent(service.title)}%20service.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-gold rounded-full px-8">
                        <Phone className="w-4 h-4 mr-2" />
                        Get Quote
                      </Button>
                    </a>
                    <Link to="/contact">
                      <Button size="lg" variant="outline" className="bg-transparent border-white/10 text-white hover:bg-white/5 rounded-full px-8 backdrop-blur-sm">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal-dark relative overflow-hidden">
        {/* Static Premium Background - Deep Charcoal with Gold Glow */}
        <div className="absolute inset-0 bg-charcoal-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZoLTJ2LTRoMnY0em0tNiA2aC0ydi00aDJ2NHptMC02aC0ydi00aDJ2NHptLTYgNmgtMnYtNGgydjR6bTAtNmgtMnYtNGgydjR6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6 drop-shadow-md">
              Ready to Start Your <span className="text-gradient-gold">Dream Project</span>?
            </h2>
            <p className="text-white/90 mb-8 text-lg font-medium max-w-2xl mx-auto">
              Contact us today for a complimentary consultation. We'll listen to your vision and provide the perfect construction solution.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-white/90 text-sm font-medium">
              <div className="bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 shadow-lg hover:scale-105 transition-transform hover:bg-white/10">
                <a href="tel:+917724014274" className="hover:text-accent transition-colors flex items-center gap-2 font-medium text-white/90">
                  <Phone className="w-4 h-4 text-accent" /> Akram Shaikh: +91 7724-014274
                </a>
              </div>
              <div className="bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 shadow-lg hover:scale-105 transition-transform hover:bg-white/10">
                <a href="tel:+917869067365" className="hover:text-accent transition-colors flex items-center gap-2 font-medium text-white/90">
                  <Phone className="w-4 h-4 text-accent" /> Irfan Shaikh: +91 78690-67365
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20need%20a%20consultation%20for%20my%20construction%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="bg-gradient-gold hover:bg-accent text-charcoal-dark px-10 rounded-full w-full sm:w-auto shadow-gold/20 hover:shadow-gold/40 shadow-xl hover:scale-105 transition-transform duration-300 font-bold">
                  <Phone className="w-5 h-5 mr-3" />
                  Free Consultation
                </Button>
              </a>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/5 hover:bg-white/10 text-white border-white/20 backdrop-blur-md px-10 rounded-full w-full sm:w-auto shadow-lg transition-all duration-300"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
