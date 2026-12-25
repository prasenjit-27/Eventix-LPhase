import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ParticleRays from "../components/ParticleRays.jsx";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Eventix",
  description: "Collection of all the events you need",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        <Navbar/>
        <div style={{ width: "100%", height: "600px", position: "absolute" }}>
          <ParticleRays
            color="#ff4d3d"
            particleColor="#ff9270"
            angle={0}
            spread={1.5}
            particleCount={16500}
            sparkle={1}
            rippleStrength={1}
            intro
            intensity={1}
            length={1}
            originX={0.5}
            rayCount={12}
            particleSize={1}
            speed={1}
            hoverRadius={0.16}
            rippleSpeed={1}
            introDuration={1.6}
            lightMode={false}
          />
        </div>

        <main>{children}</main>
      </body>
    </html>
  );
}
