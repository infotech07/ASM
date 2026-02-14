import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { motion } from "framer-motion";
import heroServicesImg from "@/assets/hero-services.jpg";

export default function Terms() {
  return (
    <Layout>
      <SEOHead
        title="Terms & Conditions | ASM Construction & Development"
        description="Terms and conditions for ASM Construction & Development services across India."
      />

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
        <img src={heroServicesImg} alt="Terms & Conditions" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
              Terms & Conditions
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
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-6">
                ASM Construction & Development ki website aur services use karke, aap in Terms & Conditions 
                se agree karte hain.
              </p>

              <h2 className="text-2xl font-bold text-foreground mb-4">2. Services Description</h2>
              <p className="text-muted-foreground mb-6">
                ASM Construction & Development puri India mein comprehensive construction services provide karti hai:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Residential construction (houses, villas, apartments)</li>
                <li>Commercial building construction</li>
                <li>Real estate development</li>
                <li>Renovation aur remodeling services</li>
                <li>Civil contracting aur infrastructure work</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">3. Quotations & Pricing</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Quotations 30 din tak valid rehte hain</li>
                <li>Prices material costs ke according change ho sakte hain</li>
                <li>Final pricing site visit ke baad confirm hoti hai</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">4. Payment Terms</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>Project commencement ke time booking amount required</li>
                <li>Stage-wise payments as per agreed milestones</li>
                <li>Final payment project completion par</li>
                <li>Payment modes: Bank transfer, cheque, UPI accepted</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">5. Quality Assurance</h2>
              <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
                <li>ISI marked materials use karte hain</li>
                <li>Regular quality inspections conduct karte hain</li>
                <li>All applicable building codes follow karte hain</li>
                <li>Post-construction support aur warranty provide karte hain</li>
              </ul>

              <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Information</h2>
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
