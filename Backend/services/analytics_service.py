import pandas as pd


def calculate_kpis(df: pd.DataFrame):

    # Remove duplicate records
    df = df.drop_duplicates().copy()

    # Clean customer names
    df["Customer"] = (
        df["Customer"]
        .astype("string")
        .str.strip()
        .replace("", pd.NA)
    )

    # Convert financial columns into numbers
    df["Amount"] = pd.to_numeric(
        df["Amount"], errors="coerce"
    )

    df["Expense"] = pd.to_numeric(
        df["Expense"], errors="coerce"
    )

    # Total bookings
    total_bookings = len(df)

    # Recorded revenue
    total_revenue = df["Amount"].sum(min_count=1)

    # Unique known customers
    total_customers = df.loc[
        df["Customer"] != "Unknown", "Customer"
    ].nunique()

    # Records with complete financial data
    valid_df = df.dropna(
        subset=["Amount", "Expense"]
    )

    # Calculated profit
    total_profit = (
        valid_df["Amount"] - valid_df["Expense"]
    ).sum(min_count=1)

    return {
        "totalBookings": int(total_bookings),
        "recordedRevenue": (
            float(total_revenue)
            if pd.notna(total_revenue)
            else None
        ),
        "knownCustomers": int(total_customers),
        "calculatedProfit": (
            float(total_profit)
            if pd.notna(total_profit)
            else None
        ),
        "completeFinancialRecords": len(valid_df)
    }