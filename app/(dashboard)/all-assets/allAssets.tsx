"use client";

import {
  Paper,
  TextField,
  SelectChangeEvent,
  AlertColor,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import { DataGrid, GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { Close, NoteAdd, Refresh } from "@mui/icons-material";
import Button from "@mui/material/Button";
import React, { useState, useMemo } from "react";
import { createClient } from "../../utils/supabase/client";

import Toast from "../../components/ui/Alert";
import { ModalsFormAsset } from "../../components/ui/formInputAsset";
import { ModalsFormTiketUpdate } from "../../components/ui/formUpdate";
import { useFetchApiRiwayat } from "../../components/api/useFetchApiRiwayat";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { SquareArrowDownLeft, SquareArrowOutUpRightIcon } from "lucide-react";
import { SubmitHandler } from "react-hook-form";
import { graphicalItemsReducer } from "recharts/types/state/graphicalItemsSlice";
import { itemAxisPredicate } from "recharts/types/state/selectors/axisSelectors";
import { set, string } from "zod";
import DetailForm from "@/app/components/ui/detailAsset";
import { useSkipAnimation } from "@mui/x-charts/internals";

const theme = createTheme({
  typography: {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
  },
});

interface Items {
  assetCode: string;
  assetName: string;
  assetCategory: string;
  assetType: string;
  brand: string;
  serialNumber: string;
  price: string;
}

interface DataAssetForm {
  PoNumber: string;
  datePo: string;
  BastNumber: string;
  dateBast: string;
  vendor: string;
  description: string;
  assetLocation: string;
  items: Items[];
}

interface detailAsset {
  id: string;
  namaAsset: string;
}



{/* 
type ActivityTableProps = {
  initialData: Tiket[];
};
*/}
export const AllAssetsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [showModalsUpdate, setShowModalsUpdate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModalsHitory, setShowModalsHistory] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { fetchApiRiwayat } = useFetchApiRiwayat();
  const [showDetailPage, setShowDetailPage] = useState(false);
  const [formKey, setFormKey] = useState(0)
  const [detailAsset, setDetailAsset] = useState<detailAsset[] | null>(null);
  const [selectedIds, setSelectedIds] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });



  const { data, isLoading, refetch, } = useQuery({
    queryKey: ["dataAsset"],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase.from("dataAsset").select("*");
      if (error) throw error;
      return data;
    }
  })


  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success" as AlertColor,
  });

  const showToast = (message: string, severity: AlertColor = "success") => {
    setNotification({ open: true, message, severity });
  };

  const filtered = useMemo(() => {
    const dataAsal = data || [];
    const query = searchQuery.toLocaleLowerCase().trim();

    if (!query) return dataAsal;

    return dataAsal.filter((item) => {
      const tiket = item.tiket ? item.tiket.toLowerCase() : "";
      const workOrder = item.workOrder ? item.workOrder.toLowerCase() : "";

      return tiket.includes(query) || workOrder.includes(query);
    });
  }, [data, searchQuery]);

  const columns: GridColDef[] = [

    { field: "assetName", headerName: "Asset Name", minWidth: 150, flex: 1 },
    { field: "serialNumber", headerName: "Serial Number", minWidth: 150, flex: 1 },
    { field: "assetLocation", headerName: "Asset Location", minWidth: 150, flex: 1, },
    { field: "assetCode", headerName: "Asset Code", minWidth: 150, flex: 1, },

  ];


  const columnsHistory: GridColDef[] = [
    { field: "tiket", headerName: "Tiket Precise", width: 120 },

    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        const statusValue = params.value?.toLowerCase();
        const statusStyle: Record<string, string> = {
          submit: "border border-emerald-500 text-emerald-600",
          resubmit: "border border-blue-600 text-blue-600",
          request: "border border-amber-500 text-amber-600",
          "return ar": "border border-red-500 text-red-600",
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
    { field: "noInv", headerName: "Nomor Invoice", width: 150 },

    {
      field: "created_at",
      headerName: "Tanggal",
      width: 150,
      valueFormatter: (value) =>
        new Date(value).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },
    { field: "notes", headerName: "Notes", width: 300 },
    { field: "lokasidok", headerName: "Document Location", width: 200 },
  ];

  const paginationModel = { page: 0, pageSize: 10 };



  const [formRiwayat, setFormRiwayat] = useState({
    cycle: "",
    action: "",
    tiket_id: "",
    tiket: "",
    dpp: "",
    project: "",
    noInv: "",
    notes: "",
    lokasidok: "",
  });

  const handleAddTiket = () => {
    setFormKey((prev) => prev + 1);
    setShowForm(true);

  };

  const handleModalsRiwayat = async (id: string) => {
    const supabase = createClient();
    const { data } = await supabase
      .from("riwayat_precise")
      .select("*")
      .eq("tiket_id", id);
    setHistory(data);
    setShowModalsHistory(true);
  };

  const handleShowModalsUpdate = (row: Tiket) => {
    setFormTiket(row);
    setShowModalsUpdate(true);
    setFormRiwayat({
      tiket_id: row.id!,
      tiket: row.tiket,
      cycle: row.cycle || "",
      action: row.action || "",
      dpp: row.dpp || "",
      project: row.project || "",
      noInv: row.noInv || "",
      notes: row.notes || "",
      lokasidok: row.lokasidok || "",
    });

    console.log(formRiwayat);
  };
  {/* 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      ...formTiket,
      action: "In Progress",
    };
    const supabase = createClient();
    try {
      setIsSubmitting(true)
      const { error } = await supabase.from("dbprecise").insert(payload);
      if (error) throw error;
     
      setFormTiket({
        tiket: "",
        workOrder: "",
        noInv: "",
        periode: "",
        dpp: "",
        project: "",
        lokasidok: "",
        cycle: "",
        action: "",
        notes: "",
      });
       
     
     await refetch();
     
    } catch (error) {
      console.error("Gagal mengeksekusi request:", error);
      showToast("Ticket couldn't be saved", "error");
    } finally {
      setShowModals(false);
       showToast(`Tiket ${formTiket.tiket} Successfully saved`, "success");
       setIsSubmitting(false)
    }
  };
*/}

  const handleSubmitUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formRiwayat,
      tiket_id: formRiwayat.tiket_id,
      tiket: formRiwayat.tiket,
      action: formRiwayat.action,
      cycle: formRiwayat.cycle,
      dpp: formRiwayat.dpp,
      project: formRiwayat.project,
      noInv: formRiwayat.noInv,
      notes: formRiwayat.notes,
      lokasidok: formRiwayat.lokasidok,
    };

    const supabase = createClient();

    try {
      setIsSubmitting(true);
      await supabase.from("dbprecise").update(formTiket).eq("id", formTiket.id);
      await supabase.from("riwayat_precise").insert(payload);

      showToast(`Tiket ${formTiket.tiket} Successfully saved`, "success");
      setShowModalsUpdate(false);

      refetch();
      await fetchApiRiwayat();
    } catch (error) {
      console.error("error bosku", error);
      showToast("Failed to update data", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormTiket((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (
      name === "cycle" ||
      name === "action" ||
      name === "dpp" ||
      name === "noInv" ||
      name === "notes" ||
      name === "lokasidok"
    ) {
      setFormRiwayat((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFormTiket((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFormRiwayat((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setShowForm(false);
    setShowModalsUpdate(false);
    setFormKey((prev) => prev + 1);
  };


  const handleRefresh = async () => {
    try {
      setIsRefreshing(true);
      await refetch({ throwOnError: true });

      showToast(`Data successfully updated.`, "success");
    } catch (error) {
      console.log(error);
      showToast(`Data Erorr updated.`, "error");
    } finally {
      setIsRefreshing(false);
    }
  };



  const queryClient = useQueryClient();

  const createAsset = useMutation({
    mutationFn: async (formAsset: DataAssetForm) => {
      const supabase = createClient();

      const rowToInsert = formAsset.items.map((item) => ({
        PoNumber: formAsset.PoNumber,
        datePo: formAsset.datePo,
        BastNumber: formAsset.BastNumber,
        dateBast: formAsset.dateBast,
        vendor: formAsset.vendor,
        assetCategory: item.assetCategory,
        assetCode: item.assetCode,
        assetLocation: formAsset.assetLocation,
        assetType: item.assetType,
        brand: item.brand,
        description: formAsset.description,
        assetName: item.assetName,
        serialNumber: item.serialNumber,
        price: item.price,


      }));

      const { data: asset, error: orderError } = await supabase
        .from("dataAsset")
        .insert(rowToInsert)
        .select();

      if (orderError) {
        throw orderError;
      }


      return asset;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dataAsset"],
      });
      setShowForm(false)
      alert("ok")
    },

    onError: (error) => {
      console.error("Error:", error);
    },

  });

  const onSubmit = (formAsset: DataAssetForm) => {
    createAsset.mutate(formAsset)
    console.log(formAsset)

  }



  const handleDetail = async (id: string) => {
    const supabase = await createClient();
    const { data, error } = await supabase.from('dataAsset').select('*').eq('id', id).single()
    console.log(data);

    console.log(error)
    setShowDetailPage(true)
    setDetailAsset(data)

  }


  return (
    <>

      <Toast
        {...notification}
        onClose={() => setNotification({ ...notification, open: false })}
      />

      <ThemeProvider theme={theme}>
        <div className="flex justify-between items-center">


          <p className="text-slate-700 py-4 font-bold">Assets</p>
          <div className="flex gap-2">
            <button
              className="text-slate-500 text-xs flex gap-2 items-center border border-slate-200 rounded-md py-1 px-2 cursor-pointer hover:bg-slate-400 hover:text-white"
              aria-label="addtiket"
              onClick={() => {
                const id = Array.from(selectedIds.ids)[0] as string;
                if (id) {
                  handleDetail(id)
                }
              }}
            >
              <SquareArrowDownLeft size={14} />
              Details
            </button>
            <button
              className="text-emerald-500 text-xs flex items-center border border-emerald-500 rounded-md py-1 px-2 cursor-pointer hover:bg-emerald-500 hover:text-white"
              aria-label="addtiket"

            >
              <SquareArrowOutUpRightIcon fontSize="medium" />
              Export
            </button>
            <button
              className="text-emerald-500 text-xs flex items-center border border-emerald-500 rounded-md py-1 px-2 cursor-pointer hover:bg-emerald-500 hover:text-white"
              aria-label="addtiket"
              onClick={handleAddTiket}
            >
              <NoteAdd fontSize="medium" />
              Add Assets
            </button>
          </div>
        </div>
        <div className="border border-gray-200 flex justify-between p-2 items-center bg-white mb-4 rounded-lg shadow-2xl">
          <div className="flex gap-2">

            <button
              className="text-blue-500  flex items-center border border-blue-500 rounded-md py-1 px-2 cursor-pointer hover:bg-blue-500 hover:text-white"
              aria-label="refresh"
              onClick={(handleRefresh)}
              disabled={isRefreshing}
            >
              <Refresh className={`${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>

          <div>
            <TextField
              size="small"
              label="Search WO / Ticket"
              className="w-48"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="relative w-full h-full  ">
          <div
            className={`fixed inset-0 z-50 overflow-hidden bg-slate-900/40 transition-opacity duration-300 ${showForm
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
              }`}
          >
            <div
              className={`absolute top-0 right-0 p-4 bg-white shadow-xl transition-transform duration-300 ease-in-out ${showForm ? "translate-0" : "translate-x-full"}`}>
              <ModalsFormAsset
                key={formKey}
                onClick={handleCancel}
                showModals={showForm}
                onSelectChange={handleSelectChange}
                isSubmitting={isSubmitting}
                onSubmit={onSubmit}
              />
            </div>
          </div>
        </div>


       
        <div className="relative w-full h-full  ">
          <div
            className={`fixed inset-0 z-50 overflow-hidden bg-slate-900/40 transition-opacity duration-300 ${showDetailPage
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
              }`}
          >
            <div
              className={`absolute top-0 right-0 p-4 bg-white shadow-xl transition-transform duration-300 ease-in-out ${showDetailPage ? "translate-0" : "translate-x-full"}`}>
            {showDetailPage && (
              <DetailForm
                details={detailAsset}
                onClick={() => { setShowDetailPage(prev => (!prev)) }}
              />
            )}
</div>
</div>
</div>

            <Paper sx={{ width: "100%" }}>
              <DataGrid
                loading={isRefreshing}
                key={filtered.length}
                rows={filtered}
                getRowId={(row) => row.id}
                columns={columns}
                autoHeight
                checkboxSelection
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[10, 20, 50, 100]}
                onRowClick={(params) => {
                  handleModalsRiwayat(params.row.id);
                }}
                onRowSelectionModelChange={(ids) => setSelectedIds(ids)}
                rowSelectionModel={selectedIds}

                sx={{
                  border: 0,
                  minWidth: 700,
                  scrollbarWidth: "thin",
                  scrollbarColor: "#143B88 !important",
                  fontFamily: "var(--font-poppins), sans-serif",
                  fontSize: 12,
                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#047857 !important",
                    color: "#F1F5F9 !important",
                  },
                }}
              />
            </Paper>

            {showModalsHitory && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                <div className="px-4 rounded-lg pb-4 bg-slate-100   w-92 md:w-200 lg:w-248  ">
                  <div className="flex justify-end mb-2 mt-2 ">
                    <button
                      className="cursor-pointer text-gray-700"
                      onClick={() => setShowModalsHistory(false)}
                    >
                      <Close />
                    </button>
                  </div>
                  <div className="flex justify-center">
                    <span className="text-slate-800  mb-2">History Action</span>
                  </div>

                  <Paper sx={{ width: "100%" }} className="overflow-y-auto max-h-128">
                    <DataGrid
                      key={history?.length}
                      rows={history?.map((item) => ({
                        id: item.id,
                        tiket: item.tiket,
                        action: item.action,
                        cycle: item.cycle,
                        created_at: item.created_at,
                        noInv: item.noInv,
                        notes: item.notes,
                        lokasi: item.lokasidok,
                      }))}
                      getRowId={(row) => row.id}
                      columns={columnsHistory}
                      initialState={{ pagination: { paginationModel } }}
                      loading={isLoading}
                      pageSizeOptions={[5, 10, 20, 50, 100]}
                      sx={{
                        border: 0,
                        minWidth: 700,
                        fontFamily: "var(--font-poppins), sans-serif",

                        "& .MuiDataGrid-columnHeader": {
                          backgroundColor: "#3871C7 !important",
                          color: "#ffffff !important",
                        },
                        "& .MuiDataGrid-cell": {
                          whiteSpace: "normal !important", // Overrides 'nowrap' to allow line breaks
                          wordWrap: "break-word", // Forces long words without spaces to break
                        },
                      }}
                    />
                  </Paper>
                </div>
              </div>
            )}
          </ThemeProvider>
        </>
        );
};
