'use client'


import { Sun, Moon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LandingPage from "./components/ui/landingPage";
import Providers from "./utils/providers/provider";
import { createClient } from "./utils/supabase/client";
import AnimatedBackground from "./components/ui/AnimateBackground";


export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleDark = () => {
    setIsDarkMode((prev) => !prev);
  };


  return (
    <>
    <AnimatedBackground />
      <div
        
      >
       
        <div className={` p-2 h-screen w-full lg:px-18 px-4 flex flex-col   container   focus-in-expand mx-auto  `}>
           <div className="flex items-center justify-between ">
            <span className="flex">
              <p className="text-blue-900 font-bold text-4xl">Tagih</p>
              <p className="text-emerald-500 font-bold text-4xl">.in</p>
            </span>
            <div className="flex items-center">
              <button onClick={handleDark} className={`cursor-pointer`}>
                {isDarkMode ? <Moon /> : <Sun />}
              </button>
             
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-center h-screen    ">
            <div className="flex flex-col gap-8 ">
              <div className="flex flex-col gap-4">
                <p
                  className="text-slate-100 text-2xl font-bold lg:text-4xl"
                >
                  Kontrol Penuh atas Setiap Proses Penagihan.
                </p>
                <p className="text-slate-400">Pantau status dokumen, cek lokasi penyimpanan, dan lacak riwayat perpindahan invoice di setiap tahap—tanpa ada yang terlewat.</p>
                
              </div>
              <div>
                 <Link
                href={"login"}
                className={`bg-blue-900 hover:bg-blue-800 px-4 py-2 w-96  rounded-lg ${isDarkMode ? "text-slate-100" : "text-slate-100"}`}
              >
                Login
              </Link>
              </div>
            </div>
<Providers>
           <LandingPage />
           </Providers>
          </div>
        </div>
      </div>
    </>
  );
}
