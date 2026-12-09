import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./components/SiteHeader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://plpraju.com"),
  alternates: {
    canonical: "/",
  },
  title: "Lakshmipathiraju Pericharla - Data Scientist Portfolio",
  description: "Data Scientist portfolio with projects, experience, and writing on continuous learning, certifications, and production analytics.",
  openGraph: {
    title: "Lakshmipathiraju Pericharla - Data Scientist",
    description: "Projects, experience, and writing on continuous learning, certifications, and production analytics.",
    type: "website",
    url: "https://plpraju.com",
    images: [
      {
        url: "https://plpraju.com/profile_portrait.svg?v=1",
        width: 400,
        height: 400,
        alt: "Lakshmipathiraju Pericharla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lakshmipathiraju Pericharla - Data Scientist",
    description: "Projects, experience, and writing on continuous learning, certifications, and production analytics.",
  },
  icons: {
    icon: '/plp-favicon.svg',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  other: {
    'cache-control': 'no-cache, no-store, must-revalidate',
    'pragma': 'no-cache',
    'expires': '0',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow, noimageindex" />
        <script
          dangerouslySetInnerHTML={{
            __html: "if(location.protocol==='http:')location.replace('https://'+location.host+location.pathname+location.search+location.hash);",
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
