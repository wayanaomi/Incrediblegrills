import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]}); const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={title:"Incrediblegrills | The Taste Is The Difference",description:"Order flame-grilled favourites from Incrediblegrills. Delivery available across our operating area; delivery fees are calculated separately.",applicationName:"Incrediblegrills"};
export default function RootLayout({children}:LayoutProps<"/">){return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}><body className="min-h-full flex flex-col"><CartProvider>{children}</CartProvider></body></html>}
