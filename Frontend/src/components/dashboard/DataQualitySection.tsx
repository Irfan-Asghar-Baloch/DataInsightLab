import {
  ShieldCheck,
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  CalendarX,
  CircleDollarSign,
} from "lucide-react";

import type { DataQuality } from "../../types/dashboard";

interface DataQualitySectionProps {
  data: DataQuality;
}

function DataQualitySection({
  data,
}: DataQualitySectionProps) {

  const metrics = [
    {
      label: "Total Records",
      value: data.totalRecords,
      icon: Database,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Cleaned Records",
      value: data.cleanedRecords,
      icon: CheckCircle2,
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Missing Values",
      value: data.missingValues,
      icon: AlertCircle,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Duplicate Records",
      value: data.duplicateRecords,
      icon: Copy,
      color: "text-purple-600 bg-purple-50",
    },
    {
      label: "Invalid Financial Values",
      value: data.invalidFinancialValues,
      icon: CircleDollarSign,
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Invalid Dates",
      value: data.invalidDates,
      icon: CalendarX,
      color: "text-orange-600 bg-orange-50",
    },
  ];

  return (
    <section className="rounded-2xl border border-border bg-white p-6">

      <div className="mb-6 flex items-center gap-3">
        <ShieldCheck
          size={26}
          className="text-green-600"
        />

        <div>
          <h2 className="text-lg font-semibold">
            Data Quality Report
          </h2>

          <p className="text-sm text-text-secondary">
            Review the quality of your uploaded dataset.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-border p-4"
            >
              <div className="flex items-center gap-3">

                <div className={`rounded-lg p-3 ${metric.color}`}>
                  <Icon size={22} />
                </div>

                <div>
                  <p className="text-sm text-text-secondary">
                    {metric.label}
                  </p>

                  <p className="text-2xl font-bold">
                    {metric.value.toLocaleString()}
                  </p>
                </div>

              </div>
            </div>
          );
        })}

      </div>

      <p className="mt-3 text-xs text-text-secondary">
        Cleaned records represent records remaining after
        duplicate removal.
      </p>

      <div className="mt-6">

        <h3 className="mb-4 font-semibold">
          Missing Values by Column
        </h3>

        <div className="divide-y divide-border">

          {Object.entries(data.missingByColumn).map(
            ([column, count]) => (
              <div
                key={column}
                className="flex justify-between py-3 text-sm"
              >
                <span>{column}</span>

                <span
                  className={
                    count > 0
                      ? "font-medium text-red-600"
                      : "font-medium text-green-600"
                  }
                >
                  {count}
                </span>
              </div>
            )
          )}

        </div>
      </div>

    </section>
  );
}

export default DataQualitySection;