import Script from "next/script";
import { LIVE_ORIGIN } from "@/data/homeData";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(LIVE_ORIGIN),
  title: "PCP Sikar | Top JEE & NEET Coaching in Sikar & Jaipur Since 2009",
  description:
    "PCP Sikar (Prince Career Pioneer) is a premier JEE & NEET coaching institute in Sikar and Jaipur since 2009. Known for NEET AIR-1, JEE Advanced toppers, 12-hour continuous doubt desks, disciplined campuses, and AC hostels.",
  keywords: [
    "pcp sikar",
    "prince career pioneer",
    "jee neet coaching sikar",
    "pcp sikar campus",
    "pcp sikar results",
    "pcp sikar hostel",
    "best neet coaching in sikar",
    "best jee coaching in sikar",
    "pcp jaipur",
  ],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    locale: "en",
    title: "PCP Sikar | Trusted JEE & NEET Coaching Institute in Sikar & Jaipur",
    description:
      "PCP Sikar is a leading JEE & NEET coaching institute in Sikar and Jaipur since 2009. Part of Prince Eduhub, known for disciplined campuses, expert faculty, hostels, and consistent top results.",
    type: "website",
    images: [{ url: "/images/uploads/pcp/Neet-2026.jpg" }],
  },
  icons: {
    icon: [{ url: "/images/uploads/pcp_logo.png", type: "image/png" }],
    apple: [{ url: "/images/uploads/pcp_logo.png" }],
  },
  other: {
    "content-language": "en",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top" className="font-sans">
        <Script id="force-light-theme" strategy="beforeInteractive">
          {`document.documentElement.classList.remove('dark');try{localStorage.theme='light';}catch(e){}`}
        </Script>
        {children}
        <Script
          src="https://app.coachingsinsikar.com/embed/chat.js"
          data-widget-id="a845ca04-2e3d-489f-bae2-c3409d763e6b"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
