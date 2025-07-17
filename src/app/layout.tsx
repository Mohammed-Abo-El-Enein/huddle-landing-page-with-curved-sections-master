import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


interface props{
  children: React.ReactNode;
}
export default function RootLayout({children}: props ) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
