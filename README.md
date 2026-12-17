# DataInsightLab

A data analytics platform designed to transform raw business data into meaningful insights through interactive dashboards.

## Project Overview

DataInsightLab allows users to upload CSV files, process business data, and visualize key performance indicators.

The project is being developed as a foundation for an AI-powered business intelligence platform.

## Current Features

- CSV file upload
- Frontend and backend integration
- Data cleaning and duplicate removal
- Automated KPI calculations
- Dynamic KPI cards
- Dashboard with sample charts
- REST API integration

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

### Backend
- Python
- FastAPI
- Pandas
- NumPy
- Uvicorn

## System Architecture

React Frontend → FastAPI Backend → Pandas Data Processing → JSON Response → Analytics Dashboard

## Getting Started

### Backend Setup

Navigate to the Backend directory:

    cd Backend

Create a virtual environment:

    python -m venv .venv

Activate the virtual environment on Windows:

    .\.venv\Scripts\Activate.ps1

Install dependencies:

    python -m pip install -r requirements.txt

Start the backend server:

    python -m uvicorn api:app --reload

API documentation: http://127.0.0.1:8000/docs

### Frontend Setup

Open a separate terminal in the Frontend directory:

    npm ci
    npm run dev

Application URL: http://localhost:5173

## Development Roadmap

- Dynamic analytics charts
- Excel file support
- Advanced data validation
- Automated business insights
- Report generation
- Machine learning integration
- AI-powered recommendations
- Cloud deployment

## Project Status

Under active development.

## Author

Irfan Asghar