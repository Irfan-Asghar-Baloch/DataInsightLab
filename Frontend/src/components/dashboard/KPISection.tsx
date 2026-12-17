
import {
  CalendarCheck,
  Wallet,
  Users,
  TrendingUp,
} from "lucide-react";

import KPICard from "./KPICard";
import type { DashboardKPIs } from "../../types/dashboard";

interface KPISectionProps {
  kpis: DashboardKPIs | null;
}

function formatCurrency(value: number | null) {
  return value === null
    ? "N/A"
    : `Rs. ${value.toLocaleString("en-PK")}`;
}

function KPISection({ kpis }: KPISectionProps) {
  const kpiData = [
    {
      title: "Total Bookings",
      value: kpis ? String(kpis.totalBookings) : "—",
      description: "Records after duplicate removal",
      icon: CalendarCheck,
      iconStyle: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Recorded Revenue",
      value: kpis
        ? formatCurrency(kpis.recordedRevenue)
        : "—",
      description: "Available revenue records",
      icon: Wallet,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Known Customers",
      value: kpis ? String(kpis.knownCustomers) : "—",
      description: "Unique known customer names",
      icon: Users,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Calculated Profit",
      value: kpis
        ? formatCurrency(kpis.calculatedProfit)
        : "—",
      description: kpis
        ? `${kpis.completeFinancialRecords} complete financial records`
        : "Waiting for data",
      icon: TrendingUp,
      iconStyle: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiData.map((item) => (
        <KPICard key={item.title} {...item} />
      ))}
    </section>
  );
}

export default KPISection;
