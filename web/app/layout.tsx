import type { Metadata } from "next";
import { Open_Sans, Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/Footer";
import { Providers } from "./providers";
import { Suspense } from "react";


const robotoSans = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const openSansMono = Open_Sans({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rival Bet",
  description: "The ultimate gaming experience",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${robotoSans.variable} ${openSansMono.variable} font-mono h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <Providers>
          <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
            <Navbar />
            {children}
            <Footer />
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
