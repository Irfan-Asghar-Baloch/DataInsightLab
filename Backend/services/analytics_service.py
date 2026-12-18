import pandas as pd
import numpy as np


def clean_data(df: pd.DataFrame):
    df = df.drop_duplicates().copy()

    df["Customer"] = (
        df["Customer"]
        .astype("string")
        .str.strip()
        .replace("", pd.NA)
    )

    df["Service"] = (
        df["Service"]
        .astype("string")
        .str.strip()
        .replace("", pd.NA)
        .fillna("Unknown")
    )

    for column in ["Amount", "Expense"]:
        df[column] = pd.to_numeric(
            df[column], errors="coerce"
        ).replace([np.inf, -np.inf], np.nan)

    df["Profit"] = df["Amount"] - df["Expense"]

    return df


def safe_number(value):
    return float(value) if pd.notna(value) and np.isfinite(value) else None


def calculate_kpis(df: pd.DataFrame):
    df = clean_data(df)

    valid_df = df.dropna(
        subset=["Amount", "Expense"]
    )

    return {
        "totalBookings": int(len(df)),
        "recordedRevenue": safe_number(
            df["Amount"].sum(min_count=1)
        ),
        "knownCustomers": int(
            df.loc[
                df["Customer"] != "Unknown", "Customer"
            ].nunique()
        ),
        "calculatedProfit": safe_number(
            valid_df["Profit"].sum(min_count=1)
        ),
        "completeFinancialRecords": int(len(valid_df))
    }


def calculate_service_analytics(df: pd.DataFrame):
    df = clean_data(df)

    service_summary = df.groupby("Service").agg(
        bookings=("Service", "size"),
        revenue=("Amount", lambda x: x.sum(min_count=1)),
        profit=("Profit", lambda x: x.sum(min_count=1))
    ).reset_index()

    services = []

    for _, row in service_summary.iterrows():
        services.append({
            "service": str(row["Service"]),
            "bookings": int(row["bookings"]),
            "revenue": safe_number(row["revenue"]),
            "profit": safe_number(row["profit"])
        })

    return services