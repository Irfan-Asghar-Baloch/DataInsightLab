import pandas as pd

df = pd.read_csv("data/sales.csv")
print("\n--- Data Preview ---")
print(df.head())
print("\n--- Data Shape ---")
print(df.shape)

print("\n--- Columns ---")
print(df.columns.tolist())  

print("\n--- Data Types ---")
print(df.dtypes)

print("\n--- Missing Values ---")
print(df.isna().sum())

print("\n--- Duplicate Records ---")
print(df.duplicated().sum())

print("\n--- Before Cleaning ---")
print(df.shape)
df = df.drop_duplicates()

print("\n--- After Cleaning ---")
print(df.shape)

print("\n--- Cleaned Data ---")
print(df)

df["Customer"] = df["Customer"].fillna("Unknown")
print("\n--- Data After Filling Missing Values ---")
print(df)

print("\n--- Remaining Missing Values ---")
print(df.isna().sum())

incomplete_df = df[df["Amount"].isna() | df["Expense"].isna()]
print("\n--- Incomplete Records ---")
print(incomplete_df)

valid_df = df.dropna(subset=["Amount", "Expense"])
print("\n--- Valid Financial Records ---")
print(valid_df)

print("\n--- Valid Records Count ---")
print(len(valid_df))

print("\n--- Incomplete Records Count ---")
print(len(incomplete_df))

# 11. Calculate business KPIs

total_bookings = len(df)

total_customers = df.loc[
    df["Customer"] != "Unknown", "Customer"
].nunique()

recorded_revenue = df["Amount"].sum()

recorded_expenses = df["Expense"].sum()

calculated_profit = (
    valid_df["Amount"] - valid_df["Expense"]
).sum()

print("\n--- Business Analytics ---")

print("Total Bookings:", total_bookings)
print("Known Unique Customers:", total_customers)
print("Recorded Revenue:", recorded_revenue)
print("Recorded Expenses:", recorded_expenses)
print("Profit from Complete Records:", calculated_profit)

# 12. Service-wise booking count

service_bookings = df.groupby("Service").size()

print("\n--- Service-wise Bookings ---")
print(service_bookings)