"use client";

import { DarkMode } from "@/app/context/DarkMode";
import { NavbarMobile } from "@/app/context/NavbarMobile";
import { createClient } from "@/app/utils/supabase/client";
import { Logout } from "@mui/icons-material";

import CloseIcon from "@mui/icons-material/Close";
import { Menu, MoonIcon, SunIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";


type NavbarMobileContextType = {
  isVisible: boolean;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

type DarkModeContextType = {
    isDarkMode: boolean
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
}

const Header = () => { 
  const [times, setTimes] = useState(new Date());
  const { isVisible, setIsVisible } = useContext(
    NavbarMobile,
  ) as NavbarMobileContextType

  const {isDarkMode, setIsDarkMode} = useContext(
    DarkMode,
  ) as DarkModeContextType

  
  const handleHamburger = () => {
    setIsVisible((prev) => !prev);
    console.log(isVisible);
  };

  const handleDarkMode = () => {
    setIsDarkMode((prev) => !prev);

  }
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();

    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  };


  useEffect(() => {
  const timer = setInterval(() => {
    setTimes(new Date())
  }, 1000)

  return () => clearInterval(timer)
  }, [])

  const today = times.toLocaleDateString("id-ID",{
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "numeric"
  }
  )



  return (
    <>
      <header className={`h-16 w-full border-b shadow-xs flex  relative px-6 z-40`}>
        {/* Sisi Kiri Header (Breadcrumb / Status) */}
        <div className="flex items-center gap-2 text-sm text-slate-500 md:hidden ">
          <button onClick={handleHamburger}>
            {isVisible ? (
              <CloseIcon className="text-red-500 cursor-pointer " />
            ) : (
              <Menu className="text-blue-950 cursor-pointer " />
            )}
          </button>
        </div>

        {/* Sisi Kanan Header (Aksi Cepat & Notifikasi) */}
        <div className="flex items-center justify-center  gap-4 absolute top-4 right-4">
          <p className="text-slate-400 text-xs">{today}</p>
           <button onClick={handleDarkMode}>
           {isDarkMode ? (
             <SunIcon className="text-blue-950 cursor-pointer " />
            ) : (
              
               <MoonIcon className="text-blue-950 cursor-pointer " />
            )}

          </button>
       
          
          <button onClick={handleLogout}
          aria-label="logout"
          
          >
            <Logout className="text-gray-600 cursor-pointer hover:rotate-180 hover:text-red-500" 
            />
            </button>
        </div>
      </header>
    </>
  );
};

export default Header;
