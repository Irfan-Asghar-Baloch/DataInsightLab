from fastapi.testclient import TestClient
from api import app

client = TestClient(app)

VALID_CSV = (
    "BookingID,Customer,Service,Amount,Expense,Date\n"
    "1,Ali,Facial,3000,1000,2026-12-01\n"
    "2,Sara,Haircut,2000,500,2026-12-02\n"
)


def test_home():
    response = client.get("/")
    assert response.status_code == 200


def test_valid_csv():
    response = client.post(
        "/api/upload",
        files={
            "file": ("test.csv", VALID_CSV, "text/csv")
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert data["kpis"]["totalBookings"] == 2
    assert data["kpis"]["recordedRevenue"] == 5000
    assert data["kpis"]["calculatedProfit"] == 3500


def test_invalid_file():
    response = client.post(
        "/api/upload",
        files={
            "file": ("test.txt", "Invalid file", "text/plain")
        }
    )

    assert response.status_code == 400


def test_missing_columns():
    response = client.post(
        "/api/upload",
        files={
            "file": ("test.csv", "Name,Age\nAli,25", "text/csv")
        }
    )

    assert response.status_code == 400


def test_pdf_report():
    response = client.post(
        "/api/report",
        files={
            "file": ("test.csv", VALID_CSV, "text/csv")
        }
    )

    assert response.status_code == 200
    assert response.headers["content-type"] == "application/pdf"
    assert response.content.startswith(b"%PDF")