import { ArrowRight, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function ProjectsPreview() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["featured-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("featured", true)
        .limit(3);

      if (error) throw error;
      return data;
    },
  });

  const projectImages = [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
  ];

  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-accent/10 rounded-full border border-white/5 backdrop-blur-sm mb-6">
            <span className="text-accent text-sm font-medium tracking-wide uppercase">Our Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="text-white/60 text-lg font-light leading-relaxed">
            Explore our portfolio of successfully completed residential and commercial projects across India.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden glass-card h-[400px] animate-pulse bg-white/5" />
            ))
            : (projects && projects.length > 0 ? projects : Array.from({ length: 3 }).map((_, i) => ({
              id: i,
              name: ["Luxury Villa", "Corporate Tower", "Modern Apartments"][i],
              location: ["Ujjain, MP", "Indore, MP", "Bhopal, MP"][i],
              description: "A premium development featuring state-of-the-art amenities and sustainable design.",
              type: ["Residential", "Commercial", "Residential"][i],
              image_url: null
            }))).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="group relative h-full rounded-2xl overflow-hidden cursor-pointer">
                  {/* Image Layer */}
                  <div className="absolute inset-0">
                    <img
                      src={project.image_url || projectImages[index % projectImages.length]}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-charcoal-dark/40 group-hover:bg-charcoal-dark/20 transition-colors duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal-dark/50 to-transparent opacity-80" />
                  </div>

                  {/* Content Overlay */}
                  <div className="relative h-full flex flex-col justify-end p-6 md:p-8 z-10">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="inline-block px-3 py-1 bg-accent text-charcoal-dark text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                        {project.type}
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-white mb-2">{project.name}</h3>
                      <div className="flex items-center text-white/70 text-sm mb-4">
                        <MapPin className="w-4 h-4 mr-1 text-accent" />
                        {project.location}
                      </div>
                      <div className="max-h-0 group-hover:max-h-40 transition-all duration-700 ease-out overflow-hidden opacity-0 group-hover:opacity-100">
                        <p className="text-white/80 text-sm mb-4 line-clamp-2 leading-relaxed">{project.description}</p>
                        <span className="text-accent text-sm font-medium flex items-center mb-2">
                          View Details <ArrowRight className="w-4 h-4 ml-2" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Gold Border Reveal */}
                  <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
                </div>
              </motion.div>
            ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link to="/projects">
            <Button size="lg" className="bg-white text-charcoal-dark hover:bg-accent hover:text-charcoal-dark font-bold rounded-full px-10 py-7 text-lg shadow-lg hover:shadow-gold transition-all duration-300">
              View All Projects
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section >
  );
}
