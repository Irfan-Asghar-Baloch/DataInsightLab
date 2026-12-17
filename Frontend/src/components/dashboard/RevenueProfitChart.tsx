import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import Panel from "../common/Panel";
import { serviceData } from "../../data/dashboardData";

function RevenueProfitChart() {
  return (
    <Panel
      title="Revenue vs Profit"
      subtitle="Recorded revenue and calculated profit"
    >
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={serviceData}
            barGap={5}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="4 4"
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
              tickFormatter={(value) => `${value / 1000}k`}
              tick={{ fontSize: 12, fill: "#64748b" }}
            />

            <Tooltip
              cursor={{ fill: "#f8fafc" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            />

            <Legend
              iconType="circle"
              iconSize={9}
              wrapperStyle={{ fontSize: 12 }}
            />

            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#a5b4fc"
              radius={[5, 5, 0, 0]}
              maxBarSize={40}
            />

            <Bar
              dataKey="profit"
              name="Profit"
              fill="#86d9b6"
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