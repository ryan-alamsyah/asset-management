"use client";

import {
  Paper,
  IconButton,
  TextField,
  SelectChangeEvent,
  AlertColor,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { Close, NoteAdd, Refresh } from "@mui/icons-material";
import Button from "@mui/material/Button";
import React, { useState, useEffect, useMemo } from "react";
import { createClient } from "../../utils/supabase/client";

import Toast from "../../components/ui/Alert";

import { useFetchApiCo } from "../../components/api/useFetchApiCo";
import { ModalsFormTiketCo } from "../../components/ui/formInputCo";
import { FormUpdateCo } from "../../components/ui/formUpdateCo";
import { useFetchApiRiwayatCo } from "../../components/api/useFetchApiRiwayatCo";

interface TiketCo {
  id?: string;
  workOrder: string;
  noInv: string;
  periode: string;
  dpp: string;
  project: string;
  lokasidok: string;
  action: string;
  cycle: string;
  id_Register: string;
  notes: string;
}

interface RiwayatCo {
  id: string;
  cycle: string;
  action: string;
  wo_id?: string;
  workOrder: string;
  created_at: string;
  dpp: string;
  notes: string;
}

interface ActivityTableProps {
  initialData: TiketCo[];
}

export const PageMonitoringCo = ({ initialData }: ActivityTableProps) => {
  const [showModals, setShowModals] = useState(false);
  const [showModalsUpdate, setShowModalsUpdate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [history, setHistory] = useState<RiwayatCo[] | null>(null);
  const [showModalsHitory, setShowModalsHistory] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { fetchApiCo, isLoading, dataKu, setDataku } = useFetchApiCo();
  const { fetchApiRiwayatCo } = useFetchApiRiwayatCo();

  useEffect(() => {
    if (initialData && initialData.length > 0) {
      setDataku(initialData);
    }
  }, [initialData, setDataku]);

  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success" as AlertColor,
  });

  const showToast = (message: string, severity: AlertColor = "success") => {
    setNotification({ open: true, message, severity });
  };

  const filtered = useMemo(() => {
    const dataAsal = dataKu || [];
    return dataAsal.filter(
      (item) =>
        item.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.workOrder.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [dataKu, searchQuery]);

  const columns: GridColDef[] = [
    {
      field: "button",
      headerName: "",
      width: 160,
      renderCell: (params) => (
        <Button
          variant="contained"
          startIcon={<EditNoteIcon />}
          onClick={(e) => {
            e.stopPropagation();
            handleClick(params.row);
          }}
        >
          Progress
        </Button>
      ),
    },

    { field: "workOrder", headerName: "Work Order", width: 250 },
    { field: "noInv", headerName: "No Invoice", width: 120 },
    { field: "id_Register", headerName: "ID Register", width: 120 },
    { field: "project", headerName: "Project", width: 250 },
    { field: "periode", headerName: "Periode Tagih", width: 150 },
    {
      field: "dpp",
      headerName: "Nilai DPP",
      width: 150,
      renderCell: (params) => {
        const nilai = params.value;
        if (nilai === undefined || nilai === null) return "Rp 0";
        return new Intl.NumberFormat("id-ID", {
          style: "currency",
          currency: "IDR",
          maximumFractionDigits: 0,
        }).format(nilai);
      },
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        const statusValue = params.value?.toLowerCase();
        const statusStyle: Record<string, string> = {
          submit: "border border-teal-500 text-teal-600",
          resubmit: "border border-blue-500 text-blue-600",
          request: "border border-amber-500 text-amber-600",
          "return ar": "border border-red-500 text-red-600",
        };
        const currentClass =
          statusStyle[statusValue] || "bg-gray-400 text-white";
        return (
          <div className="flex items-center h-full">
            <span className={`${currentClass} text-xs  p-1 rounded-full`}>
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
              className={`${currentClass} text-xs px-2.5 py-1 rounded-full`}
            >
              {params.value}
            </span>
          </div>
        );
      },
    },
    
    { field: "lokasidok", headerName: "Lokasi Dokumen", width: 300 },
    
  ];

  const columnsHistory: GridColDef[] = [
    { field: "workOrder", headerName: "Work Order", width: 200 },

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

    {
      field: "created_at",
      headerName: "Tanggal",
      width: 200,
      valueFormatter: (value) =>
        new Date(value).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },
     { field: "notes", headerName: "Notes", width: 200 },
  ];

  const paginationModel = { page: 0, pageSize: 5 };

  const [formTiket, setFormTiket] = useState<TiketCo>({
    workOrder: "",
    noInv: "",
    periode: "",
    dpp: "",
    project: "",
    lokasidok: "",
    cycle: "",
    action: "",
    id_Register: "",
    notes: "",
  });

  const [formRiwayat, setFormRiwayat] = useState({
    cycle: "",
    action: "",
    wo_id: "",
    workOrder: "",
    dpp: "",
    project: "",
    notes: "",
  });

  const handleAddTiket = () => {
    setShowModals(true);
  };

  const handleModalsRiwayat = async (id: string) => {
    const supabase = createClient();
    const { data } = await supabase
      .from("riwayat_co")
      .select("*")
      .eq("wo_id", id);
    setHistory(data);
    setShowModalsHistory(true);
  };

  const handleClick = (row: TiketCo) => {
    setFormTiket(row);
    setShowModalsUpdate(true);
    setFormRiwayat({
      wo_id: row.id!,
      workOrder: row.workOrder || "",
      cycle: row.cycle || "",
      action: row.action || "",
      dpp: row.dpp || "",
      project: row.project || "",
      notes: row.notes || "",
    });

    console.log(formRiwayat);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formTiket,
      action: "In Progress",
    };
    const supabase = createClient();
    try {
      const { error } = await supabase.from("db_co").insert(payload);
      if (error) throw error;

      showToast(`Tiket ${formTiket.workOrder} Successfully saved`, "success");
      setFormTiket({
        id: "",
        workOrder: "",
        noInv: "",
        periode: "",
        dpp: "",
        project: "",
        lokasidok: "",
        cycle: "",
        action: "",
        id_Register: "",
        notes: "",
      });
      // Panggil fetchApi agar data setelah insert langsung diperbarui ke UI
      await fetchApiCo();
      await fetchApiRiwayatCo();
    } catch (error) {
      console.error("Gagal mengeksekusi request:", error);
      showToast("Tiket tidak Successfully saved", "error");
    } finally {
      setShowModals(false);
    }
  };

  const handleSubmitUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formRiwayat,
      wo_id: formRiwayat.wo_id,
      workOrder: formRiwayat.workOrder,
      action: formRiwayat.action,
      cycle: formRiwayat.cycle,
      dpp: formRiwayat.dpp,
      notes: formRiwayat.notes,
    };

    console.log(payload);

    const supabase = createClient();

    try {
      setIsSubmitting(true);
      await supabase.from("db_co").update(formTiket).eq("id", formTiket.id);
      await supabase.from("riwayat_co").insert(payload);

      showToast(`Tiket ${formTiket.workOrder} Successfully saved`, "success");
      setShowModalsUpdate(false);
      // Ambil data terbaru langsung dari database setelah proses update sukses
      await fetchApiCo();
      await fetchApiRiwayatCo();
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

    if (name === "cycle" || name === "action" || name === "dpp" || name === "id_Register" || name === "notes") {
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
    setShowModals(false);
    setShowModalsUpdate(false);
  };

  // 3. Tombol refresh sekarang memanggil fetchApi database yang asli
  const handleRefresh = async () => {
    try {
      await fetchApiCo();
     showToast(`Data successfully updated.`, "success");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Toast
        {...notification}
        onClose={() => setNotification({ ...notification, open: false })}
      />

      <div className="border border-gray-200 flex justify-between p-2 items-center bg-white mb-4 rounded-xl shadow-xl">
        <div>
          <IconButton
            color="primary"
            aria-label="addtiket"
            onClick={handleAddTiket}
          >
            <NoteAdd />
          </IconButton>
          <IconButton
            color="primary"
            aria-label="refresh"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <Refresh />
          </IconButton>
        </div>

        <div>
          <TextField
            size="small"
            label="Search by WO / Ticket"
            className="w-48"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {showModals && (
        <ModalsFormTiketCo
          onClick={handleCancel}
          onInputChange={handleChange}
          onSubmit={handleSubmit}
          formTiket={formTiket}
          isSubmitting={isSubmitting}
        />
      )}

      {showModalsUpdate && (
        <FormUpdateCo
          isSubmitting={isSubmitting}
          onClick={handleCancel}
          onInputChange={handleChange}
          onSelectChange={handleSelectChange}
          onSubmit={handleSubmitUpdate}
          formTiket={formTiket}
        />
      )}

      <Paper sx={{ width: "100%" }}>
        <DataGrid
          key={filtered.length}
          rows={filtered}
          getRowId={(row) => row.id}
          columns={columns}
          autoHeight
          initialState={{ pagination: { paginationModel } }}
          loading={isLoading}
          pageSizeOptions={[5, 10, 20, 50, 100]}
          onRowClick={(params) => {
            handleModalsRiwayat(params.row.id);
          }}
          sx={{
            border: 0,
            minWidth: 700,
            fontFamily: "var(--font-poppins), sans-serif",
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: "#143B88 !important",
              color: "#ffffff !important",
            },
          }}
        />
      </Paper>

      {showModalsHitory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="px-4 rounded-lg pb-4 bg-slate-100">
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

            <Paper>
              <DataGrid
                key={history?.length}
                rows={history?.map((item) => ({
                  id: item.id,
                  workOrder: item.workOrder,
                  action: item.action,
                  cycle: item.cycle,
                  notes: item.notes,
                  created_at: item.created_at,
                }))}
                getRowId={(row) => row.id}
                columns={columnsHistory}
                autoHeight
                initialState={{ pagination: { paginationModel } }}
                loading={isLoading}
                pageSizeOptions={[5, 10, 20, 50, 100]}
                sx={{
                  border: 0,
                  minWidth: 700,
                  fontFamily: "var(--font-poppins), sans-serif",
                  "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#101828 !important",
                    color: "#ffffff !important",
                  },
                }}
              />
            </Paper>
          </div>
        </div>
      )}
    </>
  );
};
