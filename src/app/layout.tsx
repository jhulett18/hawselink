import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Hawselink — Turn Curiosity Into Clients With Interactive Quizzes",
  description:
    "Build lead-capture quizzes that qualify prospects and route them to the right service. Perfect for coaches, consultants, wellness pros, and real estate agents in South Florida. Free to start.",
  openGraph: {
    title: "Hawselink — Turn Curiosity Into Clients",
    description:
      "Interactive quizzes that qualify your leads before the first conversation. Built for solo operators and small service businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
