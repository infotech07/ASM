import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import heroAboutImg from "@/assets/hero-about.jpg";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <SEOHead
        title="Privacy Policy | ASM Construction & Development"
        description="Privacy policy for ASM Construction & Development. Learn how we protect your data."
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 md:pt-48 md:pb-20 overflow-hidden">
        <img src={heroAboutImg} alt="Privacy Policy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
              Privacy Policy
            </h1>
            <p className="text-white/70 text-sm md:text-base">Last updated: January 2026</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 md:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection>
            <div className="prose prose-lg max-w-none text-foreground">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-6">
                ASM Construction & Development ("hum", "hamari company") puri India mein operate karti hai.
                Jab aap hamari website use karte hain ya hamare saath contact karte hain, hum kuch personal information collect karte hain:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Naam aur contact details (phone number, email address)</li>
                <li>Property/project location details</li>
                <li>Service requirements aur preferences</li>
                <li>Chatbot conversations aur inquiries</li>
                <li>Website usage data (cookies, IP address)</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-6">
                Aapki information ka use hum sirf legitimate business purposes ke liye karte hain:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Aapke inquiries aur quote requests ka response dena</li>
                <li>Site visits schedule karna aur project consultation dena</li>
                <li>Construction services deliver karna</li>
                <li>Project updates aur important notifications bhejna</li>
                <li>Customer service improve karna</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">3. Information Sharing</h2>
              <p className="text-muted-foreground mb-6">
                Hum aapki personal information third parties ko sell nahi karte. Information share hoti hai sirf:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Hamare trusted contractors aur partners ke saath jo project complete karne mein help karte hain</li>
                <li>Legal requirements fulfill karne ke liye</li>
                <li>Aapki explicit consent ke saath</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
              <p className="text-muted-foreground mb-6">
                Hum aapki information protect karne ke liye industry-standard security measures use karte hain.
                Hamara data securely encrypted servers par stored hota hai.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">5. Your Rights</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Apni personal information access karna</li>
                <li>Information correct ya update karna</li>
                <li>Information delete karwana ("right to be forgotten")</li>
                <li>Marketing communications se opt-out karna</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Us</h2>
              <div className="bg-secondary p-6 rounded-lg">
                <p className="text-foreground font-semibold">ASM Construction & Development</p>
                <p className="text-muted-foreground">All India Operations</p>
                <p className="text-muted-foreground">Akram Shaikh: +91 7724-014274</p>
                <p className="text-muted-foreground">Irfan Shaikh: +91 78690-67365</p>
                <p className="text-muted-foreground">Email: info@asmconstruction.in</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
