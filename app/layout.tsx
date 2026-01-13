import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ali Haider - Web Developer | Full-Stack Developer",
  description: "Portfolio of Ali Haider - Web Developer and Full-Stack Developer specializing in MERN stack and WordPress. Based in Islamabad, Pakistan.",
  keywords: ["Web Developer", "Full-Stack Developer", "MERN Stack", "WordPress", "React", "Node.js", "Portfolio"],
  authors: [{ name: "Ali Haider" }],
  creator: "Ali Haider",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-portfolio-url.vercel.app",
    title: "Ali Haider - Web Developer | Full-Stack Developer",
    description: "Portfolio of Ali Haider - Web Developer and Full-Stack Developer",
    siteName: "Ali Haider Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Haider - Web Developer | Full-Stack Developer",
    description: "Portfolio of Ali Haider - Web Developer and Full-Stack Developer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
