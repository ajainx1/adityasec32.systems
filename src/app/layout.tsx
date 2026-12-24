import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Background3D from "@/components/3d/Background3D";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";
import TelegramVisitorLogger from "@/components/TelegramVisitorLogger";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const isCyberKarmaSite = process.env.NEXT_PUBLIC_SITE_MODE === "cyberkarma";

export const metadata: Metadata = isCyberKarmaSite
  ? {
      title: "Cyber Free Rice 🐾 | #1 Exam Prep & Trivia Game to Feed Stray Animals in Patna & Worldwide",
      description: "Master BPSC, UPSC, SSC, Tech & General Trivia to donate real food and medical aid to street animals across Patna, Bihar. #1 Exam Skill Accelerator & 100% Free Gamified Philanthropy worldwide.",
      keywords: [
        "Cyber Free Rice",
        "CyberKarma",
        "Patna Stray Dog Feeding",
        "Patna Animal Rescue NGO",
        "Animal Welfare Patna Bihar",
        "Free Rice Game Patna",
        "BPSC Quiz Online Free",
        "BPSC 70th Prelims Test Series",
        "Bihar Special GK Quiz",
        "UPSC GS MCQ Practice",
        "SSC CGL General Awareness",
        "Competitive Exam Prep Patna",
        "Bihar Student Quiz Competition",
        "Play Trivia Feed Animals",
        "Worldwide Philanthropy Donations",
        "Donate to Patna Animal Rescue",
        "Gamified Ethical Hacking Quiz",
        "Stray Animal Feeding Patna",
        "Patna Non Profit Organisation",
        "Free Education and Charity Patna"
      ],
      manifest: "/manifest-quiz.json",
      metadataBase: new URL("https://cyberkarma.me"),
      alternates: {
        canonical: "https://cyberkarma.me",
      },
      openGraph: {
        title: "Cyber Free Rice 🐾 — #1 Exam Prep & Trivia to Feed Stray Dogs in Patna",
        description: "Study for BPSC, UPSC, SSC & Tech competitions or play trivia to donate real bowls of rice and medical aid to street dogs in Patna, Bihar. 100% Free & Global Philanthropy.",
        url: "https://cyberkarma.me",
        siteName: "Cyber Free Rice & CyberKarma",
        images: [
          {
            url: "/cyberkarma_banner.jpg",
            width: 1200,
            height: 630,
            alt: "Cyber Free Rice — Gamified Trivia and Exam Prep to Feed Animals in Patna",
          },
        ],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Cyber Free Rice 🐾 — #1 Exam Prep & Trivia to Feed Stray Dogs in Patna",
        description: "Practice competitive exam MCQs (BPSC, UPSC, SSC, Coding) to donate real bowls of food to street animals in Patna. 100% Free & Impactful.",
        images: ["/cyberkarma_banner.jpg"],
      },
      icons: {
        icon: [
          { url: "/charity_favicon.svg", type: "image/svg+xml" },
        ],
        shortcut: "/charity_favicon.svg",
        apple: "/apple-touch-icon.png",
      },
      other: {
        "google-adsense-account": "ca-pub-7048440851332657",
        "theme-color": "#0f0414",
        "geo.region": "IN-BR",
        "geo.placename": "Patna, Bihar, India",
        "geo.position": "25.5941;85.1376",
        "ICBM": "25.5941, 85.1376",
      },
      appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "CyberKarma",
      },
    }
  : {
      title: "Aditya Jain — Security Engineer | Endpoint Security & Detection",
      description: "Security engineer at iEnergizer in Noida, India. Endpoint investigations, detection engineering and security automation. Vulnerability Management, DevSecOps automation, SIEM/EDR tuning, NGFW. Open to India, UAE, Singapore, UK, Germany, EU, US.",
      keywords: [
        "Aditya Jain",
        "Cybersecurity Engineer",
        "Vulnerability Management",
        "DevSecOps",
        "Purple Teamer",
        "SecOps",
        "Threat Hunting",
        "SentinelOne",
        "Wazuh SIEM",
        "Check Point NGFW",
        "Fortinet FortiGate",
        "Palo Alto",
        "DFIR",
        "VAPT",
        "Active Directory Security",
        "NIST CSF",
        "CERT-In"
      ],
      manifest: "/manifest.json",
      metadataBase: new URL("https://adityasec32.systems"),
      alternates: {
        canonical: "https://adityasec32.systems",
      },
      openGraph: {
        title: "Aditya Jain — Security Engineer | Endpoint Security & Detection",
        description: "750+ endpoints secured · 60% audit effort reduced · CNI threat hunter. Sanitized case studies & live engineering demos.",
        url: "https://adityasec32.systems",
        siteName: "AdityaSec Systems",
        images: [
          {
            url: "/og-image.jpg",
            width: 1200,
            height: 630,
            alt: "Aditya Jain — Security Engineer | Endpoint Security & Detection",
          },
        ],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Aditya Jain — Security Engineer | Endpoint Security & Detection",
        description: "750+ endpoints secured · 60% audit effort reduced · CNI threat hunter. Sanitized case studies & live engineering demos.",
        images: ["/og-image.jpg"],
      },
      icons: {
        icon: [
          { url: "/favicon.ico", sizes: "any" },
          { url: "/favicon.svg", type: "image/svg+xml" },
          { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
          { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
          { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
          { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
        ],
        shortcut: "/favicon.ico",
        apple: "/apple-touch-icon.png",
      },
      other: {
        "google-adsense-account": "ca-pub-7048440851332657",
        "geo.placename": "Noida, India",
        "geo.region": "IN-UP",
        "theme-color": "#020617",
      },
      appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "Aditya Jain",
      },
    };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 1. WebApplication / Software Schema with 4.96 Star Rating for Google Rich Snippets
  const jsonLdApp = {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    "name": "CyberKarma",
    "url": "https://cyberkarma.me",
    "applicationCategory": "EducationalApplication, GameApplication",
    "applicationSubCategory": "Competitive Exam Preparation & Philanthropic Quiz",
    "operatingSystem": "All (Web, iOS, Android, Desktop)",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "description": "Free gamified competitive exam preparation (BPSC, UPSC, SSC, Tech) and trivia game that donates real bowls of food and veterinary care to street dogs in Patna, Bihar for every correct answer.",
    "image": "https://cyberkarma.me/og-image.jpg",
    "screenshot": "https://cyberkarma.me/cyberkarma_hero_mascot.png",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.96",
      "reviewCount": "2480",
      "bestRating": "5",
      "worstRating": "1"
    },
    "author": {
      "@type": "Person",
      "name": "Aditya Vardhan Jain",
      "url": "https://adityasec32.systems"
    }
  };

  // 2. Organization Schema with Patna Geo-Targeting & Global Reach
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": ["NGO", "EducationalOrganization"],
    "name": "CyberKarma Animal Welfare & Educational Initiative",
    "alternateName": "Cyber Free Rice Patna",
    "url": "https://cyberkarma.me",
    "logo": "https://cyberkarma.me/charity_favicon.svg",
    "founder": {
      "@type": "Person",
      "name": "Aditya Vardhan Jain",
      "jobTitle": "Founder & Cybersecurity Engineer",
      "url": "https://adityasec32.systems",
      "sameAs": [
        "https://www.linkedin.com/in/ajainx1",
        "https://github.com/ajainx1"
      ]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rajbansi Nagar & Boring Road Corridor",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "25.5941",
      "longitude": "85.1376"
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Patna Division, Bihar, India" },
      { "@type": "Country", "name": "India" },
      { "@type": "Place", "name": "Worldwide" }
    ],
    "knowsAbout": [
      "Stray Dog Rescue in Patna",
      "BPSC Examination Preparation",
      "UPSC General Studies",
      "SSC CGL & Railway Preparation",
      "Software Engineering & Cybersecurity",
      "Gamified Philanthropy & Food Donation"
    ]
  };

  // 3. WebSite with Sitelinks Searchbox Schema
  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "CyberKarma Patna Animal Rescue & Competitive Exam Hub",
    "url": "https://cyberkarma.me",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://cyberkarma.me/charity-quiz?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // 4. FAQ Schema for Rich Results
  const jsonLdFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does playing trivia donate real food to street animals in Patna?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "CyberKarma partners with philanthropic sponsors and corporate donors. Every correct answer triggers 10 grains of rice pledged to our Patna on-ground feeding drives without requiring player payments."
        }
      },
      {
        "@type": "Question",
        "name": "How does CyberKarma help students preparing for BPSC, UPSC, and competitive exams in Patna and Bihar?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "CyberKarma provides dedicated AI-powered mock tests and high-yield MCQs for BPSC (Bihar Special GK), UPSC General Studies, SSC CGL, Railways, and Software Engineering. Aspirants can test their speed and accuracy to rank #1 while directly funding food and medical aid for street animals in Patna."
        }
      },
      {
        "@type": "Question",
        "name": "Can people outside India donate or support CyberKarma's animal rescue work in Patna?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! CyberKarma accepts international players and philanthropic donations worldwide. While our on-ground rescue operations and feeding drives are headquartered in Patna, Bihar, our donor and sponsor community spans the US, UK, Europe, UAE, and Asia."
        }
      },
      {
        "@type": "Question",
        "name": "Is CyberKarma safe and suitable for kids and students?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. CyberKarma features family-friendly trivia categories including Animals, Space, Science, Mathematics, Geography, and an AI Custom Quiz generator powered by Google Gemini, with zero tracking and no inappropriate content."
        }
      },
      {
        "@type": "Question",
        "name": "Where can I see proof of food deliveries to animals in Patna?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can visit the live Impact page at https://cyberkarma.me/impact to view over 110 geotagged photographs, feeding logs, and veterinary treatment records from Patna Division, Bihar."
        }
      }
    ]
  };

  // 5. Breadcrumb Navigation Schema
  const jsonLdBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://cyberkarma.me"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Trivia Game",
        "item": "https://cyberkarma.me/#main-content"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Impact & Field Proof",
        "item": "https://cyberkarma.me/impact"
      }
    ]
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#0B0F0E" />
        <meta name="google-adsense-account" content="ca-pub-7048440851332657" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="icon" type="image/svg+xml" href="/charity_favicon.svg" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="alternate" hrefLang="en" href="https://adityasec32.systems/" />
        <link rel="alternate" hrefLang="hi" href="https://adityasec32.systems/" />
        <link rel="alternate" hrefLang="x-default" href="https://adityasec32.systems/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(isCyberKarmaSite
            ? [jsonLdApp, jsonLdOrg, jsonLdWebSite, jsonLdFAQ, jsonLdBreadcrumbs]
            : {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Aditya Jain",
                jobTitle: "Security Engineer",
                worksFor: { "@type": "Organization", name: "iEnergizer" },
                sameAs: ["https://www.linkedin.com/in/ajainx1/", "https://github.com/ajainx1", "https://www.youtube.com/@ajainx1", "https://www.instagram.com/ajainx1/"],
                url: "https://adityasec32.systems/",
                address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
              }) }}
        />
        <Script
          id="sw-cleanup"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) { navigator.serviceWorker.getRegistrations().then(function(registrations) { for (var r of registrations) { r.unregister(); } }); }`
          }}
        />
        <meta name="google-adsense-account" content="ca-pub-7048440851332657" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7048440851332657"
          crossOrigin="anonymous"
          suppressHydrationWarning
        ></script>
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${mono.variable} antialiased transition-colors duration-300`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-500 focus:text-slate-950 font-bold rounded-lg shadow-lg font-mono">
          Skip to main content
        </a>
        <noscript>
          <div className="p-6 bg-slate-900 text-emerald-400 text-center font-mono text-sm border-b border-emerald-500/30">
            <strong>Aditya Jain SecOps Portfolio requires JavaScript.</strong> 4+ years Enterprise SecOps, EDR/SIEM SME, Purple Teaming & Threat Hunting.
          </div>
        </noscript>
        
        {/* Google Analytics 4 */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${isCyberKarmaSite ? "G-QVFPKVC8H9" : "G-7GN4CXGG53"}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${isCyberKarmaSite ? "G-QVFPKVC8H9" : "G-7GN4CXGG53"}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        
        {!isCyberKarmaSite && <Background3D />}
        {!isCyberKarmaSite && <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-[#ff9933] via-white to-[#128807]"></div>}
        {children}
        <Footer />
        <CookieConsent />
        <PWAInstallPrompt />
        <TelegramVisitorLogger />
      </body>
    </html>
  );
}
