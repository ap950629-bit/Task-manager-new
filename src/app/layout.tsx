import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Equilibrium | Balance Your Work. Balance Your Mind.",
  description: "AI-Powered Productivity & Mental Wellness Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="bg-blob bg-blob-1"></div>
        <div className="bg-blob bg-blob-2"></div>
        <div className="bg-blob bg-blob-3"></div>
        {children}
      </body>
    </html>
  );
}
