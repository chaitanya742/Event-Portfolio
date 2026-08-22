import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chaitanya Gupta — Event Strategist & Experience Builder",
  description:
    "Personal portfolio of Chaitanya Gupta — event strategist, experience builder and live events enthusiast.",
  metadataBase: new URL("https://example.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
