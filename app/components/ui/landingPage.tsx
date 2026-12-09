"use client";

import { LineChart } from "@mui/x-charts";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/app/utils/supabase/client";
import AreaChartExample from "./AreaChart";
import { red } from "@mui/material/colors";

const LandingPage = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["riwayat_precise"],
    queryFn: async () => {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("riwayat_precise")
        .select("*");
      if (error) throw error;
      return data;
    },
  });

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

  data?.forEach((item) => {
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

  return (
    <>
      <div className="  rounded-xl h-64 shadow-2xl border border-slate-50/20">
        <div className="pt-2 px-2">
          <p className="text-start px-2 text-slate-100 font-bold lg:text-md text-xs">
            Invoiced Revenue
          </p>
        </div>

        <LineChart
          xAxis={[
            {
              scaleType: "point",
              data: chartData.map((d) => d.month),
              tickLabelStyle: {
                fill: '#FFFFFF',
              }
            }
          ]}
          series={[
            {
              label: "Amount Invoice",
              data: chartData.map((d) => d.total),
              baseline: "min",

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
                colors: ["red", "#FF3333", "#1c398e"],
              },
              tickLabelStyle: {
                fill: '#FFFFFF',
              },
            },
          ]}
        />



      </div>
    </>
  );
};

export default LandingPage;
