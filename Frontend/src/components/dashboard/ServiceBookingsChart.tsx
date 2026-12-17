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
import { serviceData } from "../../data/dashboardData";

function ServiceBookingsChart() {
  return (
    <Panel
      title="Service Bookings"
      subtitle="Number of bookings by service"
    >
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={serviceData}
            margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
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
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              domain={[0, 4]}
              tick={{ fontSize: 12, fill: "#64748b" }}
            />

            <Tooltip
              cursor={{ fill: "#f8fafc" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            />

            <Bar
              dataKey="bookings"
              name="Bookings"
              radius={[6, 6, 0, 0]}
              maxBarSize={65}
            >
              {serviceData.map((item) => (
                <Cell
                  key={item.service}
                  fill={item.color}
                />
              ))}

              <LabelList
                dataKey="bookings"
                position="top"
                fill="#334155"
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