import sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from schema import FIELDS, TABLES
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

wb = Workbook()
wb.remove(wb.active)
HEAD = PatternFill("solid", fgColor="111111")
HF = Font(bold=True, color="FFFFFF")

def text(ws, r, c, v, **kw):
    cell = ws.cell(row=r, column=c, value=v)
    cell.number_format = "@"          # plain text, so the kit reads scores like 13 and 9-1 the same way
    for k, val in kw.items():
        setattr(cell, k, val)
    return cell

def pad(ws, cols, upto=120):
    for r in range(1, upto + 1):
        for c in range(1, cols + 1):
            ws.cell(row=r, column=c).number_format = "@"

# README first
ws = wb.create_sheet("Read Me")
lines = [
    "NA REPORT — GRAPHICS DATA",
    "",
    "Type into the tabs. The Graphics Kit reads this sheet and every graphic updates.",
    "Only change the Value column on Field/Value tabs. Don't rename tabs or the left-hand labels.",
    "On table tabs (Standings, Bracket, Hosts, Ticker) keep the header row; add or remove rows below it.",
    "Wrap ticker text in **double stars** to highlight it.",
    "Ticker: rows with the same League are grouped together; the first row's Tab, Header and Color are used.",
    "Bracket: Slot names must stay as they are (QF1-A … F-B, CHAMP).",
    "Logo URLs are optional. Leave blank to show the team's initials instead.",
    "",
    "One-time setup: Share › General access › Anyone with the link › Viewer, so the kit and OBS can read it.",
]
for i, l in enumerate(lines, 1):
    c = ws.cell(row=i, column=1, value=l)
    if i == 1:
        c.font = Font(bold=True, size=14)
ws.column_dimensions["A"].width = 110

for key, (tab, rows) in FIELDS.items():
    ws = wb.create_sheet(tab)
    pad(ws, 2, len(rows) + 5)
    text(ws, 1, 1, "Field", font=HF, fill=HEAD)
    text(ws, 1, 2, "Value", font=HF, fill=HEAD)
    for i, (_, label, val) in enumerate(rows, 2):
        text(ws, i, 1, label, font=Font(bold=True))
        text(ws, i, 2, val)
    ws.column_dimensions["A"].width = 26
    ws.column_dimensions["B"].width = 44
    ws.freeze_panes = "A2"

for key, (tab, cols, rows) in TABLES.items():
    ws = wb.create_sheet(tab)
    pad(ws, len(cols), 120)
    for c, (_, h) in enumerate(cols, 1):
        text(ws, 1, c, h, font=HF, fill=HEAD)
        ws.column_dimensions[chr(64 + c)].width = 46 if h == "Item" else (30 if "Color" in h else 20)
    for r, row in enumerate(rows, 2):
        for c, v in enumerate(row, 1):
            text(ws, r, c, v)
    ws.freeze_panes = "A2"

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sheet", "NA Report Graphics Data.xlsx")
wb.save(out)
print(out, wb.sheetnames)
