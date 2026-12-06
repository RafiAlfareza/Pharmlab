import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LabDataProvider } from "@/context/LabDataContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PHARMLAB – Virtual Pharmacy Laboratory",
  description:
    "Platform laboratorium farmasi virtual untuk mahasiswa farmasi Indonesia. Learn. Simulate. Experiment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-brand-bg text-brand-text">
        <AuthProvider>
          <LabDataProvider>{children}</LabDataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
