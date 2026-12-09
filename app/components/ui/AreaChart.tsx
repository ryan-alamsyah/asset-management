'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';


interface ChartItem {
  month: string;
  year: number;
  total: number;
}

export interface AreaSeriesConfig {
  dataKey: string;
  name: string;
  color: string;
}

interface Props {
  data: ChartItem[];
  series: AreaSeriesConfig[];
  style: React.CSSProperties;
  isAnimationActive?: boolean;
  xAxisKey?: string;
}
const DEFAULT_COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088fe'];

const AreaChartExample = ({
  data,
  series = [],
  style,
  xAxisKey,
  isAnimationActive,
}: Props) => {
  {/* 
  // 1. Pindahkan useQuery ke dalam komponen
  const { data, isLoading } = useQuery({
    queryKey: ['riwayat_precise'],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('riwayat_precise')
        .select('*');
      if (error) throw error;
      return data;
    },
  });

  // 2. Olah data menggunakan useMemo agar tidak dihitung ulang setiap render
  const chartData = useMemo<ChartItem[]>(() => {
    const now = new Date();
    const months = Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 1);
      return {
        month: d.toLocaleString('id-ID', { month: 'short' }),
        year: d.getFullYear(),
        total: 0,
      };
    });

    data?.forEach((item) => {
      if (!item.created_at) return;
      if (item.cycle?.toLowerCase() !== 'invhard approval') return;

      const date = new Date(item.created_at);
      const index = months.findIndex(
        (m) =>
          m.year === date.getFullYear() &&
          m.month === date.toLocaleString('id-ID', { month: 'short' })
      );

      if (index !== -1) {
        months[index].total += Number(item.dpp || 0);
      }
    });

    return months;
  }, [data]);

  if (isLoading) {
    return <div className="p-4 text-sm text-gray-500">Memuat data grafik...</div>;
  }
*/}
  return (
    <div style={style}>
      <ResponsiveContainer width="100%" height="100%">
        {/* 3. Gunakan chartData, bukan data */}
        <AreaChart
          data={data}
          margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
        >
          <defs>
            {series?.map((item, idx) => {
              const color = item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
              const gradientId = `grad-${item.dataKey.replace(/\s+/g, '-')}`;
              return (
                <linearGradient key={gradientId} id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                </linearGradient>
              );
            })}
          </defs>

          <CartesianGrid strokeDasharray="3 3" />

          {/* 4. Sesuaikan dataKey dengan properti di chartData ("month" dan "total") */}
          <XAxis dataKey={xAxisKey} fontSize={12} />
        
          <YAxis
            width="auto"
            fontSize={12}
         
          />
  <Tooltip wrapperStyle={{fontSize: "12px"}} />
  <Legend wrapperStyle={{fontSize: '12px'}} />
{/*
          <Tooltip
            formatter={(value: number) => [
              new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                maximumFractionDigits: 0,
              }).format(value),
              'Total DPP',
            ]}
          />
 */}
 {series.map((item, idx) => {
            const color = item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
            const gradientId = `grad-${item.dataKey.replace(/\s+/g, '-')}`;

            return (
              <Area
                key={item.dataKey}
                type="monotone"
                dataKey={item.dataKey}
                name={item.name || item.dataKey}
                stroke={color}
                fillOpacity={1}
                fill={`url(#${gradientId})`}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                isAnimationActive={isAnimationActive}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AreaChartExample;