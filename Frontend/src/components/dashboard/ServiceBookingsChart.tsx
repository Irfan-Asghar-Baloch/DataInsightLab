import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

import Panel from "../common/Panel";
import type { ServiceAnalytics } from "../../types/dashboard";

interface ServiceBookingsChartProps {
  data: ServiceAnalytics[];
}

const COLORS = [
  "#2563eb",
  "#60a5fa",
  "#10b981",
  "#34d399",
  "#818cf8",
  "#f59e0b",
];

function ServiceBookingsChart({
  data,
}: ServiceBookingsChartProps) {
  return (
    <Panel
      title="Service Bookings"
      subtitle="Number of bookings by service"
    >
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 25,
              right: 10,
              left: -20,
              bottom: 5,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="service"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#64748b" }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              domain={[0, "auto"]}
              tick={{ fontSize: 12, fill: "#64748b" }}
            />

            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
            />

            <Bar
              dataKey="bookings"
              name="Bookings"
              radius={[6, 6, 0, 0]}
              maxBarSize={55}
            >
              {data.map((item, index) => (
                <Cell
                  key={item.service}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}

              <LabelList
                dataKey="bookings"
                position="top"
                fill="#475569"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

export default ServiceBookingsChart;