import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = () => {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "Apex & Partners Chartered Accountants",
    "alternateName": "Apex CA & Financial Partners",
    "description": "A premium Chartered Accountant firm providing elite tax consulting, GST advisory, corporate registration, auditing, compliance management, and comprehensive financial growth services.",
    "logo": "https://apex-partners-ca.com/assets/logo.png",
    "url": "https://apex-partners-ca.com",
    "telephone": "+91-22-5555-0199",
    "email": "contact@apex-partners.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "502-504 Fortune Financial Towers, Bandra Kurla Complex",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400051",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.0626,
      "longitude": 72.8429
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://linkedin.com/company/apex-partners-ca",
      "https://twitter.com/apex_partners_ca",
      "https://facebook.com/apex_partners_ca"
    ],
    "priceRange": "$$$"
  };

  return (
    <Helmet>
      {/* Basic Title & Meta Description */}
      <title>Apex & Partners | Chartered Accountants & Business Advisors</title>
      <meta 
        name="description" 
        content="Apex & Partners is an elite Chartered Accountant (CA) firm specializing in corporate audits, comprehensive tax advisory, GST filing, compliance, and custom financial planning." 
      />
      <meta 
        name="keywords" 
        content="Chartered Accountant, CA, Tax Consulting, Audit & Assurance, GST Filing, Financial Planning, Company Registration, Compliance Management, Business Advisory, Corporate Finance" 
      />
      <meta name="author" content="Apex & Partners" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph / Facebook Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://apex-partners-ca.com/" />
      <meta property="og:title" content="Apex & Partners | Trusted Chartered Accountants for Modern Enterprises" />
      <meta 
        property="og:description" 
        content="Experience premier financial advisory, taxation services, and independent audits tailored to accelerate corporate growth and ensure robust compliance." 
      />
      <meta property="og:image" content="https://apex-partners-ca.com/assets/og-cover.jpg" />

      {/* Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content="https://apex-partners-ca.com/" />
      <meta name="twitter:title" content="Apex & Partners | Trusted Chartered Accountants" />
      <meta 
        name="twitter:description" 
        content="Experience premier financial advisory, taxation services, and independent audits tailored to accelerate corporate growth." 
      />
      <meta name="twitter:image" content="https://apex-partners-ca.com/assets/og-cover.jpg" />

      {/* Canonical URL */}
      <link rel="canonical" href="https://apex-partners-ca.com/" />

      {/* Structured Schema Markup (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>
    </Helmet>
  );
};

export default SEO;
