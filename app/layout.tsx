import type { Metadata } from "next";
import { Plus_Jakarta_Sans} from "next/font/google";
import "./globals.css"

import NavbarMobileContextProvider from "./context/NavbarMobile";
import DarkModeContextProvider from "./context/DarkMode";
import { QueryClientProvider } from "@tanstack/react-query";


const jakarta = Plus_Jakarta_Sans({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-Geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AssetTrack",
    template: "%s | AssetTrack",
  },
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full`}>
      <body className=" w-screen"> 
        <DarkModeContextProvider>
          <NavbarMobileContextProvider>
            
            {children}
           
          </NavbarMobileContextProvider>
        </DarkModeContextProvider>
      </body>
    </html>
  );
}
