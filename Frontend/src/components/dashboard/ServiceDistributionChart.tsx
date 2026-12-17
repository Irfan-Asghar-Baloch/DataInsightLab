import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import Panel from "../common/Panel";
import { serviceData } from "../../data/dashboardData";

function ServiceDistributionChart() {
  const totalBookings = serviceData.reduce(
    (total, item) => total + item.bookings,
    0
  );

  return (
    <Panel
      title="Service Distribution"
      subtitle="Share of total bookings"
    >
      <div className="flex flex-wrap items-center justify-center gap-4">

        {/* Donut Chart */}
        <div className="relative h-52 min-w-40 flex-1">

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={serviceData}
                dataKey="bookings"
                nameKey="service"
                cx="50%"
                cy="50%"
                innerRadius="62%"
                outerRadius="90%"
                paddingAngle={2}
                stroke="none"
              >
                {serviceData.map((item) => (
                  <Cell
                    key={item.service}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Label */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-slate-900">
              {totalBookings}
            </span>

            <span className="text-xs text-slate-500">
              Bookings
            </span>
          </div>

        </div>

        {/* Custom Legend */}
        <div className="min-w-32 flex-1 space-y-4">
          {serviceData.map((item) => {
            const percentage = totalBookings
              ? (item.bookings / totalBookings) * 100
              : 0;

            return (
              <div
                key={item.service}
                className="flex items-center gap-2 text-sm"
              >
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-slate-600">
                  {item.service}
                </span>

                <span className="ml-auto font-medium text-slate-900">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </Panel>
  );
}

export default ServiceDistributionChart;