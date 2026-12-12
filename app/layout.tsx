import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishtha Monga — Computer Science Engineer | PLM & Technology",
  description:
    "Portfolio of Nishtha Monga, a Computer Science and Engineering student at Chitkara University specializing in Siemens Teamcenter PLM.",
  keywords: [
    "Nishtha Monga",
    "Siemens Teamcenter",
    "PLM",
    "Computer Science",
    "Business Analysis",
    "Product Management",
    "Software Development",
  ],
  openGraph: {
    title: "Nishtha Monga — PLM & Technology",
    description:
      "Computer Science Engineer exploring PLM, product thinking and practical technology.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
