import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Galaxy from "./components/Galaxy";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Focus Timer",
  description: "Timer galactique avec fond animé",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased text-white`}>
        {/* 🌌 Le fond Galaxy */}
        <div className="fixed inset-0 -z-10">
          <Galaxy
            mouseRepulsion={false}
            mouseInteraction={false}
            density={1.5}
            glowIntensity={0.4}
            saturation={1}
            hueShift={240}
            twinkleIntensity={1}
          />
        </div>

        {/* 🌟 Ton app au-dessus */}
        {children}
      </body>
    </html>
  );
}
