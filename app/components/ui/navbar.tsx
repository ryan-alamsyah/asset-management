"use client";

import Link from "next/link";
import {
  Activity,
  BookCheck,
  ChevronLeft,
  CircleArrowLeft,
  Gauge,
  Hamburger,
  Menu,
  Ticket,
} from "lucide-react";
import WalletIcon from "@mui/icons-material/Wallet";
import { Settings } from "@mui/icons-material";
import { useContext, useState } from "react";
import { NavbarMobile } from "@/app/context/NavbarMobile";
import { DarkMode } from "@/app/context/DarkMode";
import Image from "next/image";

type NavbarMobileContextType = {
  isVisible: boolean;
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

type DarkModeContextType = {
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = () => {
  const [isCollapse, setIsCollapse] = useState(false);

  const navbarMobileContext = useContext<NavbarMobileContextType | undefined>(
    NavbarMobile,
  );

  const DarkModeContext = useContext<DarkModeContextType | undefined>(DarkMode);

  if (!navbarMobileContext || !DarkModeContext) {
    return null;
  }

  const { isVisible, setIsVisible } = navbarMobileContext;

  const { isDarkMode, setIsDarkMode } = DarkModeContext;

  const handleOpen = () => {
    setIsCollapse((prev) => !prev);
  };



  return (
    <>
     <aside
  className={`fixed md:static top-0 left-0 h-screen flex flex-col justify-center border text-slate-500 border-slate-200
    ${isDarkMode ? "bg-[#EBF1F9] " : "dark:bg-slate-50 "}
    ${isVisible ? "translate-x-0 z-30" : "-translate-x-full z-30"}
    ${isCollapse ? "w-28" : "w-48"}
    transition-all duration-300 ease-in-out md:translate-x-0
  `}
>
        <ChevronLeft
        size={28}
          className={`absolute -right-3 z-40 top-5 cursor-pointer ${isDarkMode ? "bg-slate-100" : "bg-blue-50"} rounded-full text-4xl ${isCollapse ? "rotate-180 " : " "}`}
          onClick={handleOpen}
        />

        <div className={` flex flex-col w-full  px-4 pt-4`}>
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 font-bold text-xl text-white tracking-wide"
          >
            
          <span className="flex overflow-x-hidden">
              <p className="text-[#2D5B9F] font-bold text-2xl">Tagih</p>
              <p className="text-emerald-500 font-bold text-2xl">.in</p>
            </span>
            
          </Link>
          
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            {isCollapse ? "" : "Main Menu"}
          </p>

          <Link
            href="/dashboard"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
          >
            <Gauge />
        Dashboard
          </Link>

          <Link
            href="monitoring-precise"
           className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
           >
            <Ticket />
            Monitoring CF
          </Link>
          <Link
            href="/monitoring-co"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
          >
            <Activity />
            Monitoring CO
          </Link>

          <Link
            href="/log"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
          >
            <BookCheck />
            Log Aktivitas
          </Link>

          <p className="pt-4 px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
           {isCollapse ? "" : "Sistem"}
          </p>

          <Link
            href="/settings"
            className={`flex items-center  ${isCollapse ? "text-lg justify-center" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
          >
            <Settings className="hover:rotate-180 " />
            {isCollapse ? "" : "Settings"}
             
          </Link>
          <Link
            href="/user"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-3 px-3 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 ${isDarkMode ? "hover:bg-slate-100 " : "hover:bg-slate-200"} `}
          >
            <BookCheck /> 
            {isCollapse ? "" : "Users"}
          </Link>
        </nav>

        {/* BAWAH: Profil Pengguna Singkat */}
        <div className={`p-4 border-t border-gray-200  flex items-end ml-4 overflow-x-hidden `}>
          <div className="flex items-center gap-3 ">
            <div className="h-8 w-8 rounded-full overflow-hidden cursor-pointer border border-slate-300 hover:opacity-80 transition">
              <Image
                src="/profil.png"
                alt="User avatar"
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate ">Ryan Alamsyah</p>
              <p className="text-xs  truncate">Developer</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
