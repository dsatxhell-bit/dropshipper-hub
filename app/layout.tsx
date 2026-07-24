import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
export const metadata: Metadata = { title:"Dropshipper Hub — Stop guessing what to sell", description:"Vetted weekly product picks with landed-cost margin math, supplier notes, and tariff exposure." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/><main>{children}</main><Footer/></body></html>}
