import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "StayFinder — Find your place in India", description: "Discover thoughtful stays, weekend homes and unique places across India." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-IN"><body>{children}</body></html>; }