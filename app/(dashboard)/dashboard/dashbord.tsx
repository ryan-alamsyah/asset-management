"use client";

import { PieChart } from "@mui/x-charts/PieChart";
import Stack from "@mui/material/Stack";
import { BarChart } from "@mui/x-charts/BarChart";
import {  useEffect, useMemo, useState } from "react";
import { useFetchApi } from "../../components/api/useFetchApi";
import { useFetchApiRiwayat } from "../../components/api/useFetchApiRiwayat";
import { CalendarMonth, LockClock } from "@mui/icons-material";
import Loading from "./Loading";
import { TextField } from "@mui/material";

import CreditScoreIcon from "@mui/icons-material/CreditScore";
import { formatRupiahShort } from "../../components/utils/formNumber";
import { LineChart } from "@mui/x-charts";

import AreaChartExample from "@/app/components/ui/AreaChart";


interface dataPrecise {
  id?: string;
  cycle: string;
  action: string;
  created_at: string;
  tiket: string;
  dpp: string;
}
interface dataCo {
  id?: string;
  cycle: string;
  action: string;
  workOrder: string;
}

interface RiwayatPrecise {
  id: string;
  cycle: string;
  action: string;
  tiket_id: string;
  tiket: string;
  created_at: string;
  dpp: string;
  project: string;
}

interface RiwayatCo {
  id: string;
  cycle: string;
  action: string;
  wo_id: string;
  created_at: string;
  dpp: string;
  project: string;
}

interface Props {
  initialData: dataPrecise[];
  dbCo: dataCo[];
  riwayat_precise: RiwayatPrecise[];
  riwayat_co: RiwayatCo[];
}

const DashboarPage = ({
  initialData,
  dbCo,
  riwayat_precise,
  riwayat_co,
}: Props) => {
  const [initialDataPrecise, setInitialDataPrecise] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryCo, setSearchQueryCo] = useState("");
  const { isLoading: isLoadingRiwayat, fetchApiRiwayat } = useFetchApiRiwayat();
  const { isLoading: isLoadingTiket } = useFetchApi();
  const loading = isLoadingRiwayat || isLoadingTiket;
  const dataGabungan = [...initialData, ...dbCo];
  const riwayatGabungan = [...riwayat_precise, ...riwayat_co];



  //
  const grouped = initialDataPrecise.reduce(
    (acc, item) => {
      const key = item.action;

      acc[key] = (acc[key] || 0) + 1;

      return acc;
    },
    {} as Record<string, number>,
  );

  // ubah ke format PieChart
  const data = Object.entries(grouped).map(([label, value], index) => ({
    id: index,
    label,
    value,
  }));

  // data BarChart
  const groupedObject = riwayatGabungan.reduce(
    (acc, item) => {
      const day = new Date(item.created_at).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "long",
      });

      if (!acc[day]) {
        acc[day] = {
          day,
          // Menyimpan timestamp asli di dalam object untuk modal sorting nanti
          _timestamp: new Date(item.created_at).getTime(),
        };
      }

      acc[day][item.action] = (acc[day][item.action] || 0) + 1;

      return acc;
    },
    {} as Record<string, any>,
  );

  // 2. Ubah Object menjadi Array dan URUTKAN berdasarkan waktu pembuatannya
  const grouped2 = Object.values(groupedObject).sort(
    (a, b) => a._timestamp - b._timestamp,
  );

  // ubah jadi array
  const chartDataArray = Object.values(grouped2);
  const last7Days = chartDataArray.slice(-7);

  const sortedRiwayat = [...riwayat_precise].sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const sortedRiwayatCo = [...riwayat_co].sort((a, b) => {
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const totalHariIni = riwayatGabungan.filter((item) => {
    if (!item.created_at) return false;

    const today = new Date().toDateString();
    const created = new Date(item.created_at).toDateString();

    return created === today;
  }).reduce((sum, item) => sum + Number(item.dpp || 0), 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();


  //invhard summary
  const totalInvhardMonthly = riwayatGabungan.filter((item) => {
    if (!item.created_at) return false;
    const date = new Date(item.created_at);

    return (
      item.cycle?.toLowerCase() === "invhard approval" &&
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  }).reduce((total, item) => total + Number(item.dpp || 0), 0);

  const totalInProgress = initialDataPrecise.filter((item) => {
    if (!item.action) return false;
    return item.action?.toLowerCase() === "in progress";
  }).reduce((acc, item) => acc + Number(item.dpp || 0), 0);

  useEffect(() => {
    fetchApiRiwayat();
  }, []);

  // filtered data precise
  const filtered = useMemo(() => {
    const dataAsal = sortedRiwayat || [];

    return dataAsal.filter((item) =>
      item.tiket?.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [sortedRiwayat, searchQuery]);

  const topTwentyNew = filtered.slice(0, 20);
{/* 
  // filtered data CO
  const filteredCo = useMemo(() => {
    const dataAsal = sortedRiwayatCo || [];

    return dataAsal.filter((item) =>
      item.workOrder.toLowerCase().includes(searchQueryCo.toLowerCase()),
    );
  }, [sortedRiwayatCo, searchQueryCo]);



  const columnsHistory: GridColDef[] = [
    { field: "workOrder", headerName: "Work Order", width: 230 },
    { field: "project", headerName: "Project", width: 250 },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => {
        const statusValue = params.value?.toLowerCase();
        const statusStyle: Record<string, string> = {
          submit: "border border-blue-500 text-blue-600",
          resubmit: "bg-blue-50 text-blue-700 border border-blue-100",
          request: "border border-amber-500 text-amber-600",
        };
        const currentClass = statusStyle[statusValue] || "bg-gray-400";
        return (
          <div className="flex items-center h-full">
            <span
              className={`${currentClass} text-xs font-semibold px-2.5 py-1 rounded-full
               ${params.value === "Return AR" ? "  bg-red-200 text-red-700  " : ""}
              `}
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
          statusStyle[statusValue] || "bg-gray-400 text-slate-500";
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
      field: "created_at",
      headerName: "Tanggal Update",
      width: 150,
      valueFormatter: (value) =>
        new Date(value).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
    },
  ];

  const paginationModel = { page: 0, pageSize: 5 };
*/}
  const day = new Date();
  const bulanTahun = day.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const days = new Date();
  const today = days.toLocaleDateString("id-Id", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const totalPie = dataGabungan.length;

  //Daily Cycle Chart
  const groupedCycle = riwayatGabungan.reduce(
    (acc, item) => {
      const month = new Date(item.created_at).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        month: "long",
      });

      if (!acc[month]) {
        acc[month] = {
          month,
          // Menyimpan timestamp asli di dalam object untuk modal sorting nanti
          _timestamp: new Date(item.created_at).getTime(),
        };
      }

      acc[month][item.cycle] = (acc[month][item.cycle] || 0) + 1;

      return acc;
    },
    {} as Record<string, any>,
  );

  // 2. Ubah Object menjadi Array dan URUTKAN berdasarkan waktu pembuatannya
  const grouped3 = Object.values(groupedCycle).sort(
    (a, b) => a._timestamp - b._timestamp,
  );

  // ubah jadi array
  const chartDataCycle = Object.values(grouped3);

  const now = new Date();
  const chartData = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);

    return {
      month: d.toLocaleString("id-ID", {
        month: "short",
      }),
      year: d.getFullYear(),
      total: 0,
    };
  });





  riwayatGabungan.forEach((item) => {
    if (!item.created_at) return;
    if (item.cycle?.toLowerCase() !== "invhard approval") return;

    const date = new Date(item.created_at);

    const index = chartData.findIndex(
      (m) =>
        m.year === date.getFullYear() &&
        m.month ===
        date.toLocaleString("id-ID", {
          month: "short",
        }),
    );

    if (index !== -1) {
      chartData[index].total += Number(item.dpp || 0);
    }
  });
  //Daily Action Chart
  const groupedAction = riwayatGabungan.reduce(
    (acc, item) => {
      const month = new Date(item.created_at).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        month: "long",
      });

      if (!acc[month]) {
        acc[month] = {
          month,
          // Menyimpan timestamp asli di dalam object untuk modal sorting nanti
          _timestamp: new Date(item.created_at).getTime(),
        };
      }

      acc[month][item.action] = (acc[month][item.action] || 0) + 1;

      return acc;
    },
    {} as Record<string, any>,
  );


  const groupedActionSorted = Object.values(groupedAction).sort(
    (a, b) => a._timestamp - b._timestamp,
  );



  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <div className="h-100% ">
        <div className="grid grid-rows-36 lg:grid-rows-22 h-screen gap-2 lg:grid-cols-10 col-span-4 ">
          {/*Daily Invoice Draft*/}
          <div className=" row-span-4 col-span-4 lg:col-span-2 rounded-md shadow overflow-hidden bg-white">
            <div className="p-2 flex justify-between">
              <div className="flex flex-col gap-1 ">
                <p className="text-start text-slate-500 font-bold lg:text-md text-xs">
                  Daily Invoice Progress
                </p>
                <p className="text-start text-slate-500 lg:text-md text-xs">
                  {today}
                </p>
              </div>

              <CalendarMonth sx={{ fontSize: "8", color: "#2E96FF" }} />
            </div>

            <span className=" flex justify-center  items-center h-16">
              <p className="text-start text-slate-500 font-bold lg:text-md text-xl">
                {`Rp ${formatRupiahShort(totalHariIni)}`}
              </p>
            </span>
          </div>

          {/*Invhard*/}
          <div className=" row-span-4 col-span-4 lg:col-span-2 rounded-md shadow overflow-hidden bg-white">
            <div className="p-2 flex justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-start text-slate-500 font-bold lg:text-md text-xs">
                  Invhard Billing Summary
                </p>
                <p className="text-start text-slate-500 lg:text-md text-xs">
                  {bulanTahun}
                </p>
              </div>

              <CreditScoreIcon sx={{ fontSize: 24, color: "#02B2AF" }} />
            </div>

            <span className=" flex justify-center  items-center h-16">
              <p className="text-start text-slate-500 font-bold lg:text-md text-xl">
                {`Rp ${formatRupiahShort(totalInvhardMonthly)}`}
              </p>
            </span>
          </div>

          {/*Doc inProgress*/}
          <div className=" row-span-4 col-span-4 lg:col-span-2 rounded-md shadow overflow-hidden bg-white">
            <div className="p-2 flex justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-start text-slate-500 font-bold lg:text-md text-xs">
                  Doc In Progress
                </p>
                <p className="text-start text-slate-500 lg:text-md text-xs">
                  {bulanTahun}
                </p>
              </div>

              <LockClock sx={{ fontSize: 24, color: "gray" }} />
            </div>

            <span className=" flex justify-center  items-center h-16">
              <p className="text-start text-slate-500 font-bold lg:text-md text-xl">
                {`Rp ${formatRupiahShort(totalInProgress)}`}
              </p>
            </span>
          </div>

          {/* Pie Chart*/}
          <div className="rounded-xl bg-white  row-span-4 col-span-4 lg:col-span-4 lg:row-span-4 relative shadow">
            <div className=" absolute h-full  w-full">
              <span className="py-2 px-4 absolute">
                <p className="text-start text-slate-500 font-bold lg:text-md text-xs">
                  Document Status
                </p>
              </span>
              <span className="h-full w-full flex justify-center items-center flex-col pr-24">
                <p className="text-gray-500 font-bold lg:text-md text-md">
                  {totalPie}
                </p>
              </span>
            </div>
            <div className="h-full z-10 ">
              <Stack
                direction="row"
                sx={{
                  height: "100%",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  justifyItems: "center",
                  alignItems: "center",
                  backgroundColor: "gren",
                }}
              >
                <PieChart
                  colors={[
                    "#ffa600",
                    "#02b2af",
                    "gray",
                    "#2E96FF",
                    "#ff69b4",
                    "#FF0000",
                    "#273338",
                  ]}
                  series={[
                    {
                      paddingAngle: 1,
                      innerRadius: "50%",
                      outerRadius: "70%",

                      data,
                    },
                  ]}
                  slotProps={{
                    legend: {
                      direction: "column",
                      position: {
                        vertical: "middle",
                        horizontal: "right",
                      },
                      padding: 5,

                      labelStyle: {
                        fontSize: 12,
                      },
                      itemMarkWidth: 6,
                      itemMarkHeight: 6,
                    },
                  }}
                />
              </Stack>
            </div>
          </div>

          {/* Bar Chart Daily*/}
          <div className="  bg-white rounded-xl lg:row-span-6 row-span-3 col-span-4 lg:col-span-4 shadow">
            <div className="pt-2 px-2">
              <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
                Daily Activity
              </p>
            </div>
            <BarChart
              dataset={last7Days}
              sx={{ paddingBottom: 1 }}
              borderRadius={6}
              yAxis={[
                {
                  disableLine: true,
                  disableTicks: true,
                },
              ]}
              xAxis={[
                {
                  scaleType: "band",
                  dataKey: "day",
                  disableLine: true,
                  disableTicks: true,
                },
              ]}
              series={[
                {
                  dataKey: "Submit",
                  label: "Submit",
                },
                {
                  dataKey: "Resubmit",
                  label: "Resubmit",
                },
                {
                  dataKey: "Request",
                  label: "Request NPK",
                },
                {
                  dataKey: "Return AR",
                  label: "Return AR",
                },
              ]}
              colors={["#5DD5BB", "#346ECB", "#FFA600", "#FF0000"]}
              slotProps={{
                legend: {
                  direction: "row",
                  position: {
                    vertical: "top",
                    horizontal: "middle",
                  },

                  labelStyle: {
                    fontSize: 12,
                    fill: "#94a3b8",
                    fontWeight: 500,
                  },
                  itemMarkWidth: 12,
                  itemMarkHeight: 12,
                  itemGap: 20,
                },
              }}
            />
          </div>

          {/* Bar Chart Cycle*/}
          <div className="  bg-white rounded-xl lg: row-span-6  col-span-4 lg:col-span-3 shadow">
            <div className="pt-2 px-2">
              <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
                Monthly Cycle
              </p>
            </div>
            <BarChart
              dataset={chartDataCycle}
              sx={{ paddingBottom: 1 }}
              borderRadius={6}
              layout="horizontal"
              yAxis={[
                {
                  disableLine: true,
                  disableTicks: true,
                  scaleType: "band",
                  dataKey: "month",
                },
              ]}
              xAxis={[
                {
                  disableLine: true,
                  disableTicks: true,
                },
              ]}
              series={[
                {
                  dataKey: "Invhard Approval",
                  label: "Invhard",
                },
                {
                  dataKey: "Invsoft Approval",
                  label: "Invsoft",
                },
                {
                  dataKey: "NPK",
                  label: "Request NPK",
                },
              ]}
              colors={["#5DD5BB", "#346ECB", "#FFA600"]}
              slotProps={{
                legend: {
                  direction: "row",
                  position: {
                    vertical: "top",
                    horizontal: "middle",
                  },

                  labelStyle: {
                    fontSize: 12,
                    fill: "#94a3b8",
                    fontWeight: 500,
                  },
                  itemMarkWidth: 12,
                  itemMarkHeight: 12,
                  itemGap: 20,
                },
              }}
            />
          </div>

          <div className="  bg-white rounded-xl lg:row-span-6 row-span-3 col-span-4 lg:col-span-3 shadow">
            <div className="pt-2 px-2">
              <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
                Invoiced Revenue
              </p>
            </div>
            <LineChart
              xAxis={[
                {
                  scaleType: "point",
                  data: chartData.map((d) => d.month),
                },
              ]}
              series={[
                {
                  label: "Total Billed Amount",
                  data: chartData.map((d) => d.total),
                },
              ]}
              yAxis={[
                {
                  valueFormatter: (value) =>
                    new Intl.NumberFormat("id-ID", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(value),
                  colorMap: {
                    type: "piecewise",
                    thresholds: [0, 10],
                    colors: ["red", "#FF3333", "#5DD5BB"],
                  },
                },
              ]}
            />
          </div>



          {/* Bar Chart Action
         <div className="  bg-white rounded-xl col-span-2 lg:col-span-6 lg:row-span-12 row-span-6 shadow">
          <div className="pt-2 px-2">
            <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
              Monthly Action
            </p>
          </div>
          <BarChart
            dataset={groupedActionSorted}
            sx={{ paddingBottom: 1 }}
            borderRadius={6}

           yAxis={[
              {
                disableLine: true,
                disableTicks: true,
              },
            ]}
            xAxis={[
              {
                scaleType: "band",
                dataKey: "month",
                disableLine: true,
                disableTicks: true,
              },
            ]}
            series={[
              {
                dataKey: "Submit",
                label: "Submit",
              },
              {
                dataKey: "Resubmit",
                label: "Resubmit",
              },
              {
                dataKey: "Request",
                label: "Request NPK",
              },
              {
                dataKey: "Return AR",
                label: "Return AR",
              },
            ]}
            colors={["#5DD5BB", "#346ECB", "#FFA600" , "#FF0000"]}
            slotProps={{
              legend: {
                direction: "row",
                position: {
                  vertical: "top",
                  horizontal: "middle",
                },

                labelStyle: {
                  fontSize: 12,
                  fill: "#94a3b8",
                  fontWeight: 500,
                },
                itemMarkWidth: 12,
                itemMarkHeight: 12,
                itemGap: 20,
              },
            }}
          />
        </div>
*/}
          <div className="  bg-white rounded-xl col-span-2 lg:col-span-6 lg:row-span-12 row-span-6 shadow">
            <div className="pt-2 px-2">
              <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
                Monthly Action
              </p>
            </div>
            <AreaChartExample
              data={groupedActionSorted}
              style={{ width: '100%', maxWidth: '100%', height: '90%' }}
              series={[
                { dataKey: 'Submit', name: 'Submit', color: '#5DD5BB' },
                { dataKey: 'Resubmit', name: 'Resubmit', color: '#346ECB' },
                { dataKey: 'Request', name: 'Request NPK', color: '#FFA600' },
                { dataKey: 'Return AR', name: 'Return AR', color: '#FF0000' },
              ]}
              xAxisKey="month"
              isAnimationActive={true}

            />
          </div>

          {/* 
        <div className="  overflow-y-scroll scrollbar-thin scrollbar-thumb-slate-300 col-span-4 lg:col-span-6 lg:row-span-8 row-span-3 rounded-lg border border-gray-300  shadow">
          <Paper>
            <DataGrid
              key={filteredCo.length}
              rows={filteredCo?.map((item) => ({
                id: item.id,
                workOrder: item.workOrder,
                project: item.project,
                action: item.action,
                cycle: item.cycle,
                dpp: item.dpp,
                created_at: item.created_at,
              }))}
              getRowId={(row) => row.id}
              columns={columnsHistory}
              autoHeight
              initialState={{ pagination: { paginationModel } }}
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
*/}
          {/*Recent Precise*/}
          
          <div className=" bg-white rounded-xl  scrollbar-thin scrollbar-thumb-slate-100  col-span-4 lg:col-span-4 lg:row-span-12 row-span-6  border border-gray-300  overflow-y-scroll">
            <div className="flex justify-between  p-2 items-center ">
              <p className="text-start px-2 text-slate-500 font-bold lg:text-md text-xs">
                Recent Ticket
              </p>
              <TextField
                size="small"
                label="Search Tiket"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  width: "150px",
                  // 1. Mengecilkan font label dan input
                  "& .MuiInputLabel-root": {
                    fontSize: "13px",
                    transform: "translate(14px, 9px) scale(1)",
                  },
                  "& .MuiInputLabel-shrink": {
                    transform: "translate(14px, -9px) scale(0.75)",
                  },
                  "& .MuiInputBase-input": {
                    fontSize: "13px",
                    padding: "6px 10px", // Perkecil padding atas-bawah (default small sekitar 8.5px)
                  },
                }}
              />
            </div>
            <table className="w-full text-left   ">
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {topTwentyNew.map((item) => (
                  <tr
                    className="hover:bg-slate-50/70 transition-colors"
                    key={item.id}
                  >
                    <td className="px-6 py-2 flex flex-col gap-1">
                      <span className="font-bold text-slate-800 lg:text-md text-xs">
                        {item.tiket}
                      </span>
                      <span className="text-slate-500 lg:text-md text-xs">
                        {item.project}
                      </span>
                    </td>

                    <td className="w-26">
                      <div className="flex flex-col gap-1">
                        <div>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full font-semibold 
                        ${item.action === "Resubmit" ? "font-semibold bg-blue-50 text-blue-700 border border-blue-100" : ""}
                              ${item.action === "Submit" ? " font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 " : ""}
                              ${item.action === "Request" ? " font-semibold bg-amber-50 text-amber-700 border border-amber-100 " : ""}
                               ${item.action === "Return AR" ? "  bg-red-100 text-red-700 border border-red-100 " : ""}
                               ${item.action === "In Progress" ? "  bg-gray-100 text-gray-700 border border-gray-100 " : ""}
                               ${item.action === "Reject" ? " bg-red-100 text-red-700 border border-red-100 " : ""}
                               `}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full 
                          ${item.action === "Resubmit" ? "bg-blue-500" : ""}
                              ${item.action === "Submit" ? "bg-emerald-500" : ""}
                              ${item.action === "Request" ? "bg-amber-500" : ""}
                                ${item.action === "Return AR" ? "bg-red-500" : ""}
                                 ${item.action === "In Progress" ? "bg-gray-500" : ""}
                                 ${item.action === "Reject" ? "bg-red-500" : ""}
                          `}
                            ></span>
                            {item.action}
                          </span>
                        </div>
                        <div>
                          <span>{item.cycle}</span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-2 text-right flex flex-col gap-1">
                      <span className="font-semibold text-slate-900 ">
                        {item.dpp
                          ? new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            maximumFractionDigits: 0,
                          }).format(Number(item.dpp))
                          : "-"}
                      </span>
                      <span>
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            },
                          )
                          : ""}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>


        </div>
      </div>
    </>
  );
};

export default DashboarPage;