import Link from "next/link";
import { Activity, BookCheck, Gauge } from "lucide-react";
import WalletIcon from "@mui/icons-material/Wallet";
import { Settings } from "@mui/icons-material";

const MobileNavbar = () => {
  return (
    <>
      <aside className="hidden md:flex flex-col w-64 h-full  bg-white text-slate-500  ">
        <div className="h-16 flex items-center px-6  border border-gray-200">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 font-bold text-xl text-white tracking-wide"
          >
            <WalletIcon sx={{ fontSize: 42, color: 'blueviolet' }} />

            <span className="text-gray-800">Tagih.in</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1.5">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Main Menu
          </p>

          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 delay-75  transition group hover:scale-110"
          >
            <Gauge /> Dashboard
          </Link>

          <Link
            href="monitoring-precise"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 delay-75    transition group hover:scale-110"
          >
            <Activity /> Monitoring CF
          </Link>
          <Link
            href="/monitoring-co"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 delay-75   transition group hover:scale-110"
          >
            <Activity /> Monitoring CO
          </Link>

          <Link
            href="/log"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100  delay-75   transition group hover:scale-110"
          >
            <BookCheck /> Log Aktivitas
          </Link>

          <p className="pt-4 px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Sistem
          </p>

          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 transition group hover:scale-110"
          >
            <Settings 
            
            className="hover:rotate-180 "/> Settings
          </Link>
          <Link
            href="/user"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-slate-100 transition group"
          >
            <BookCheck /> Manejemen User
          </Link>
        </nav>

        {/* BAWAH: Profil Pengguna Singkat */}
        <div className="p-4 border-t border-gray-200 ">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30">
              RA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate ">Ryan Alamsyah</p>
              <p className="text-xs  truncate">Developer</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileNavbar;
