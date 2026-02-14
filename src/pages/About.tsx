import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Target, Eye, Heart, Shield, Users, Award, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import founderImage from "@/assets/founder-portrait.jpg";
import teamImage from "@/assets/team-meeting.jpg";
import heroAboutImg from "@/assets/hero-about.jpg";

const values = [
  {
    icon: Shield,
    title: "Quality First",
    description: "We utilize only the finest materials to ensure safety, durability, and a premium finish in every project.",
  },
  {
    icon: Heart,
    title: "Client Centric",
    description: "Your satisfaction is our priority. We listen, understand, and deliver spaces that exceed expectations.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our experienced professionals leverage decades of collective expertise to bring your vision to life.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "A relentless commitment to excellence defines our identity and drives our success.",
  },
];

const achievements = [
  "50+ Projects Successfully Completed",
  "100+ Happy Families",
  "5+ Years of Excellence",
  "On-Time Delivery Record",
  "Zero Compromise on Quality",
  "Transparent Business Practices",
];

export default function About() {
  return (
    <Layout>
      <SEOHead
        title="About ASM Construction | Trusted Builders Across India"
        description="Learn about ASM Construction & Development, founded by Shadab Shaikh. 50+ projects delivered with quality and trust across India."
        keywords="about ASM Construction, Shadab Shaikh, construction company India, trusted builder"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About ASM Construction & Development",
          "description": "Founded by Shadab Shaikh, ASM Construction is a trusted construction company delivering quality projects across India."
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroAboutImg} alt="About ASM Construction" className="absolute inset-0 w-full h-full object-cover" />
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
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Our Legacy</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 md:mb-8 leading-tight">
              Building <span className="text-gradient-gold">Trust</span>, <br /> Creating <span className="text-gradient-gold">Landmarks</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/70 px-4 max-w-2xl mx-auto font-light leading-relaxed">
              India's trusted construction partner, renowned for unwavering quality, absolute transparency, and timely delivery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-charcoal relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="inline-flex items-center px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
                <span className="text-accent text-sm font-medium">Our Story</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                Started with Passion, <br /><span className="text-gradient-gold">Driven by Excellence</span>
              </h2>
              <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
                <p>
                  ASM Construction & Development began with a singular vision: to provide high-quality construction solutions that are both accessible and trustworthy. Today, we proudly operate across India, turning dreams into concrete reality.
                </p>
                <p>
                  Founded by <strong className="text-white">Shadab Shaikh</strong>, leveraging over 5 years of industry mastery, our company is built on strong foundations. Our key contractors — <strong className="text-accent">Akram Shaikh</strong> and <strong className="text-accent">Irfan Shaikh</strong> — bring personal dedication and expert oversight to every single project.
                </p>
                <p>
                  Our focus is simple yet profound: <strong className="text-white">Uncompromising quality materials, highly skilled craftsmanship, transparent pricing, and strict adherence to timelines.</strong> These are the pillars upon which ASM Construction stands tall.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <img
                  src={teamImage}
                  alt="ASM Construction Team"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-40" />
              </div>

              {/* Floating Stat Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-2xl shadow-gold/20 shadow-xl"
              >
                <div className="text-4xl sm:text-5xl font-heading font-bold text-accent mb-1">5+</div>
                <div className="text-sm font-medium text-white/90 uppercase tracking-widest">Years of Trust</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-charcoal-dark border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 md:p-10 hover-lift group relative overflow-hidden rounded-2xl border border-white/10 hover:border-accent/40 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4 group-hover:text-accent transition-colors">Our Mission</h3>
              <p className="text-white/70 leading-relaxed text-base md:text-lg relative z-10">
                To deliver construction solutions across India that stand as symbols of quality, safety, and trust. We empower every family to build their dream home without compromise.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card p-8 md:p-10 hover-lift group relative overflow-hidden rounded-2xl border border-white/10 hover:border-accent/40 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4 group-hover:text-accent transition-colors">Our Vision</h3>
              <p className="text-white/70 leading-relaxed text-base md:text-lg relative z-10">
                To become India's leading construction company, setting benchmarks in innovation, sustainability, and customer satisfaction. We strive to make every project a landmark.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 md:py-24 bg-charcoal relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
                <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10" />
                <img src={founderImage} alt="Shadab Shaikh - Founder" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" loading="lazy" />
              </div>
              {/* Decorative Gold Frame */}
              <div className="absolute -inset-4 border border-accent/30 rounded-[2rem] -z-10 translate-x-4 translate-y-4" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 order-1 lg:order-2"
            >
              <div className="inline-flex items-center px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
                <span className="text-accent text-sm font-medium">Leadership</span>
              </div>
              <div>
                <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-2">
                  Shadab Shaikh
                </h2>
                <p className="text-xl text-accent font-medium">Founder & Managing Director</p>
              </div>

              <div className="space-y-4 text-white/70 text-base md:text-lg leading-relaxed font-light">
                <p>
                  With over 5 years of specialized experience in the construction industry, Shadab Shaikh established ASM Construction & Development with a clear purpose: to build a company that India trusts.
                </p>
                <div className="relative pl-6 py-2">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-transparent rounded-full" />
                  <blockquote className="italic text-white text-lg md:text-xl font-heading">
                    "My dream is to build structures in India that stand tall for generations. Quality and trust — these are not just words, they are our foundation."
                  </blockquote>
                </div>
                <p>
                  Under his visionary leadership, ASM Construction has successfully delivered 50+ projects, ranging from residential complexes to commercial hubs and real estate developments.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-charcoal-dark border-t border-white/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center px-3 py-1 bg-white/5 rounded-full border border-white/10 mb-6">
              <span className="text-white/80 text-sm font-medium">Our Ethos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Values That <span className="text-gradient-gold">Drive Us</span>
            </h2>
            <p className="text-white/60 text-lg">
              These core principles guide every decision we make and every brick we lay.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 md:p-8 hover-lift group relative overflow-hidden rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-charcoal-dark transition-all duration-500 shadow-lg group-hover:shadow-gold/30">
                  <value.icon className="w-6 h-6 text-accent group-hover:text-charcoal-dark transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed relative z-10">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-b from-charcoal-dark to-black relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Our <span className="text-gradient-gold">Achievements</span>
            </h2>
            <p className="text-white/60 text-lg">
              Milestones that reflect our commitment to your dreams.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center space-x-4 bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 hover:border-accent/40 hover:bg-white/10 transition-all duration-300 group shadow-lg hover:shadow-gold/10"
              >
                <CheckCircle className="w-6 h-6 text-accent/50 group-hover:text-accent transition-all duration-300 shrink-0 group-hover:scale-110" />
                <span className="text-white/90 font-medium text-base md:text-lg group-hover:text-white transition-colors">{achievement}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
