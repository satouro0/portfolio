import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/projects";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.role} based in ${profile.city}, ${profile.country}. Python, Django REST Framework and Next.js.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
