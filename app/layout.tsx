import type { Metadata } from "next";
import "@fontsource/reem-kufi/500.css";
import "@fontsource/reem-kufi/700.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Mirqat", description: "Learning management system demo" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
