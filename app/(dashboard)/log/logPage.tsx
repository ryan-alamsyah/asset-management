'use client';


import { Paper } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";


interface RiwayatPrecise {
    id: string;
  cycle: string;
  action: string;
  tiket_id?: string;
  tiket: string;
  created_at: string;
  dpp: string;
}
interface LogTableProps {
  initialData: RiwayatPrecise[];
}


 

const LogPage = ({ initialData}: LogTableProps) => {

const columnsHistory: GridColDef[] = [
    { field: "tiket", headerName: "Tiket Precise", width: 200 },
     { field: "project", headerName: "Project", width: 200 },

    { field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        const statusValue = params.value?.toLowerCase();
        const statusStyle: Record<string, string> = {
         submit: " font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 ",
          resubmit: "font-semibold bg-blue-50 text-blue-700 border border-blue-100",
          request: "border border-amber-500 text-amber-600",
          "return ar": "  bg-red-100 text-red-700 border border-red-100 ",
        };
        const currentClass =
          statusStyle[statusValue] || "bg-gray-400 text-white";
        return (
          <div className="flex items-center h-full">
            <span
              className={`${currentClass} text-xs font-semibold px-2.5 py-1 rounded-full`}
            >
              {params.value}
            </span>
          </div>
        );
      },
    },
    {
      field: "cycle",
      headerName: "Cycle",
      width: 150,
      renderCell: (params) => {
        const statusValue = params.value?.toLowerCase();
        const statusStyle: Record<string, string> = {
          npk: "border border-amber-500 text-amber-600",
          "invsoft approval": "border border-blue-500 text-blue-600",
          "invhard approval": "border border-emerald-500 text-emerald-600",
        };
        const currentClass =
          statusStyle[statusValue] || "bg-gray-400 text-white";
        return (
          <div className="flex items-center h-full">
            <span
              className={`${currentClass} text-xs font-semibold px-2.5 py-1 rounded-full`}
            >
              {params.value}
            </span>
          </div>
        );
      },
    },

    {
      field: "created_at",
      headerName: "Tanggal",
      width: 150,
        valueGetter: (value) => value ? new Date(value).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
    }) : null
    },

    { field: "dpp", headerName: "Nilai DPP", width: 200,
      renderCell: (params) => {
        const nilai = params.value;
        if (nilai === undefined || nilai === null) return "Rp 0";
        return new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }).format(nilai)
      }
     },
    { field: "notes", headerName: "Notes", width: 300 },
  ];

    const paginationModel = { page: 0, pageSize: 5 };

    console.log(initialData);
    return (
        <>
        
        <Paper sx={{ width: "100%" }}>
          <DataGrid
          
            key={initialData.length}
            rows={initialData}
            getRowId={(row) => row.id}
            columns={columnsHistory}
            autoHeight
            initialState={{ pagination: { paginationModel } }}
           
            pageSizeOptions={[5, 10, 20, 50, 100]}
            
            sx={{
              border: 0,
             
              fontFamily: "var(--font-poppins), sans-serif",
              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "#101828 !important",
                color: "#ffffff !important",
                
              },
            }}
          />
        </Paper>
        </>
    )
}

export default LogPage