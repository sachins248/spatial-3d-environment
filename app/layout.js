import { Inter } from "next/font/google";
import "./globals.css";
import TelemetryOverlay from "@/components/TelemetryOverlay";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Cine-Palette | The Semantic Color Explorer",
  description: "Explore the color grading of your favorite films.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TelemetryOverlay />
        {children}
      </body>
    </html>
  );
}
