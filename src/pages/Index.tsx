import { Layout } from "@/components/layout/Layout";
import { SEOHead } from "@/components/SEOHead";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsOverview } from "@/components/home/StatsOverview";
import { AboutSnapshot } from "@/components/home/AboutSnapshot";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CTABanner } from "@/components/home/CTABanner";

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="ASM Construction & Development | Best Construction Company in India"
        description="Trusted construction company offering residential, commercial and real estate development services across India. Founded by Shadab Shaikh. Call +91 7724-014274."
        keywords="construction company India, best builder, residential construction, commercial construction, real estate developer, civil contractor, ASM Construction"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "ASM Construction & Development",
          "founder": "Shadab Shaikh",
          "description": "Premium construction & real estate development company offering residential, commercial and infrastructure projects across India.",
          "telephone": ["+91 7724-014274", "+91 78690-67365"],
          "url": "https://asmconstruction.in",
          "areaServed": "India",
          "priceRange": "$$",
          "sameAs": [],
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "India"
          }
        }}
      />
      <HeroSection />
      <StatsOverview />
      <AboutSnapshot />
      <ServicesOverview />
      <WhyChooseUs />
      <ProjectsPreview />
      <Testimonials />
      <CTABanner />
    </Layout>
  );
};

export default Index;
