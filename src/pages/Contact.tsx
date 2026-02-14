import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroContactImg from "@/assets/hero-contact.jpg";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Support",
    details: ["+91 7724-014274 (Akram)", "+91 78690-67365 (Irfan)"],
    action: "tel:+917724014274",
    linkText: "Call Now"
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@asmconstruction.in"],
    action: "mailto:info@asmconstruction.in",
    linkText: "Send Email"
  },
  {
    icon: MapPin,
    title: "Headquarters",
    details: ["ASM Construction, Ujjain", "Madhya Pradesh, India"],
    action: "https://maps.google.com/?q=ASM+Construction+Ujjain",
    linkText: "Get Directions"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: By Appointment"],
  },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_submissions").insert([
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email || null,
          subject: formData.subject || null,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setIsSubmitted(true);
      toast({
        title: "Message Sent Successfully! ✓",
        description: "Thank you for reaching out. Our team will contact you shortly.",
      });

      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Submission Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <SEOHead
        title="Contact ASM Construction | Get Free Consultation"
        description="Contact ASM Construction for premium construction services and free consultation. Call Akram Shaikh +91 7724-014274. Serving clients across India."
        keywords="contact ASM Construction, construction enquiry, builder contact India, Ujjain construction office"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact ASM Construction & Development",
          "description": "Get in touch with ASM Construction for premium construction services.",
          "telephone": "+91-7724014274",
          "email": "info@asmconstruction.in",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Ujjain",
            "addressRegion": "MP",
            "addressCountry": "IN"
          }
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden">
        <img src={heroContactImg} alt="Contact Us" className="absolute inset-0 w-full h-full object-cover" />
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
              <span className="text-accent text-sm font-medium tracking-wide uppercase">Get In Touch</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 md:mb-8 leading-tight">
              Contact <span className="text-gradient-gold">Us</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/70 px-4 max-w-2xl mx-auto font-light leading-relaxed">
              Ready to start your dream project? We are here to listen and build your vision with perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8 md:py-16 bg-gradient-to-b from-charcoal to-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-50" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="group bg-white/5 backdrop-blur-md border border-white/10 hover:border-accent/50 rounded-2xl p-6 md:p-8 text-center transition-all duration-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] h-full flex flex-col items-center hover:-translate-y-2">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-accent/20 to-transparent border border-accent/20 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="w-6 h-6 md:w-8 md:h-8 text-accent" />
                  </div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-white mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-6 flex-grow">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm text-white/60 font-light">
                        {detail}
                      </p>
                    ))}
                  </div>
                  {info.action && (
                    <a
                      href={info.action}
                      target={info.action.startsWith("http") ? "_blank" : undefined}
                      rel={info.action.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center text-accent text-sm font-medium hover:text-accent-light transition-colors mt-auto"
                    >
                      {info.linkText} <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-24 bg-charcoal relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-20" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8 md:mb-10">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                  Send Us a <span className="text-gradient-gold">Message</span>
                </h2>
                <p className="text-white/60 text-base md:text-lg font-light">
                  Fill out the form below and verify your interest. We usually respond within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-white/5 backdrop-blur-md border border-accent/30 rounded-2xl p-8 md:p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">Thank You!</h3>
                  <p className="text-white/60 mb-8 text-lg font-light">
                    Your message has been successfully submitted. Our team will get back to you shortly.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent hover:text-charcoal px-8"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white/80 text-sm font-medium">
                        Full Name <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-white/10 focus:border-accent/60 focus:bg-white/10 focus:ring-1 focus:ring-accent/60 text-white placeholder:text-white/20 h-14 rounded-xl transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white/80 text-sm font-medium">
                        Phone Number <span className="text-accent">*</span>
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-white/10 focus:border-accent/60 focus:bg-white/10 focus:ring-1 focus:ring-accent/60 text-white placeholder:text-white/20 h-14 rounded-xl transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white/80 text-sm font-medium">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-white/5 border-white/10 focus:border-accent/60 focus:bg-white/10 focus:ring-1 focus:ring-accent/60 text-white placeholder:text-white/20 h-14 rounded-xl transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-white/80 text-sm font-medium">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Project Enquiry"
                        value={formData.subject}
                        onChange={handleChange}
                        className="bg-white/5 border-white/10 focus:border-accent/60 focus:bg-white/10 focus:ring-1 focus:ring-accent/60 text-white placeholder:text-white/20 h-14 rounded-xl transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white/80 text-sm font-medium">
                      Message <span className="text-accent">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-white/5 border-white/10 focus:border-accent/60 focus:bg-white/10 focus:ring-1 focus:ring-accent/60 text-white placeholder:text-white/20 resize-none rounded-xl p-4 transition-all duration-300"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-12 rounded-lg shadow-gold"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}

              {/* WhatsApp CTA */}
              <div className="mt-8 p-6 bg-gradient-to-r from-green-900/20 to-green-800/20 rounded-xl border border-green-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-white text-lg">Prefer WhatsApp?</h4>
                    <p className="text-sm text-white/60">Chat directly with our team instantly.</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/917724014274?text=Hello%20ASM%20Construction%2C%20I%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none shadow-lg shadow-[#25D366]/20 font-bold px-6 py-6 rounded-xl hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat Now
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Right Side Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-3xl font-heading font-bold text-white mb-4">
                  Meet Our <span className="text-gradient-gold">Directors</span>
                </h2>
                <p className="text-white/60 text-base font-light">
                  Connect directly with our leadership team to ensure your project receives the highest level of attention and expertise.
                </p>
              </div>

              {/* Team Contact Cards */}
              <div className="grid gap-6">
                <div className="group bg-white/5 border border-white/10 hover:border-accent/40 rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-2xl font-bold text-accent">
                    AS
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="text-xl font-bold text-white mb-1">Akram Shaikh</h4>
                    <p className="text-sm text-accent mb-3 uppercase tracking-wider font-medium">Director & Contractor</p>
                    <a href="tel:+917724014274" className="inline-flex items-center space-x-2 text-white/80 hover:text-accent transition-colors bg-black/20 px-4 py-2 rounded-lg">
                      <Phone className="w-4 h-4" />
                      <span>+91 7724-014274</span>
                    </a>
                  </div>
                </div>

                <div className="group bg-white/5 border border-white/10 hover:border-accent/40 rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-2xl font-bold text-accent">
                    IS
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="text-xl font-bold text-white mb-1">Irfan Shaikh</h4>
                    <p className="text-sm text-accent mb-3 uppercase tracking-wider font-medium">Director & Contractor</p>
                    <a href="tel:+917869067365" className="inline-flex items-center space-x-2 text-white/80 hover:text-accent transition-colors bg-black/20 px-4 py-2 rounded-lg">
                      <Phone className="w-4 h-4" />
                      <span>+91 78690-67365</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
                <div className="aspect-[16/10] grayscale group-hover:grayscale-0 transition-all duration-700">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117752.45181747564!2d75.6899959!3d23.1793013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637469de00ff23%3A0x7f47ab7b9d77e0ab!2sUjjain%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="ASM Construction - Ujjain Location"
                    className="w-full h-full"
                  />
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-black/80 backdrop-blur-md p-4 flex items-center border-t border-white/10">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mr-3" />
                  <div>
                    <span className="text-xs text-white/40 block uppercase tracking-wider">Head Office</span>
                    <span className="text-sm text-white font-medium">Ujjain, Madhya Pradesh — All India Operations</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
