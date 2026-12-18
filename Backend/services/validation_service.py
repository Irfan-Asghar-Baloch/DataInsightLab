import pandas as pd
from io import BytesIO
from fastapi import HTTPException

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB

REQUIRED_COLUMNS = [
    "BookingID",
    "Customer",
    "Service",
    "Amount",
    "Expense",
    "Date"
]


def validate_csv(filename: str, content: bytes) -> pd.DataFrame:

    # 1. Validate file format
    if not filename.lower().endswith(".csv"):
        raise HTTPException(
            status_code=400,
            detail="Only CSV files are allowed."
        )

    # 2. Validate empty file
    if not content:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is empty."
        )

    # 3. Validate file size
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File size must not exceed 5 MB."
        )

    # 4. Validate CSV structure
    try:
        df = pd.read_csv(BytesIO(content))

    except (
        pd.errors.EmptyDataError,
        pd.errors.ParserError,
        UnicodeDecodeError
    ):
        raise HTTPException(
            status_code=400,
            detail="Unable to read the CSV file."
        )

    # 5. Clean column names
    df.columns = df.columns.str.strip()

    # 6. Validate required columns
    missing_columns = [
        column for column in REQUIRED_COLUMNS
        if column not in df.columns
    ]

    if missing_columns:
        raise HTTPException(
            status_code=400,
            detail=(
                "Missing required columns: "
                + ", ".join(missing_columns)
            )
        )

    # 7. Validate empty dataset
    if df.empty:
        raise HTTPException(
            status_code=400,
            detail="The CSV file contains no data records."
        )

    return df