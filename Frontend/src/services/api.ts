import type { DashboardKPIs } from "../types/dashboard";
const API_URL = "http://127.0.0.1:8000";
export async function checkBackend() {
    const response = await fetch(`${API_URL}/`);
    if (!response.ok) {
        throw new Error("API is not healthy");
    }
    return await response.json();
}

interface UploadResponse {
    message: string;
    filename: string;
    contentType: string;
    fileSize: number;
    kpis: DashboardKPIs;
}

export async function uploadFile(file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append("file", file);  
    const response = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        body: formData
    });
    if (!response.ok) {
        throw new Error("Failed to upload file");
    }
    return await response.json();
}