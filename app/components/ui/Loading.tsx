import { LoaderCircle } from "lucide-react";

export const LoadingPage = () => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      
        <div className=" flex  flex-col items-center justify-center gap-4 ">
          <LoaderCircle className="animate-spin text-blue-400 " size={68} />
          <span className="text-slate-100 font-bold">Kami sedang memproses data Anda, mohon tunggu sampai proses selesai.</span>
          
        </div>
      </div>
    </>
  );
};
