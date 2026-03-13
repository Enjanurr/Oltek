from rest_framework.decorators import api_view
from django.http import HttpResponse
from io import BytesIO
import pandas as pd
import pdfplumber


def extract_tables_from_pdf(file):

    rows = []

    with pdfplumber.open(file) as pdf:

        for page_number, page in enumerate(pdf.pages):

            tables = page.extract_tables()

            if not tables:
                continue

            for table in tables:

                for row in table:

                    if row is None:
                        continue

                    rows.append(row)

    return rows


@api_view(["POST"])
def upload_pdf(request):

    file = request.FILES.get("file")

    if not file:
        return HttpResponse("No file uploaded", status=400)

    rows = extract_tables_from_pdf(file)

    if not rows:
        df = pd.DataFrame([["No tables detected in PDF"]])
    else:
        df = pd.DataFrame(rows)

    buffer = BytesIO()

    df.to_excel(buffer, index=False)

    buffer.seek(0)

    response = HttpResponse(
        buffer,
        content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )

    response["Content-Disposition"] = 'attachment; filename="logistics_data.xlsx"'

    return response