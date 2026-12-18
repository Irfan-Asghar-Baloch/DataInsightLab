
// import { useState } from "react";

// import MainLayout from "./components/layout/MainLayout";
// import KPISection from "./components/dashboard/KPISection";
// import ServiceBookingsChart from "./components/dashboard/ServiceBookingsChart";
// import RevenueProfitChart from "./components/dashboard/RevenueProfitChart";
// import ServiceDistributionChart from "./components/dashboard/ServiceDistributionChart";
// import BackendStatus from "./components/common/BackendStatus";

// import { uploadFile } from "./services/api";
// import type { DashboardKPIs } from "./types/dashboard";

// function App() {
//   const [loading, setLoading] = useState(false);
//   const [uploadMessage, setUploadMessage] = useState("");
//   const [error, setError] = useState("");

//   // Store actual KPI data
//   const [kpis, setKpis] =
//     useState<DashboardKPIs | null>(null);

//   async function handleFileUpload(file: File) {
//     if (loading) return;

//     setLoading(true);
//     setUploadMessage("");
//     setError("");
//     setKpis(null);

//     try {
//       const result = await uploadFile(file);

//       console.log("Backend response:", result);

//       // Store backend KPI response
//       setKpis(result.kpis);

//       setUploadMessage(
//         `${result.message} - ${result.filename}`
//       );

//     } catch (error) {
//       console.error("Upload error:", error);

//       setError("File upload failed. Please try again.");

//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <MainLayout onFileSelect={handleFileUpload}>
//       <div className="space-y-6">

//         <BackendStatus />

//         {loading && (
//           <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-600">
//             Uploading and analyzing file...
//           </div>
//         )}

//         {uploadMessage && (
//           <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
//             {uploadMessage}
//           </div>
//         )}

//         {error && (
//           <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         {/* Dynamic KPI Cards */}
//         <KPISection kpis={kpis} />

//         {/* Temporary sample charts */}
//         <p className="text-sm text-slate-500">
//           Charts currently display sample data.
//         </p>

//         {/* Main Analytics */}
//         <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//           <ServiceBookingsChart />
//           <RevenueProfitChart />
//         </div>

//         {/* Detailed Analytics */}
//         <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
//           <ServiceDistributionChart />
//         </div>

//       </div>
//     </MainLayout>
//   );
// }

// export default App;

import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";

// Welcome Screen
import WelcomeScreen from "./components/home/WelcomeScreen";
import {  uploadFile,  downloadReport,} from "./services/api";
// Dashboard Components
import KPISection from "./components/dashboard/KPISection";
import ServiceBookingsChart from "./components/dashboard/ServiceBookingsChart";
import RevenueProfitChart from "./components/dashboard/RevenueProfitChart";
import ServiceDistributionChart from "./components/dashboard/ServiceDistributionChart";
import DataQualitySection from "./components/dashboard/DataQualitySection";
import {  LoaderCircle,  CheckCircle2,  AlertCircle,  Download,} from "lucide-react";


// Types
import type {
  DashboardKPIs,
  ServiceAnalytics,
  DataQuality,
} from "./types/dashboard";

function App() {
  // Navigation State
  const [activePage, setActivePage] =
    useState<"home" | "dashboard">("home");
  const [uploadedFile, setUploadedFile] =  useState<File | null>(null);

  const [reportLoading, setReportLoading] =  useState(false);
  // Upload States
  const [loading, setLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [error, setError] = useState("");

  // Analytics States
  const [kpis, setKpis] =
    useState<DashboardKPIs | null>(null);

  const [serviceAnalytics, setServiceAnalytics] =
    useState<ServiceAnalytics[]>([]);

  const [dataQuality, setDataQuality] =
    useState<DataQuality | null>(null);

  // File Upload Handler
  async function handleFileUpload(file: File) {
    if (loading) return;

    setError("");

    const MAX_FILE_SIZE = 5 * 1024 * 1024;

    // Validate file extension
    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Only CSV files are allowed.");
      return;
    }

    // Validate empty file
    if (file.size === 0) {
      setError("The selected file is empty.");
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setError("File size must not exceed 5 MB.");
      return;
    }

    setLoading(true);
    setUploadMessage("");

    try {
      // Send file to backend
      const result = await uploadFile(file);
      setUploadedFile(file);
      // Store analytics response
      setKpis(result.kpis);
      setServiceAnalytics(result.serviceAnalytics);
      setDataQuality(result.dataQuality);

      // Success message
      setUploadMessage(
        `${result.filename} analyzed successfully.`
      );

      // Navigate to dashboard
      setActivePage("dashboard");

    } catch (error) {
      console.error("Upload error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to analyze your file."
      );

    } finally {
      setLoading(false);
    }
  }
async function handleDownloadReport() {
  if (!uploadedFile || reportLoading || loading) return;

  setReportLoading(true);
  setError("");

  try {
    const pdfBlob = await downloadReport(uploadedFile);

    const url = URL.createObjectURL(pdfBlob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "DataInsightLab_Report.pdf";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

  } catch (error) {
    console.error("Report generation error:", error);

    setError(
      error instanceof Error
        ? error.message
        : "Unable to download report."
    );

  } finally {
    setReportLoading(false);
  }
}
  return (
    <MainLayout
      onFileSelect={handleFileUpload}
      activePage={activePage}
      onNavigate={setActivePage}
      hasData={kpis !== null}
    >
      <div className="space-y-6">

        {/* Loading State */}
        {loading && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700"
          >
            <LoaderCircle
              size={20}
              className="shrink-0 animate-spin"
            />

            Uploading and analyzing your dataset...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle
              size={20}
              className="shrink-0"
            />

            {error}
          </div>
        )}

        {/* Welcome Screen */}
        {activePage === "home" && (
          <WelcomeScreen
            onFileSelect={handleFileUpload}
          />
        )}

        {/* Analytics Dashboard */}
        {activePage === "dashboard" && kpis && (
          <div className="space-y-6">

           {/* Dashboard Heading */}
<div className="flex flex-wrap items-center justify-between gap-4">

  <div>
    <h1 className="text-2xl font-bold tracking-tight text-text-primary">
      Business Overview
    </h1>

    <p className="mt-1 text-sm text-text-secondary">
      Explore the performance of your uploaded dataset.
    </p>
  </div>

  <button
    onClick={handleDownloadReport}
    disabled={reportLoading || loading || !uploadedFile}
    className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-primary-hover"
  >
    {reportLoading ? (
      <>
        <LoaderCircle
          size={18}
          className="animate-spin"
        />

        Generating Report...
      </>
    ) : (
      <>
        <Download size={18} />

        Download PDF Report
      </>
    )}
  </button>

</div>

            {/* Upload Success Message */}
            {uploadMessage && (
              <div
                role="status"
                className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
              >
                <CheckCircle2
                  size={20}
                  className="shrink-0"
                />

                {uploadMessage}
              </div>
            )}

            {/* Dynamic KPI Cards */}
            <KPISection kpis={kpis} />

            {/* Main Analytics Charts */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

              <ServiceBookingsChart
                data={serviceAnalytics}
              />

              <RevenueProfitChart
                data={serviceAnalytics}
              />

            </div>

            {/* Additional Analytics */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

              <ServiceDistributionChart
                data={serviceAnalytics}
              />

            </div>

            {/* Data Quality Report */}
            {dataQuality && (
              <DataQualitySection
                data={dataQuality}
              />
            )}

          </div>
        )}

      </div>
    </MainLayout>
  );
}

export default App;