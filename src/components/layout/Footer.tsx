import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowRight, ChevronRight, Calculator } from "lucide-react";
import asmLogo from "@/assets/asm-logo-new.png";
import { Button } from "@/components/ui/button";

const services = [
  { name: "Residential Construction", href: "/services#residential" },
  { name: "Commercial Complexes", href: "/services#commercial" },
  { name: "Real Estate Development", href: "/services#realestate" },
  { name: "Renovation & Remodeling", href: "/services#renovation" },
  { name: "Turnkey Civil Projects", href: "/services#civil" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Company", href: "/about" },
  { name: "Our Portfolio", href: "/projects" },
  { name: "Contact Us", href: "/contact" },
  { name: "Cost Calculator", href: "/cost-calculator" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden font-body">
      {/* Premium Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark via-charcoal to-black z-0" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent z-10" />
      <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8 pr-0 lg:pr-12">
            <Link to="/" className="inline-block group">
              <img
                src={asmLogo}
                alt="ASM Construction"
                className="h-16 w-auto brightness-0 invert opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>
            <p className="text-white/60 text-lg leading-relaxed font-light">
              Crafting landmarks that stand the test of time. ASM Construction represents the gold standard in residential and commercial development across Central India.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" }
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-charcoal-dark hover:bg-accent hover:border-accent hover:scale-110 hover:shadow-[0_0_20px_rgba(180,140,50,0.4)] transition-all duration-300"
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-heading font-bold text-white mb-8 relative inline-block group">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full group-hover:w-full transition-all duration-500 ease-out" />
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-accent transition-all duration-300 flex items-center group -ml-2 p-2 rounded-lg hover:bg-white/5 hover:pl-4"
                  >
                    <ChevronRight className="w-4 h-4 text-accent/50 mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xl font-heading font-bold text-white mb-8 relative inline-block group">
              Expertise
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full group-hover:w-full transition-all duration-500 ease-out" />
            </h3>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-white/60 hover:text-accent transition-all duration-300 flex items-center group -ml-2 p-2 rounded-lg hover:bg-white/5 hover:pl-4"
                  >
                    <ChevronRight className="w-4 h-4 text-accent/50 mr-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-heading font-bold text-white mb-8 relative inline-block group">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-accent rounded-full group-hover:w-full transition-all duration-500 ease-out" />
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div className="space-y-1">
                  <p className="text-white/40 text-xs uppercase tracking-wider font-semibold">Headquarters</p>
                  <p className="text-white/80 leading-snug">Ujjain, Madhya Pradesh<br />Serving Pan India</p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div className="space-y-1">
                  <p className="text-white/40 text-xs uppercase tracking-wider font-semibold">Call Us Direct</p>
                  <a href="tel:+917724014274" className="block text-white/80 hover:text-accent transition-colors">+91 7724-014274</a>
                  <a href="tel:+917869067365" className="block text-white/80 hover:text-accent transition-colors">+91 78690-67365</a>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div className="space-y-1">
                  <p className="text-white/40 text-xs uppercase tracking-wider font-semibold">Email Us</p>
                  <a href="mailto:info@asmconstruction.in" className="block text-white/80 hover:text-accent transition-colors">info@asmconstruction.in</a>
                </div>
              </li>
            </ul>

            <div className="mt-8 pt-6 border-t border-white/10">
              <Link to="/contact">
                <Button className="w-full bg-accent hover:bg-accent/90 text-charcoal-dark font-bold rounded-lg py-6 shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all duration-300">
                  Request Consultation <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-white/40 font-light">
            © {currentYear} ASM Construction & Development. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/privacy-policy" className="text-sm text-white/40 hover:text-white transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">Privacy Policy</Link>
            <Link to="/terms" className="text-sm text-white/40 hover:text-white transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">Terms of Service</Link>
            <Link to="/sitemap" className="text-sm text-white/40 hover:text-white transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
