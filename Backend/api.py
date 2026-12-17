from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from services.analytics_service import calculate_kpis
from io import BytesIO
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "DataInsightLab Backend is running"
    }

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):

    content = await file.read()

    df = pd.read_csv(BytesIO(content))
    kpis = calculate_kpis(df)
    return {
        "message": "File uploaded successfully",
        "filename": file.filename,
        "contentType": file.content_type,
        "fileSize": len(content),
        "totalRows": len(df),
        "totalColumns": len(df.columns),
        "columns": df.columns.tolist(),
        "kpis": kpis
    }