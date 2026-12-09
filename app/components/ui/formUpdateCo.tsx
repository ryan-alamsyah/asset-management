import { Select, SelectChangeEvent, TextField } from "@mui/material";
import { Slice, TicketsIcon, UserPlus } from "lucide-react";
import React, { useEffect, useState } from "react";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";


{
  /* */
}

interface TiketCo {
  workOrder: string;
  noInv: string;
  periode: string;
  dpp: string | number;
  project: string;
  lokasidok: string;
  action: string;
  cycle: string;
  id_Register: string;
  notes: string;
}

interface props {
  onClick: () => void;
  formTiket: TiketCo;
  isSubmitting: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (e: SelectChangeEvent<string>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const FormUpdateCo = ({
  formTiket,
  onClick,
  onInputChange,
  onSelectChange,
  isSubmitting,
  onSubmit,
}: props) => {
  return (
    <>
      <div className="fixed inset-0 z-50  flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
        <form onSubmit={onSubmit}>
          <div className=" lg:w-198 w-94  rounded-2xl shadow-md border-2 border-emerald-100 animate-in slide-in-from-top-4 duration-300 overflow-y-hidden ">
            <div className="bg-blue-900 lg:px-6 px-4 py-4 border-b border-emerald-100 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-white font-bold flex items-center gap-2">
                <TicketsIcon size={18} /> Update Doc
              </h2>
              <span className="text-xs border border-slate-100   px-2 py-1 rounded-full font-semibold  tracking-wider">
                Complete Data
              </span>
            </div>
            <div className="p-4 bg-slate-100 lg:h-118">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4   ">
                <div className="space-y-4 ">
                  <div className="flex gap-4 flex-col">
                    <TextField
                      id="outlined-basic"
                      label="Work Order"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.workOrder}
                      type="text"
                      name="workOrder"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Invoice Number"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.noInv}
                      type="text"
                      name="noInv"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Project"
                      variant="outlined"
                      type="text"
                      onChange={onInputChange}
                      value={formTiket.project}
                      name="project"
                    />
                    <TextField
                      id="outlined-basic"
                      label="Document Location"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.lokasidok}
                      type="text"
                      name="lokasidok"
                    />
                    <TextField
                      id="outlined-basic"
                      label="ID Register"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.id_Register}
                      type="text"
                      name="id_Register"
                    />
                  </div>
                </div>

                <div className="space-y-4 ">
                  <div className="flex gap-4 flex-col">
                    <TextField
                      id="outlined-basic"
                      label="Billing Period"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.periode}
                      type="text"
                      name="periode"
                    />
                    <TextField
                      id="outlined-basic"
                      label="DPP Value"
                      variant="outlined"
                      type="number"
                      onChange={onInputChange}
                      value={formTiket.dpp || ""}
                      name="dpp"
                    />

                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        Action
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="action"
                        name="action"
                        value={formTiket.action || ""}
                        onChange={onSelectChange}
                      >
                        <MenuItem value="In Progress">In Progress</MenuItem>
                        <MenuItem value="Return AR">Return AR</MenuItem>
                        <MenuItem value="Request">Request NPK</MenuItem>
                        <MenuItem value="Resubmit">Resubmit</MenuItem>
                        <MenuItem value="Submit">Submit</MenuItem>
                        <MenuItem value="Reject">Reject Invoice</MenuItem>
                      </Select>
                    </FormControl>

                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        Cycle
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="cycle"
                        name="cycle"
                        value={formTiket.cycle || ""}
                        onChange={onSelectChange}
                      >
                        <MenuItem value="NPK">NPK</MenuItem>
                        <MenuItem value="Invsoft Approval">
                          Invsoft Approval
                        </MenuItem>
                        <MenuItem value="Invhard Approval">
                          Invhard Approval
                        </MenuItem>
                      </Select>
                    </FormControl>
                    <TextField
                      id="outlined-basic"
                      label="Notes"
                      variant="outlined"
                      onChange={onInputChange}
                      value={formTiket.notes}
                      type="text"
                      name="notes"
                    />
                  </div>
                </div>
              </div>
               <div className=" border-t-2 mt-6">
              <div className="flex justify-between items-center h-18  ">
                <div>
                  <button
                    type="button"
                    onClick={onClick}
                    className="px-4 py-2 cursor-pointer rounded text-slate-600 bg-slate-200 hover:bg-slate-300 transition"
                  >
                    Cancel
                  </button>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex items-center justify-center gap-2 px-4 py-2 rounded text-white ${
                      isSubmitting
                        ? "bg-gray-400"
                        : "bg-blue-900 hover:bg-blue-950 cursor-pointer"
                    } `}
                  >
                    {isSubmitting && (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    )}
                    {isSubmitting ? "Saving..." : "Save"}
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
