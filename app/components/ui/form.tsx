import { TextField } from "@mui/material";
import { TicketsIcon, X } from "lucide-react";
import React from "react";


{
  /* */
}

interface Tiket {
  tiket: string;
  workOrder: string;
  noInv: string;
  periode: string;
  dpp: string | number;
  project: string;
  lokasidok: string;
}

interface props {
  onClick: () => void;
  formTiket: Tiket;
  isSubmitting: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;

  onSubmit: (e: React.FormEvent) => void;
}



export const ModalsFormTiket = ({
  formTiket,
  onClick,
  onInputChange,
  isSubmitting,
  onSubmit,
}: props) => {
  return (
      <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-none animate-in fade-in duration-200">
        <form onSubmit={onSubmit}>
          <div className=" sm:w-148 w-84   rounded-2xl shadow-md  animate-in slide-in-from-top-4 duration-300 overflow-y-hidden ">
            <div className="bg-[#3871C7] lg:px-6 px-4 py-4  flex justify-between items-center rounded-t-2xl">
              <h2 className="text-white font-bold flex items-center gap-2">
                <TicketsIcon size={20} className="hidden md:block" /> Tambah Data
              </h2>
            
                    <button
                      type="button"
                      onClick={onClick}
                      className=" cursor-pointer text-red-400"
                    >
                      <X />
                    </button>
                  
            </div>
            <div className="p-4 bg-white  lg:h-106  ">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4   ">
                <div className="space-y-4 ">
                  <div className="flex gap-4 flex-col">
                    <TextField
                      id="outlined-basic"
                      label="Tiket Precise"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="tiket"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Work Order"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="workOrder"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Nomor Invoice"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="noInv"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Lokasi Dokumen"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="lokasidok"
                    />
                  </div>
                </div>

                <div className="space-y-4 ">
                  <div className="flex gap-4 flex-col">
                    <TextField
                      id="outlined-basic"
                      label="Periode Tagih"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="periode"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Nilai DPP"
                      variant="outlined"
                      type="number"
                      onChange={onInputChange}
                      name="dpp"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Project"
                      variant="outlined"
                      type="text"
                      onChange={onInputChange}
                      name="project"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Catatan"
                      variant="outlined"
                      onChange={onInputChange}
                      type="text"
                      name="notes"
                    />
                  </div>
                </div>
              </div>

                <div className="relative h-22 lg:h-56 border-t-2 mt-6  ">
                <div className=" absolute top-6 right-0 ">
                 

                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex items-center justify-center gap-2 px-4 py-2 rounded text-white ${
                        isSubmitting
                          ? "bg-gray-400"
                          : "bg-blue-500 hover:bg-blue-950 cursor-pointer"
                      } `}
                    >
                      {isSubmitting && (
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      )}
                       {isSubmitting ? "Menyimpan..." : "Simpan"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
