import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Building2, Home, Calendar, ArrowRight, Phone, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ImageLightbox } from "@/components/ImageLightbox";
import residentialImg from "@/assets/residential-building.jpg";
import commercialImg from "@/assets/commercial-building.jpg";
import realEstateImg from "@/assets/real-estate-development.jpg";
import renovationImg from "@/assets/renovation-interior.jpg";
import civilImg from "@/assets/civil-contracting.jpg";
import heroProjectsImg from "@/assets/hero-projects.jpg";

const projects = [
  {
    id: 1, name: "Shree Residency", type: "Residential", location: "Freeganj, Ujjain",
    status: "Completed", year: "2024", image: residentialImg,
    description: "Premium 3BHK apartments featuring modern amenities, lush landscaped gardens, and advanced 24/7 security systems.",
    units: "24 Luxury Units", area: "1200-1500 sq.ft",
  },
  {
    id: 2, name: "Mahakal Plaza", type: "Commercial", location: "Tower Chowk, Ujjain",
    status: "Completed", year: "2023", image: commercialImg,
    description: "A landmark commercial complex designed for success, offering premium retail spaces and modern corporate offices.",
    units: "32 Premium Shops", area: "25,000 sq.ft",
  },
  {
    id: 3, name: "Green View Villas", type: "Residential", location: "Nanakheda, Ujjain",
    status: "Ongoing", year: "2025", image: realEstateImg,
    description: "Exclusive luxury villas offering privacy, modern architecture, and serene green surroundings.",
    units: "18 Exclusive Villas", area: "1500-2500 sq.ft",
  },
  {
    id: 4, name: "Krishna Heights", type: "Residential", location: "Dewas Road, Ujjain",
    status: "Completed", year: "2023", image: residentialImg,
    description: "Thoughtfully designed 2BHK and 3BHK apartments providing a perfect blend of comfort and affordability.",
    units: "48 Modern Flats", area: "900-1200 sq.ft",
  },
  {
    id: 5, name: "Business Hub", type: "Commercial", location: "Indore Road, Ujjain",
    status: "Ongoing", year: "2025", image: commercialImg,
    description: "Next-gen business center featuring smart co-working spaces and high-tech corporate infrastructure.",
    units: "15 Corporate Offices", area: "18,000 sq.ft",
  },
  {
    id: 6, name: "Sunshine Apartments", type: "Residential", location: "Mahakal Marg, Ujjain",
    status: "Completed", year: "2022", image: residentialImg,
    description: "Vastu-compliant homes located near Mahakal Temple, offering a spiritual and peaceful living environment.",
    units: "36 Serene Flats", area: "1000-1400 sq.ft",
  },
  {
    id: 7, name: "Royal Renovation", type: "Renovation", location: "Indore, MP",
    status: "Completed", year: "2024", image: renovationImg,
    description: "A heritage property meticulously restored and transformed into ultra-modern luxury apartments.",
    units: "12 Heritage Units", area: "15,000 sq.ft",
  },
  {
    id: 8, name: "Highway Infrastructure", type: "Civil", location: "Ujjain-Indore Highway",
    status: "Ongoing", year: "2025", image: civilImg,
    description: "Major highway infrastructure development including road construction and advanced drainage systems.",
    units: "5 KM Corridor", area: "Highway Project",
  },
];

const filters = ["All", "Residential", "Commercial", "Renovation", "Civil"];
const statusFilters = ["All Status", "Completed", "Ongoing"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredProjects = projects.filter((project) => {
    const typeMatch = activeFilter === "All" || project.type === activeFilter;
    const statusMatch = statusFilter === "All Status" || project.status === statusFilter;
    return typeMatch && statusMatch;
  });

  const lightboxImages = filteredProjects.map((p) => ({ src: p.image, alt: p.name }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <Layout>
      <SEOHead
        title="Our Projects | ASM Construction & Development"
        description="Explore 50+ completed and ongoing construction projects across India. Residential, commercial, renovation and civil works."
        keywords="construction projects India, residential projects, commercial buildings, ASM Construction projects"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "ASM Construction Projects",
          "description": "Portfolio of residential and commercial construction projects by ASM Construction."
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroProjectsImg} alt="Our Projects" className="absolute inset-0 w-full h-full object-cover" />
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
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Our Portfolio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 md:mb-8 leading-tight">
              Our <span className="text-gradient-gold">Projects</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/70 px-4 max-w-2xl mx-auto font-light leading-relaxed">
              Explore our portfolio of successfully completed and ongoing residential, commercial, renovation, and civil projects across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 md:py-12 bg-charcoal-light border-y border-white/5 relative overflow-hidden">
        {/* Shine effect */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-30" />

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center divide-x divide-white/5">
            {[
              { value: "50+", label: "Projects Completed" },
              { value: "100+", label: "Happy Families" },
              { value: "5L+", label: "Sq.Ft Delivered" },
              { value: "5+", label: "Years Experience" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="px-2"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gradient-gold mb-2">{stat.value}</div>
                <div className="text-xs sm:text-sm text-white/60 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24 bg-charcoal relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex flex-wrap justify-center gap-2">
              <span className="flex items-center text-white/40 text-sm mr-2">
                <Filter className="w-4 h-4 mr-2" /> Filter By:
              </span>
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border backdrop-blur-md ${activeFilter === filter
                    ? "bg-accent text-charcoal-dark border-accent shadow-[0_0_20px_rgba(234,179,8,0.4)] scale-105 font-bold"
                    : "bg-white/5 border-white/10 text-white/60 hover:border-accent/40 hover:text-white"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {statusFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 border ${statusFilter === filter
                    ? "bg-white/10 border-white/30 text-white"
                    : "bg-transparent border-transparent text-white/40 hover:text-white"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-gold/10 h-full flex flex-col hover:-translate-y-2">
                    {/* Image Container */}
                    <div
                      className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                      onClick={() => openLightbox(index)}
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                      {/* Hover Search Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-charcoal/40 backdrop-blur-[2px] scale-90 group-hover:scale-100">
                        <div className="w-16 h-16 rounded-full bg-accent/90 border border-white/20 flex items-center justify-center backdrop-blur-md shadow-2xl hover:scale-110 transition-transform text-charcoal-dark">
                          <Search className="w-8 h-8" />
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-xl shadow-lg border ${project.status === "Completed"
                            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                            : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] uppercase tracking-wider text-white/50">
                          {project.type}
                        </div>
                        <span className="flex items-center text-xs text-accent">
                          <Calendar className="w-3 h-3 mr-1" /> {project.year}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-2 group-hover:text-accent transition-colors">
                        {project.name}
                      </h3>

                      <div className="flex items-center text-sm text-white/60 mb-4">
                        <MapPin className="w-4 h-4 mr-1.5 text-accent/80 shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>

                      <p className="text-sm text-white/50 mb-6 flex-grow leading-relaxed line-clamp-2">
                        {project.description}
                      </p>

                      <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
                        <span className="text-xs font-medium text-white/80 bg-white/5 px-3 py-1 rounded-full">
                          {project.units}
                        </span>
                        <span className="text-xs font-medium text-white/40">
                          {project.area}
                        </span>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="p-4 bg-black/20 border-t border-white/5">
                      <a
                        href={`https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I'm%20interested%20in%20${encodeURIComponent(project.name)}%20project.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium rounded-lg">
                          Enquire Details
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </a >
                    </div >
                  </div >
                </motion.div >
              ))}
            </AnimatePresence >
          </motion.div >

          {
            filteredProjects.length === 0 && (
              <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/[0.02]">
                <Search className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <p className="text-white/40 text-lg">No projects found matching your filters.</p>
                <Button
                  variant="link"
                  className="text-accent mt-2"
                  onClick={() => { setActiveFilter("All"); setStatusFilter("All Status"); }}
                >
                  Clear Filters
                </Button>
              </div>
            )
          }
        </div >
      </section >

      {/* CTA */}
      < section className="py-20 bg-gradient-to-t from-black to-charcoal relative" >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Start Your <span className="text-gradient-gold">Dream Project</span>
          </h2>
          <p className="text-white/60 mb-8 max-w-2xl mx-auto text-lg">
            Contact us today to discuss your vision and let us build it with perfection.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20want%20to%20discuss%20a%20new%20project."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-gold px-8 rounded-full">
                <Phone className="w-5 h-5 mr-2" />
                Start Consultation
              </Button>
            </a>
          </div>
        </div>
      </section >

      {/* Lightbox */}
      < ImageLightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((i) => (i + 1) % lightboxImages.length)}
        onPrev={() => setLightboxIndex((i) => (i - 1 + lightboxImages.length) % lightboxImages.length)}
      />
    </Layout >
  );
}
