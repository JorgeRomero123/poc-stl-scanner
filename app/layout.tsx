import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dental STL File Validation",
  description: "AI-powered dental STL file analysis for manufacturing readiness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
