import React from 'react';
import CharityQuizClient from '@/components/charity/CharityQuizClient';
import RedirectClient from '@/components/RedirectClient';
import { ToastProvider } from '@/components/js/ToastContext';
import { Metadata } from 'next';

const isCyberKarmaSite = process.env.NEXT_PUBLIC_SITE_MODE === 'cyberkarma';

const cyberKarmaMetadata: Metadata = {
  title: 'Cyber Free Rice 🐾 — #1 Competitive Exam Prep & Free Trivia to Feed Stray Dogs in Patna | CyberKarma.me',
  description: 'Level up your skills to #1 in BPSC, UPSC, SSC, Tech & Science while donating real bowls of rice and vet care to stray dogs across Patna, Bihar. 100% Free AI Mock Tests, Worldwide Philanthropy & 110+ Verified Field Photos.',
  keywords: [
    'Cyber Free Rice',
    'CyberKarma',
    'Free Rice Game',
    'Play Trivia Feed Animals',
    'BPSC 70th Prelims Mock Test Free',
    'Bihar Special GK Quiz Online',
    'UPSC GS Prelims MCQ Practice',
    'SSC CGL Practice Quiz Patna',
    'Bihar Police Daroga SI Exam Quiz',
    'Free Cybersecurity Quiz Game',
    'Feed Stray Dogs Patna',
    'Play to Donate Rice',
    'Ethical Hacking Quiz',
    'Non-Profit Educational Game',
    'Stray Dog Rescue Bihar',
    'Patna Animal Welfare',
    'Patna Philanthropy and Feeding Drives',
    'Worldwide Animal Welfare Donations',
    'Global Charity Quiz Online',
    'Free Rice Trivia Online',
    'Gamified Philanthropy Patna',
    'Injured Stray Dog First Aid Patna'
  ],
  authors: [{ name: 'Aditya Jain', url: 'https://adityasec32.systems' }],
  creator: 'Aditya Jain',
  publisher: 'CyberKarma Philanthropy',
  openGraph: {
    title: 'Cyber Free Rice 🐾 — #1 Competitive Exam Prep & Free Trivia to Feed Stray Dogs',
    description: 'Prepare for BPSC, UPSC, SSC, and Tech competitions or play trivia to donate real bowls of rice and medical aid to street dogs in Patna, Bihar. 100% Free & Global Impact.',
    url: 'https://cyberkarma.me',
    siteName: 'CyberKarma • Cyber Free Rice',
    images: [
      {
        url: 'https://cyberkarma.me/cyberkarma_banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Cyber Free Rice & CyberKarma — Gamified Philanthropic Exam Prep & Trivia Platform in Patna',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyber Free Rice 🐾 — #1 Competitive Exam Prep & Free Trivia to Feed Stray Dogs',
    description: 'Level up your exam skills to #1 in BPSC, UPSC, SSC, Tech & Science to fund hot street animal meals in Patna. 100% Free & Worldwide Philanthropy.',
    images: ['https://cyberkarma.me/cyberkarma_banner.jpg'],
    creator: '@adityasec32',
  },
  alternates: {
    canonical: 'https://cyberkarma.me',
    languages: {
      'en': 'https://cyberkarma.me',
      'hi': 'https://cyberkarma.me/?lang=hi',
      'es': 'https://cyberkarma.me/?lang=es',
      'fr': 'https://cyberkarma.me/?lang=fr',
      'de': 'https://cyberkarma.me/?lang=de',
      'bn': 'https://cyberkarma.me/?lang=bn',
      'ta': 'https://cyberkarma.me/?lang=ta',
      'te': 'https://cyberkarma.me/?lang=te',
      'ja': 'https://cyberkarma.me/?lang=ja',
      'ar': 'https://cyberkarma.me/?lang=ar',
      'x-default': 'https://cyberkarma.me',
    },
  },
  other: {
    'geo.region': 'IN-BR',
    'geo.placename': 'Patna, Bihar, India',
    'geo.position': '25.5941;85.1376',
    'ICBM': '25.5941, 85.1376',
  },
  icons: {
    icon: [
      { url: '/charity_favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/charity_favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest-quiz.json',
};

export const metadata: Metadata = isCyberKarmaSite
  ? cyberKarmaMetadata
  : {
      title: 'Redirecting to CyberKarma | cyberkarma.me',
      description: 'CyberKarma has moved to its official portal at https://cyberkarma.me/.',
      alternates: {
        canonical: 'https://cyberkarma.me/',
      },
      robots: {
        index: false,
        follow: true,
      },
    };

const jsonLdWebApp = {
  "@context": "https://schema.org",
  "@type": ["WebApplication", "LearningResource"],
  "name": "Cyber Free Rice (CyberKarma)",
  "url": "https://cyberkarma.me",
  "applicationCategory": "EducationalApplication, GameApplication",
  "applicationSubCategory": "Competitive Exam Preparation & Philanthropic Quiz",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript. Requires HTML5.",
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "1437",
    "bestRating": "5",
    "worstRating": "1"
  },
  "description": "Gamified educational trivia and competitive exam preparation platform where correct answers in BPSC, UPSC, SSC, cybersecurity, and science generate real-world rice donations for stray dogs in Patna, Bihar.",
  "genre": ["Educational Game", "Trivia Game", "Charity Game", "Competitive Exam Preparation"],
  "author": {
    "@type": "Person",
    "name": "Aditya Jain",
    "url": "https://adityasec32.systems"
  }
};

const jsonLdExamResource = {
  "@context": "https://schema.org",
  "@type": "LearningResource",
  "name": "CyberKarma Competitive Exam & Skill Accelerator Hub",
  "description": "Interactive mock exams and topic quizzes for BPSC (Bihar Special GK), UPSC CSE Prelims, SSC CGL, Railways, and Software Engineering.",
  "learningResourceType": "Quiz, Assessment, Practice Test",
  "educationalLevel": "Competitive Examination & Higher Education",
  "assesses": "BPSC Bihar Special GK, Indian Polity, Modern History, General Science, Data Structures, Quantitative Aptitude",
  "provider": {
    "@type": "NGO",
    "name": "CyberKarma Philanthropy Patna",
    "url": "https://cyberkarma.me"
  }
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": ["NGO", "EducationalOrganization"],
  "name": "CyberKarma Philanthropy",
  "url": "https://cyberkarma.me",
  "logo": "https://cyberkarma.me/icon.svg",
  "description": "Decentralized ethical philanthropy and stray animal rescue initiative funding daily hot meals for street dogs across Patna Division, Bihar, supporting students worldwide.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rajbansi Nagar & Boring Road Corridor",
    "addressLocality": "Patna",
    "addressRegion": "Bihar",
    "postalCode": "800001",
    "addressCountry": "IN"
  },
  "location": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "25.5941",
      "longitude": "85.1376"
    }
  },
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Patna Division, Bihar, India" },
    { "@type": "Country", "name": "India" },
    { "@type": "Place", "name": "Worldwide" }
  ],
  "sameAs": [
    "https://adityasec32.systems",
    "https://github.com/ajainx1/cyberkarma.me"
  ]
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How does Cyber Free Rice feed real stray animals in Patna?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For every question you answer correctly on CyberKarma, 10 grains of rice are pledged. Our on-ground volunteers in Patna Division, Bihar purchase fresh rice, nutritional broth, and veterinary supplements to prepare and distribute warm feeding bowls directly to street animals."
      }
    },
    {
      "@type": "Question",
      "name": "How can students preparing for BPSC, UPSC, and SSC exams use CyberKarma?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Aspirants studying for BPSC (Bihar Special GK), UPSC General Studies, SSC CGL, Railways, and Software Engineering can practice high-yield MCQs directly on CyberKarma. You sharpen your speed and master key concepts to rank #1, while every correct answer feeds rescue animals across Patna."
      }
    },
    {
      "@type": "Question",
      "name": "Does CyberKarma accept international donations and support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! CyberKarma welcomes players and donors from across the globe. While our physical feeding patrols and animal rescue hospital drives are based in Patna, Bihar, we accept philanthropic support worldwide to scale our reach."
      }
    },
    {
      "@type": "Question",
      "name": "Is Cyber Free Rice 100% free to play?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! CyberKarma is 100% free with zero financial cost to users. There are no paywalls, hidden subscriptions, or personal capital requirements. Your time and knowledge generate the positive karmic impact."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I view verified field proof photos in Patna?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can visit our dedicated Real-World Impact Ledger at https://cyberkarma.me/impact to inspect over 110+ verified ground photos, sector timestamps, and geotagged drives across Patna (Rajbansi Nagar, Boring Road, Kankarbagh, Bailey Road, etc.)."
      }
    },
    {
      "@type": "Question",
      "name": "How does the Unlimited AI Quiz generator work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CyberKarma includes an intelligent multi-topic AI engine that generates limitless, custom-tailored quiz questions on any subject you choose—from BPSC Bihar History to Quantum Computing and Ancient Rome—complete with explanations for every answer."
      }
    }
  ]
};

const jsonLdBreadcrumb = {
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
      "name": "Cyber Free Rice Quiz",
      "item": "https://cyberkarma.me/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Field Proof Ledger",
      "item": "https://cyberkarma.me/impact"
    }
  ]
};

const jsonLdHowTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Feed Stray Animals for Free by Playing Online Trivia",
  "description": "Learn how playing trivia questions on CyberKarma generates free rice donations and medical care for street dogs in Patna, Bihar.",
  "totalTime": "PT2M",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Choose a Subject or AI Category",
      "text": "Select from BPSC Exam Prep, Cybersecurity, Wildlife Care, Space, Science, Math, Geography, or create a custom AI topic.",
      "url": "https://cyberkarma.me/"
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Answer Trivia Questions Correctly",
      "text": "Each correct answer pledges 10 grains of rice to the community animal welfare pool.",
      "url": "https://cyberkarma.me/"
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Accumulate Meals & Verify Field Delivery",
      "text": "Every 50 grains funds 1 full warm street meal. Inspect geotagged photo proof on the Impact Ledger.",
      "url": "https://cyberkarma.me/impact"
    }
  ]
};

const jsonLdSocialEvent = {
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Daily Street Dog Rescue & Feeding Drives in Patna",
  "startDate": "2026-08-01T17:00:00+05:30",
  "endDate": "2026-12-31T21:00:00+05:30",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "eventStatus": "https://schema.org/EventScheduled",
  "location": {
    "@type": "Place",
    "name": "Patna Division Corridors",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rajbansi Nagar & Boring Road",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800001",
      "addressCountry": "IN"
    }
  },
  "organizer": {
    "@type": "Organization",
    "name": "CyberKarma Philanthropy",
    "url": "https://cyberkarma.me"
  },
  "description": "Daily verified field feeding rounds and injured street animal medical aid funded by online trivia players across the globe."
};

export default function CharityQuizPage() {
  if (!isCyberKarmaSite) {
    return <RedirectClient targetUrl="https://cyberkarma.me/" label="CyberKarma" />;
  }

  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      jsonLdWebApp,
      jsonLdExamResource,
      jsonLdOrganization,
      jsonLdFaq,
      jsonLdBreadcrumb,
      jsonLdHowTo,
      jsonLdSocialEvent
    ]
  };

  return (
    <ToastProvider>
      <section style={{ display: 'contents' }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
        />
      </section>
      <CharityQuizClient />
    </ToastProvider>
  );
}
