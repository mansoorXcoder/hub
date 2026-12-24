"""Refresh the checked-in PDF previews after editing assets/resumes/*.txt."""
from pathlib import Path
from textwrap import wrap

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen.canvas import Canvas


def render(source):
    name, role, *lines = source.read_text(encoding='utf-8').splitlines()
    pdf = Canvas(str(source.with_suffix('.pdf')), pagesize=A4, invariant=True)
    pdf.setTitle(f'{name} — {role}')
    pdf.setAuthor(name)
    width, height = A4
    pdf.setFillColor('#123349')
    pdf.rect(0, height - 142, width, 142, fill=1, stroke=0)
    pdf.setFillColor('#ffffff')
    pdf.setFont('Helvetica-Bold', 22)
    pdf.drawString(44, height - 68, name)
    pdf.setFont('Helvetica', 12)
    pdf.drawString(44, height - 99, role)
    y = height - 176
    for line in lines:
        heading = line.isupper() and len(line) < 35
        pdf.setFont('Helvetica-Bold' if heading else 'Helvetica', 11)
        pdf.setFillColor('#006e71' if heading else '#123349')
        for part in wrap(line, 88):
            if y < 45:
                raise ValueError(f'{source.name} no longer fits one page')
            pdf.drawString(44, y, part)
            y -= 21
        if not line:
            y -= 14
    pdf.save()


if __name__ == '__main__':
    for resume in (Path(__file__).resolve().parents[2] / 'assets/resumes').glob('*.txt'):
        render(resume)
