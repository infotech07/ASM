import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function Testimonials() {
  const { data: testimonials, isLoading } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("featured", true)
        .limit(3);

      if (error) throw error;
      return data;
    },
  });

  // Fallback data for preview/development if supabase is empty
  const fallbackTestimonials = [
    { id: 1, name: "Rahul Sharma", location: "Indore", rating: 5, content: "ASM Construction turned our dream home into reality. Their attention to detail and premium finishing is unmatched." },
    { id: 2, name: "Priya Patel", location: "Ujjain", rating: 5, content: "Professional, transparent, and timely. The team made the entire commercial renovation process smooth and hassle-free." },
    { id: 3, name: "Amit Verma", location: "Bhopal", rating: 5, content: "Excellent quality of materials and workmanship. Highly recommended for anyone looking for luxury construction." }
  ];

  const displayTestimonials = (testimonials && testimonials.length > 0) ? testimonials : fallbackTestimonials;

  return (
    <section className="py-24 bg-charcoal-dark relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />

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
            <span className="text-accent text-sm font-medium tracking-wide uppercase">Client Stories</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
          <p className="text-white/60 text-lg font-light leading-relaxed">
            Don't just take our word for it – hear from our satisfied clients across India.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card p-8 rounded-xl h-[300px] animate-pulse bg-white/5" />
            ))
            : displayTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-accent/30 hover:shadow-gold transition-all duration-300 h-full flex flex-col relative group">
                  <Quote className="w-10 h-10 text-accent/20 mb-6 group-hover:text-accent/40 transition-colors" />

                  {/* Rating */}
                  <div className="flex items-center mb-6">
                    {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent mr-1" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-white/80 italic mb-8 leading-relaxed flex-grow font-light">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center pt-6 border-t border-white/10">
                    <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center mr-4 shadow-lg text-charcoal-dark font-bold text-xl">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-white/50">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
