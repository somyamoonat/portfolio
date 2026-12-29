import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/content/profile";
import { EditorialGridBackground } from "@/components/ui/EditorialGridBackground";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "Cambria", "Times New Roman", "serif"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  fallback: [
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "sans-serif",
  ],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Monaco",
    "Consolas",
    "monospace",
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${profileData.personal.domain}`),
  alternates: {
    canonical: `https://${profileData.personal.domain}`,
  },
  title: {
    default: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
    template: `%s — ${profileData.personal.name}`,
  },
  description: profileData.personal.statement,
  keywords: [
    profileData.personal.name,
    "Full-Stack Developer",
    "Machine Learning Engineer",
    "Next.js",
    "TypeScript",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: profileData.personal.name, url: `https://${profileData.personal.domain}` }],
  creator: profileData.personal.name,
  openGraph: {
    title: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
    description: profileData.personal.statement,
    url: `https://${profileData.personal.domain}`,
    siteName: profileData.personal.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profileData.personal.name} — CS Undergrad · Full-Stack & ML Systems`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
    description: profileData.personal.statement,
    creator: "@somyamoonat",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    google: "8AzVwXMll4jfPqMdsaNhccSjdXHIFywUskFskDwMUIA",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `https://${profileData.personal.domain}/#profilepage`,
      url: `https://${profileData.personal.domain}`,
      name: `${profileData.personal.name} — ${profileData.personal.primaryRole}`,
      isPartOf: {
        "@type": "WebSite",
        "@id": `https://${profileData.personal.domain}/#website`,
      },
      mainEntity: {
        "@id": `https://${profileData.personal.domain}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `https://${profileData.personal.domain}/#person`,
      name: profileData.personal.name,
      givenName: "Somya",
      familyName: "Moonat",
      alternateName: ["Somya", "Moonat Somya"],
      url: `https://${profileData.personal.domain}`,
      jobTitle: profileData.personal.primaryRole,
      description: profileData.personal.statement,
      image: `https://${profileData.personal.domain}/og-image.png`,
      email: `mailto:${profileData.contact.email}`,
      mainEntityOfPage: `https://${profileData.personal.domain}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
      sameAs: [
        profileData.socials.github?.url,
        profileData.socials.linkedin?.url,
        profileData.socials.x?.url,
        profileData.socials.leetcode?.url,
        profileData.socials.codeforces?.url,
        profileData.socials.codechef?.url,
      ].filter(Boolean),
      knowsAbout: profileData.skills.flatMap((s) => s.skills),
      alumniOf: profileData.education.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.institution,
      })),
    },
    {
      "@type": "WebSite",
      "@id": `https://${profileData.personal.domain}/#website`,
      name: profileData.personal.name,
      alternateName: `${profileData.personal.name} Portfolio`,
      url: `https://${profileData.personal.domain}`,
      description: profileData.personal.statement,
      publisher: {
        "@id": `https://${profileData.personal.domain}/#person`,
      },
      author: {
        "@id": `https://${profileData.personal.domain}/#person`,
      },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>
      <body className="relative min-h-full flex flex-col bg-canvas text-text-primary antialiased font-sans">
        <EditorialGridBackground />
        <div className="film-grain" aria-hidden="true" />
        <div className="relative z-10 min-h-full flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
