import pandas as pd
import numpy as np


def calculate_data_quality(df: pd.DataFrame):

    # Normalize empty and whitespace-only values
    data = df.replace(r"^\s*$", pd.NA, regex=True)

    # Total records
    total_records = len(df)

    # Missing values per column
    missing_by_column = data.isna().sum()

    # Total missing values
    missing_values = int(missing_by_column.sum())

    # Duplicate records
    duplicate_records = int(df.duplicated().sum())

    # Records after duplicate removal
    cleaned_records = len(df.drop_duplicates())

    # Invalid financial values
    invalid_financial_values = 0

    for column in ["Amount", "Expense"]:

        numeric_values = pd.to_numeric(
            data[column],
            errors="coerce"
        )

        numeric_values = numeric_values.replace(
            [np.inf, -np.inf],
            np.nan
        )

        invalid_values = (
            data[column].notna()
            & numeric_values.isna()
        )

        invalid_financial_values += int(
            invalid_values.sum()
        )

    # Invalid dates
    converted_dates = pd.to_datetime(
        data["Date"],
        errors="coerce",
        format="%Y-%m-%d"
    )

    invalid_dates = int(
        (
            data["Date"].notna()
            & converted_dates.isna()
        ).sum()
    )

    # Return quality report
    return {
        "totalRecords": int(total_records),
        "cleanedRecords": int(cleaned_records),
        "missingValues": missing_values,
        "duplicateRecords": duplicate_records,
        "invalidFinancialValues": invalid_financial_values,
        "invalidDates": invalid_dates,
        "missingByColumn": {
            str(column): int(count)
            for column, count in missing_by_column.items()
        }
    }