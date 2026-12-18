from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import os
from services.analytics_service import (
    calculate_kpis,
    calculate_service_analytics
)

from services.validation_service import (
    validate_csv,
    MAX_FILE_SIZE
)

from services.data_quality_service import (
    calculate_data_quality
)

from services.report_service import (
    generate_pdf_report
)


app = FastAPI(
    title="DataInsightLab API",
    version="1.0.0"
)


# CORS Configuration
# Environment-based CORS configuration
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"]
)


# Health Check
@app.get("/")
def home():
    return {
        "message": "DataInsightLab Backend is running"
    }


# CSV Upload and Analysis
@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):

    content = await file.read(MAX_FILE_SIZE + 1)

    # Validate CSV
    df = validate_csv(file.filename or "", content)

    # Calculate analytics
    kpis = calculate_kpis(df)

    service_analytics = calculate_service_analytics(df)

    data_quality = calculate_data_quality(df)

    return {
        "message": "File uploaded successfully",
        "filename": file.filename,
        "contentType": file.content_type,
        "fileSize": len(content),
        "totalRows": len(df),
        "totalColumns": len(df.columns),
        "columns": df.columns.tolist(),
        "kpis": kpis,
        "serviceAnalytics": service_analytics,
        "dataQuality": data_quality
    }


# Generate PDF Report
@app.post("/api/report")
async def download_report(file: UploadFile = File(...)):

    # Read uploaded CSV
    content = await file.read(MAX_FILE_SIZE + 1)

    # Validate dataset
    df = validate_csv(file.filename or "", content)

    # Calculate analytics
    kpis = calculate_kpis(df)

    service_analytics = calculate_service_analytics(df)

    data_quality = calculate_data_quality(df)

    # Generate professional PDF
    pdf_buffer = generate_pdf_report(
        filename=file.filename or "dataset.csv",
        kpis=kpis,
        service_analytics=service_analytics,
        data_quality=data_quality
    )

    # Return downloadable PDF
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition":
                'attachment; filename="DataInsightLab_Report.pdf"'
        }
    )