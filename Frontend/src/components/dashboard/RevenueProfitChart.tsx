import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import Panel from "../common/Panel";
import type { ServiceAnalytics } from "../../types/dashboard";

interface RevenueProfitChartProps {
  data: ServiceAnalytics[];
}

function RevenueProfitChart({
  data,
}: RevenueProfitChartProps) {
  return (
    <Panel
      title="Revenue vs Profit"
      subtitle="Financial performance by service"
    >
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 10,
              left: 0,
              bottom: 5,
            }}
            barGap={6}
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
              tick={{ fontSize: 12, fill: "#64748b" }}
              tickFormatter={(value) =>
                Math.abs(value) >= 1000
                  ? `${value / 1000}k`
                  : String(value)
              }
            />

            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
              formatter={(value) =>
                `Rs. ${Number(value).toLocaleString("en-PK")}`
              }
            />

            <Legend
              iconType="circle"
              wrapperStyle={{ fontSize: 12 }}
            />

            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#2563eb"
              radius={[5, 5, 0, 0]}
              maxBarSize={40}
            />

            <Bar
              dataKey="profit"
              name="Profit"
              fill="#10b981"
              radius={[5, 5, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

export default RevenueProfitChart;