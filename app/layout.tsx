import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LightRays from "@/components/UI/LightRays";
import NavBar from "@/components/UI/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus event ",
  description: "An event management platform for bayero university students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NavBar />

        <div className=" absolute min-h-screen -z-10 inset-0 top-0"> <LightRays raysOrigin="top-center"
          raysColor="5dfeca"
          raysSpeed={1.0}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.01}
          className="custom-rays" /></div>
        <main> {children}</main>

      </body>
    </html>
  );
}
