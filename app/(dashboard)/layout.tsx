import Navbar from "../components/ui/navbar";
import Header from "../components/ui/header";
import { createClient } from "../utils/supabase/server";
import { redirect } from "next/navigation";
import Providers from "../utils/providers/provider";
import { loginAction } from "../login/action";
import { cookies } from "next/headers";


export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
 

  return (
    <div className="flex h-screen w-screen">
      <Navbar />

      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="h-16 w-full bg-white border-b border-slate-200 flex items-center shrink-0">
          <Header />
        </header>

        <main className="flex-1 p-4  overflow-y-auto scrollbar-thin scrollbar-thumb-slate-100 bg-slate-50">
          <div className="max-w-8xl mx-auto w-full">
            <Providers>{children}</Providers>
          </div>
        </main>
      </div>
    </div>
  );
}
