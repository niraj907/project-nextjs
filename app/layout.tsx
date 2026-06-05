import type { Metadata } from "next";
import { Martian_Mono, Schibsted_Grotesk, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/Navbar";
import { PostHogProvider } from "./providers";
import { PostHogPageView } from "./pageview";
import { Suspense } from "react";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEnent Project",
  description: "A New Nextjs Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", schibstedGrotesk.variable, martianMono.variable, "font-sans", geist.variable)}
    >
      <body className={`${schibstedGrotesk.variable} ${martianMono.variable}min-h-screen flex flex-col`}>
        <PostHogProvider>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <Navbar />

          <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
            <LightRays
              raysOrigin="top-center-offset"
              raysColor="#5dfeca"
              raysSpeed={0.5}
              lightSpread={0.5}
              rayLength={1.2}
              followMouse={true}
              mouseInfluence={0.02}
              noiseAmount={0.5}
              distortion={0.05}
              className="custom-rays"
              pulsating={false}
              fadeDistance={1}
              saturation={1}
            />

          </div>
          <main>
            {children}

          </main>
        </PostHogProvider>
      </body>
    </html>
  );
}
