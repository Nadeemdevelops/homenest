import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeNest Realty - Find Your Dream Home",
  description: "Browse top properties and find your dream home with HomeNest Realty.",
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
