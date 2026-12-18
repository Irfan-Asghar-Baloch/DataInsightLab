from io import BytesIO
from datetime import datetime, timezone
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    KeepTogether
)

from reportlab.graphics.shapes import Drawing, String, Rect
from reportlab.graphics.charts.piecharts import Pie


NAVY = colors.HexColor("#111E36")
BLUE = colors.HexColor("#2563EB")
GREEN = colors.HexColor("#10B981")
LIGHT = colors.HexColor("#F1F5F9")
BORDER = colors.HexColor("#E2E8F0")
MUTED = colors.HexColor("#64748B")
WHITE = colors.white

PALETTE = [
    BLUE,
    GREEN,
    colors.HexColor("#60A5FA"),
    colors.HexColor("#F59E0B"),
    colors.HexColor("#818CF8"),
    colors.HexColor("#14B8A6")
]


def money(value):
    if value is None:
        return "N/A"

    return f"Rs. {value:,.0f}"


def section_heading(title):

    table = Table(
        [[title]],
        colWidths=[515]
    )

    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), NAVY),
        ("TEXTCOLOR", (0, 0), (-1, -1), WHITE),
        ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
        ("LEFTPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
    ]))

    return table


def metric_cards(metrics):

    styles = getSampleStyleSheet()

    label_style = ParagraphStyle(
        "MetricLabel",
        parent=styles["Normal"],
        fontSize=8,
        leading=10,
        textColor=MUTED
    )

    value_style = ParagraphStyle(
        "MetricValue",
        parent=styles["Normal"],
        fontSize=12,
        leading=15,
        fontName="Helvetica-Bold",
        textColor=NAVY
    )

    cells = []

    for label, value in metrics:

        cells.append([
            Paragraph(escape(str(label)), label_style),
            Spacer(1, 4),
            Paragraph(escape(str(value)), value_style)
        ])

    table = Table(
        [cells],
        colWidths=[515 / len(metrics)] * len(metrics)
    )

    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), LIGHT),
        ("BOX", (0, 0), (-1, -1), 0.5, BORDER),
        ("INNERGRID", (0, 0), (-1, -1), 0.5, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("TOPPADDING", (0, 0), (-1, -1), 9),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
    ]))

    return table


def create_revenue_chart(services):

    drawing = Drawing(255, 160)

    ranked = sorted(
        services,
        key=lambda item: abs(item["revenue"] or 0),
        reverse=True
    )[:5]

    maximum = max(
        [
            abs(value)
            for item in ranked
            for value in [item["revenue"], item["profit"]]
            if value is not None
        ],
        default=1
    ) or 1

    drawing.add(String(
        8, 145,
        "Revenue vs Profit - Top 5",
        fontName="Helvetica-Bold",
        fontSize=10,
        fillColor=NAVY
    ))

    baseline = 175

    for index, item in enumerate(ranked):

        y = 115 - index * 22

        drawing.add(String(
            5, y + 3,
            item["service"][:13],
            fontSize=7,
            fillColor=NAVY
        ))

        for key, color, offset in [
            ("revenue", BLUE, 5),
            ("profit", GREEN, -3)
        ]:

            value = item[key]

            if value is None:
                continue

            width = abs(value) / maximum * 70

            x = baseline if value >= 0 else baseline - width

            drawing.add(Rect(
                x, y + offset,
                width, 6,
                fillColor=color,
                strokeColor=None
            ))

    drawing.add(Rect(
        30, 3, 8, 8,
        fillColor=BLUE,
        strokeColor=None
    ))

    drawing.add(String(
        42, 3, "Revenue", fontSize=8
    ))

    drawing.add(Rect(
        115, 3, 8, 8,
        fillColor=GREEN,
        strokeColor=None
    ))

    drawing.add(String(
        127, 3, "Profit", fontSize=8
    ))

    return drawing


def create_distribution_chart(services):

    drawing = Drawing(255, 160)

    drawing.add(String(
        10, 145,
        "Booking Distribution",
        fontName="Helvetica-Bold",
        fontSize=10,
        fillColor=NAVY
    ))

    ranked = sorted(
        services,
        key=lambda item: item["bookings"],
        reverse=True
    )

    labels = [
        item["service"] for item in ranked[:5]
    ]

    values = [
        item["bookings"] for item in ranked[:5]
    ]

    if len(ranked) > 5:

        labels.append("Other")

        values.append(sum(
            item["bookings"]
            for item in ranked[5:]
        ))

    if not values or sum(values) == 0:
        return drawing

    pie = Pie()

    pie.x = 5
    pie.y = 20
    pie.width = 105
    pie.height = 105
    pie.data = values
    pie.labels = None

    total = sum(values)

    for index, value in enumerate(values):

        color = PALETTE[index % len(PALETTE)]

        pie.slices[index].fillColor = color
        pie.slices[index].strokeColor = WHITE

        y = 115 - index * 17

        drawing.add(Rect(
            120, y, 8, 8,
            fillColor=color,
            strokeColor=None
        ))

        drawing.add(String(
            133, y,
            f"{labels[index][:13]} ({value / total:.0%})",
            fontSize=8,
            fillColor=NAVY
        ))

    drawing.add(pie)

    return drawing


def generate_pdf_report(
    filename,
    kpis,
    service_analytics,
    data_quality
):

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=34,
        leftMargin=34,
        topMargin=28,
        bottomMargin=32,
        title="DataInsightLab Business Performance Report"
    )

    styles = getSampleStyleSheet()

    styles.add(ParagraphStyle(
        name="ReportTitle",
        fontName="Helvetica-Bold",
        fontSize=20,
        leading=24,
        textColor=NAVY
    ))

    styles.add(ParagraphStyle(
        name="ReportSubtitle",
        fontSize=9,
        leading=12,
        textColor=MUTED
    ))

    styles.add(ParagraphStyle(
        name="ReportBody",
        fontSize=9,
        leading=12,
        textColor=NAVY
    ))

    story = []

    revenue = kpis["recordedRevenue"]
    profit = kpis["calculatedProfit"]
    bookings = kpis["totalBookings"]
    customers = kpis["knownCustomers"]
    complete = kpis["completeFinancialRecords"]

    # Calculate financial metrics only when comparable

    comparable = (
        complete == bookings
        and revenue is not None
        and profit is not None
    )

    expenses = revenue - profit if comparable else None

    margin = (
        profit / revenue * 100
        if comparable and revenue > 0
        else None
    )

    # Header

    story.append(Paragraph(
        "DataInsightLab",
        styles["ReportSubtitle"]
    ))

    story.append(Paragraph(
        "Business Performance Report",
        styles["ReportTitle"]
    ))

    story.append(Paragraph(
        "Executive Summary &amp; Business Analytics",
        styles["ReportSubtitle"]
    ))

    story.append(Spacer(1, 7))

    generated_at = datetime.now(timezone.utc).strftime(
        "%d %B %Y"
    )

    story.append(Paragraph(
        f"Dataset: {escape(filename)} | Generated: {generated_at} UTC",
        styles["ReportSubtitle"]
    ))

    story.append(Spacer(1, 12))

    # Financial Summary

    story.append(section_heading(
        "01  Financial Summary"
    ))

    story.append(Spacer(1, 5))

    story.append(metric_cards([
        ("Recorded Revenue", money(revenue)),
        ("Total Expenses", money(expenses)),
        ("Calculated Profit", money(profit)),
        (
            "Profit Margin",
            f"{margin:.2f}%" if margin is not None else "N/A"
        )
    ]))

    story.append(Spacer(1, 10))

    # Business Performance

    story.append(section_heading(
        "02  Business Performance"
    ))

    story.append(Spacer(1, 5))

    story.append(metric_cards([
        ("Total Bookings", bookings),
        ("Known Customers", customers),
        ("Complete Financial Records", complete)
    ]))

    story.append(Spacer(1, 10))

    # Service Performance

    story.append(section_heading(
        "03  Service Performance"
    ))

    story.append(Spacer(1, 5))

    rows = [
        ["Service", "Bookings", "Revenue", "Profit"]
    ]

    for item in service_analytics:

        rows.append([
            Paragraph(
                escape(str(item["service"])),
                styles["ReportBody"]
            ),
            str(item["bookings"]),
            money(item["revenue"]),
            money(item["profit"])
        ])

    service_table = Table(
        rows,
        colWidths=[170, 75, 135, 135],
        repeatRows=1
    )

    service_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), BLUE),
        ("TEXTCOLOR", (0, 0), (-1, 0), WHITE),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("ALIGN", (1, 0), (-1, -1), "RIGHT"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [
            WHITE, LIGHT
        ]),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("LINEBELOW", (0, -1), (-1, -1), 0.5, BORDER)
    ]))

    story.append(service_table)

    story.append(Spacer(1, 8))

    # Charts

    chart_table = Table(
        [[
            create_revenue_chart(service_analytics),
            create_distribution_chart(service_analytics)
        ]],
        colWidths=[257.5, 257.5]
    )

    chart_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
    ]))

    story.append(chart_table)

    story.append(Spacer(1, 8))

    # Data Quality

    story.append(KeepTogether([

        section_heading("04  Data Quality Assessment"),

        Spacer(1, 5),

        metric_cards([
            ("Total Records", data_quality["totalRecords"]),
            ("Deduplicated", data_quality["cleanedRecords"]),
            ("Missing Values", data_quality["missingValues"])
        ]),

        Spacer(1, 4),

        metric_cards([
            ("Duplicates", data_quality["duplicateRecords"]),
            ("Invalid Financials", data_quality["invalidFinancialValues"]),
            ("Invalid Dates", data_quality["invalidDates"])
        ])

    ]))

    story.append(Spacer(1, 10))

    # Dynamic Business Insights

    insights = []

    if service_analytics:

        most_booked = max(
            service_analytics,
            key=lambda item: item["bookings"]
        )

        insights.append(
            f"{most_booked['service']} is a most-booked service "
            f"with {most_booked['bookings']} bookings."
        )

        revenue_services = [
            item for item in service_analytics
            if item["revenue"] is not None
        ]

        if revenue_services:

            best_service = max(
                revenue_services,
                key=lambda item: item["revenue"]
            )

            insights.append(
                f"{best_service['service']} leads recorded "
                f"revenue at {money(best_service['revenue'])}."
            )

    if margin is not None:

        insights.append(
            f"Calculated profit margin is {margin:.2f}%."
        )

    if complete < bookings:

        insights.append(
            "Some bookings have incomplete financial data. "
            "Profit covers complete financial records only."
        )

    issues = sum([
        data_quality["missingValues"],
        data_quality["duplicateRecords"],
        data_quality["invalidFinancialValues"],
        data_quality["invalidDates"]
    ])

    if issues == 0:

        insights.append(
            "No issues detected by the implemented "
            "data quality checks."
        )

    else:

        insights.append(
            "Data quality issues detected. Review the dataset "
            "before making business decisions."
        )

    insight_section = [
        section_heading("05  Key Business Insights"),
        Spacer(1, 5)
    ]

    for insight in insights:

        insight_section.append(Paragraph(
            "- " + escape(insight),
            styles["ReportBody"]
        ))

        insight_section.append(Spacer(1, 3))

    story.append(KeepTogether(insight_section))

    # Footer

    def draw_footer(canvas, doc):

        canvas.setStrokeColor(BORDER)

        canvas.line(34, 27, A4[0] - 34, 27)

        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(MUTED)

        canvas.drawString(
            34, 15,
            "DataInsightLab | Business Analytics"
        )

        canvas.drawRightString(
            A4[0] - 34,
            15,
            f"Page {doc.page}"
        )

    document.build(
        story,
        onFirstPage=draw_footer,
        onLaterPages=draw_footer
    )

    buffer.seek(0)

    return buffer