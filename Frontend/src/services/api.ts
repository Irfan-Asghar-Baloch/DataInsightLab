import type {
  DashboardKPIs,
  ServiceAnalytics,
  DataQuality,
} from "../types/dashboard";

//const API_URL = "http://127.0.0.1:8000";
const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
interface BackendResponse {
  message: string;
}

interface UploadResponse {
  message: string;
  filename: string;
  contentType: string;
  fileSize: number;
  totalRows: number;
  totalColumns: number;
  columns: string[];
  kpis: DashboardKPIs;
  serviceAnalytics: ServiceAnalytics[];
  dataQuality: DataQuality;
}

export async function checkBackend(): Promise<BackendResponse> {
  const response = await fetch(`${API_URL}/`);

  if (!response.ok) {
    throw new Error("Backend request failed");
  }

  return response.json();
}

export async function downloadReport(
  file: File
): Promise<Blob> {

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/report`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      typeof errorData?.detail === "string"
        ? errorData.detail
        : "Unable to generate PDF report."
    );
  }

  return response.blob();
}

export async function uploadFile(
  file: File
): Promise<UploadResponse> {

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: formData,
  });

  // Handle backend validation errors
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      typeof errorData?.detail === "string"
        ? errorData.detail
        : "Unable to upload the file."
    );
  }

  return response.json();
}