import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Panel from "../common/Panel";
import type { ServiceAnalytics } from "../../types/dashboard";

interface ServiceDistributionChartProps {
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

function ServiceDistributionChart({
  data,
}: ServiceDistributionChartProps) {
  const totalBookings = data.reduce(
    (total, item) => total + item.bookings,
    0
  );

  return (
    <Panel
      title="Service Distribution"
      subtitle="Share of total bookings"
    >
      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="bookings"
              nameKey="service"
              innerRadius="62%"
              outerRadius="90%"
              paddingAngle={3}
              stroke="none"
            >
              {data.map((item, index) => (
                <Cell
                  key={item.service}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Information */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-text-primary">
            {totalBookings}
          </span>

          <span className="text-xs text-text-secondary">
            Bookings
          </span>
        </div>
      </div>

      {/* Dynamic Legend */}
      <div className="mt-4 space-y-3">
        {data.map((item, index) => {
          const percentage =
            totalBookings > 0
              ? (item.bookings / totalBookings) * 100
              : 0;

          return (
            <div
              key={item.service}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      COLORS[index % COLORS.length],
                  }}
                />

                <span className="truncate text-sm text-text-secondary">
                  {item.service}
                </span>
              </div>

              <span className="text-sm font-semibold">
                {percentage.toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

export default ServiceDistributionChart;