export interface DashboardKPIs {
  totalBookings: number;
  recordedRevenue: number | null;
  knownCustomers: number;
  calculatedProfit: number | null;
  completeFinancialRecords: number;
}

export interface ServiceAnalytics {
  service: string;
  bookings: number;
  revenue: number | null;
  profit: number | null;
}

export interface DataQuality {
  totalRecords: number;
  cleanedRecords: number;
  missingValues: number;
  duplicateRecords: number;
  invalidFinancialValues: number;
  invalidDates: number;
  missingByColumn: Record<string, number>;
}