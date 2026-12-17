
import { useState } from "react";

import MainLayout from "./components/layout/MainLayout";
import KPISection from "./components/dashboard/KPISection";
import ServiceBookingsChart from "./components/dashboard/ServiceBookingsChart";
import RevenueProfitChart from "./components/dashboard/RevenueProfitChart";
import ServiceDistributionChart from "./components/dashboard/ServiceDistributionChart";
import BackendStatus from "./components/common/BackendStatus";

import { uploadFile } from "./services/api";
import type { DashboardKPIs } from "./types/dashboard";

function App() {
  const [loading, setLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [error, setError] = useState("");

  // Store actual KPI data
  const [kpis, setKpis] =
    useState<DashboardKPIs | null>(null);

  async function handleFileUpload(file: File) {
    if (loading) return;

    setLoading(true);
    setUploadMessage("");
    setError("");
    setKpis(null);

    try {
      const result = await uploadFile(file);

      console.log("Backend response:", result);

      // Store backend KPI response
      setKpis(result.kpis);

      setUploadMessage(
        `${result.message} - ${result.filename}`
      );

    } catch (error) {
      console.error("Upload error:", error);

      setError("File upload failed. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <MainLayout onFileSelect={handleFileUpload}>
      <div className="space-y-6">

        <BackendStatus />

        {loading && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-600">
            Uploading and analyzing file...
          </div>
        )}

        {uploadMessage && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {uploadMessage}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Dynamic KPI Cards */}
        <KPISection kpis={kpis} />

        {/* Temporary sample charts */}
        <p className="text-sm text-slate-500">
          Charts currently display sample data.
        </p>

        {/* Main Analytics */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <ServiceBookingsChart />
          <RevenueProfitChart />
        </div>

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <ServiceDistributionChart />
        </div>

      </div>
    </MainLayout>
  );
}

export default App;
