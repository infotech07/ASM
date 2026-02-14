import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  jsonLd?: Record<string, unknown>;
}

const defaultMeta = {
  title: "ASM Construction & Development | Best Construction Company in India",
  description:
    "Trusted construction company offering residential, commercial and real estate development services across India. Founded by Shadab Shaikh. Call +91 7724-014274.",
  keywords:
    "construction company in India, best builder, residential construction, commercial construction, real estate developer, civil contractor, ASM Construction",
  ogImage: "https://asmconstruction.in/og-image.jpg",
};

export function SEOHead({
  title,
  description,
  keywords,
  ogImage,
  ogType = "website",
  jsonLd,
}: SEOHeadProps) {
  const location = useLocation();
  const pageTitle = title || defaultMeta.title;
  const pageDescription = description || defaultMeta.description;
  const pageKeywords = keywords || defaultMeta.keywords;
  const pageOgImage = ogImage || defaultMeta.ogImage;

  useEffect(() => {
    // Title
    document.title = pageTitle;

    // Meta tags
    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", pageDescription);
    setMeta("keywords", pageKeywords);
    setMeta("og:title", pageTitle, "property");
    setMeta("og:description", pageDescription, "property");
    setMeta("og:type", ogType, "property");
    setMeta("og:image", pageOgImage, "property");
    setMeta("og:url", `https://asmconstruction.in${location.pathname}`, "property");
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", pageDescription);
    setMeta("twitter:image", pageOgImage);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `https://asmconstruction.in${location.pathname}`);

    // JSON-LD
    if (jsonLd) {
      const existingScript = document.querySelector('script[data-seo="page-jsonld"]');
      if (existingScript) existingScript.remove();
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "page-jsonld");
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const pageScript = document.querySelector('script[data-seo="page-jsonld"]');
      if (pageScript) pageScript.remove();
    };
  }, [pageTitle, pageDescription, pageKeywords, pageOgImage, ogType, location.pathname, jsonLd]);

  return null;
}
