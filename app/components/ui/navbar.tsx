"use client";

import Link from "next/link";
import {
  ArrowBigUpDashIcon,
  ArrowLeft,
  ArrowRightLeft,
  BookCheck,
  Box,
  ChartNoAxesCombined,
  ChevronLeft,
  LayoutGrid,
  MapPin,
} from "lucide-react";
import React, { useContext, useState } from "react";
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
  const [isOpenAsset, setIsOpenAsset] = useState(false);
  const [isOpenReports, setIsOpenReports] = useState(false);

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
        className={`fixed md:static top-0 left-0 h-screen flex flex-col justify-center border text-slate-100 border-slate-200
   bg-emerald-700
    ${isVisible ? "translate-x-0 z-30" : "-translate-x-full z-30"}
    ${isCollapse ? "w-28" : "w-58"}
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
              <p className="text-slate-100 font-bold text-2xl">Asset</p>
              <p className="text-emerald-500 font-bold text-2xl">Track</p>
            </span>

          </Link>

        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5 scrollbar-thumb-emerald-700 scrollbar-thin">
          <p className=" text-xs font-semibold text-slate-100 uppercase tracking-wider mb-2">
            {isCollapse ? "" : "Main Menu"}
          </p>

          <Link
            href="/dashboard"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
          >
            <LayoutGrid />
            Dashboard
          </Link>

          <div className="flex items-center">
            <button

              onClick={() => setIsOpenAsset((prev) => !prev)}
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer w-42 `}
            >
              <Box />
              Asset Management




            </button>
            <ChevronLeft
              className={`${isOpenAsset ? "" : "-rotate-90"} transition-all duration-300 ease-in-out`}
            />
          </div>

          <div className={`pl-8 transition-all duration-300 ease-in-out overflow-hidden 
            ${isOpenAsset ? "h-0" : "h-26"}
            `}>
            <Link
              href="monitoring-precise"
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
            >
              All Assets
            </Link>
            <Link
              href="monitoring-precise"
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
            >
              Asset Categories
            </Link>
            <Link
              href="monitoring-precise"
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
            >

              Asset Registration
            </Link>
          </div>


          <Link
            href="monitoring-precise"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
          >
            <MapPin />
            Asset Location
          </Link>

          <Link
            href="/log"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
          >
            <ArrowRightLeft />
            Asset Movements
          </Link>

          <div className="flex items-center">
            <button

              onClick={() => setIsOpenReports((prev) => !prev)}
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer w-42 `}
            >
              <ChartNoAxesCombined />
              Monitoring & Reports
            </button>
             <ChevronLeft
              className={`${isOpenReports ? "" : "-rotate-90"} transition-all duration-300 ease-in-out`}
            />
          </div>


          <div className={`pl-8 transition-all duration-300 ease-in-out overflow-hidden
            ${isOpenReports ? "h-0" : "h-18"}
            `}>
            <Link
              href="monitoring-precise"
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
            >
              Activity History
            </Link>
            <Link
              href="monitoring-precise"
              className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
            >
              Report & Analytics
            </Link>
          </div>

          <Link
            href="/user"
            className={`flex items-center py-1 ${isCollapse ? "flex-col text-[10px] gap-2" : "gap-2 py-2.5 text-xs"}  font-medium rounded-lg delay-75  transition group hover:scale-110 cursor-pointer `}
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
