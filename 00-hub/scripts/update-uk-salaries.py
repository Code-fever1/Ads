#!/usr/bin/env python3
"""
Refreshes data/uk-occupations.json from the Office for National Statistics
(Annual Survey of Hours and Earnings, table 14, Open Government Licence).
Run from 00-hub: python3 scripts/update-uk-salaries.py

ONS publishes provisional figures each autumn and revises them a year later.
"""
import io
import json
import re
import urllib.request
import zipfile
from datetime import date
from pathlib import Path
from xml.etree import ElementTree

PAGE = (
    "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/"
    "datasets/occupation4digitsoc2010ashetable14"
)
# (address, SOC 2020 code, name). A three-digit code is a whole group.
OCCUPATIONS = [
    ("software-developer", "2134", "Software developer"),
    ("it-business-analyst", "2133", "IT business analyst or architect"),
    ("it-project-manager", "2131", "IT project manager"),
    ("it-manager", "2132", "IT manager"),
    ("it-network-professional", "2137", "IT network professional"),
    ("cyber-security-professional", "2135", "Cyber security professional"),
    ("it-tester", "2136", "IT quality and testing professional"),
    ("it-support-technician", "3132", "IT user support technician"),
    ("data-analyst", "3544", "Data analyst"),
    ("web-designer", "2141", "Web designer"),
    ("electrical-engineer", "2123", "Electrical engineer"),
    ("mechanical-engineer", "2122", "Mechanical engineer"),
    ("civil-engineer", "2121", "Civil engineer"),
    ("electrician", "5241", "Electrician"),
    ("plumber", "5315", "Plumber and heating installer"),
    ("nurse", "223", "Nurse"),
    ("pharmacist", "2251", "Pharmacist"),
    ("paramedic", "2255", "Paramedic"),
    ("physiotherapist", "2221", "Physiotherapist"),
    ("social-worker", "2461", "Social worker"),
    ("care-worker", "6135", "Care worker"),
    ("primary-teacher", "2314", "Primary school teacher"),
    ("secondary-teacher", "2313", "Secondary school teacher"),
    ("police-officer", "3312", "Police officer (sergeant and below)"),
    ("accountant", "2421", "Chartered or certified accountant"),
    ("solicitor", "2412", "Solicitor or lawyer"),
    ("chef", "5434", "Chef"),
    ("sales-assistant", "7111", "Sales and retail assistant"),
    ("warehouse-worker", "9252", "Warehouse operative"),
    ("receptionist", "4216", "Receptionist"),
]
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def get(url):
    request = urllib.request.Request(url, headers={"User-Agent": "toolfolio-data-refresh"})
    with urllib.request.urlopen(request, timeout=300) as response:
        return response.read()


def sheet_rows(workbook, sheet_name):
    """Rows of one sheet as {column letter: value}."""
    book = zipfile.ZipFile(io.BytesIO(workbook))
    shared = []
    if "xl/sharedStrings.xml" in book.namelist():
        for item in ElementTree.fromstring(book.read("xl/sharedStrings.xml")).findall("m:si", NS):
            shared.append("".join(t.text or "" for t in item.iter("{%s}t" % NS["m"])))
    targets = {r.get("Id"): r.get("Target") for r in ElementTree.fromstring(book.read("xl/_rels/workbook.xml.rels"))}
    sheets = ElementTree.fromstring(book.read("xl/workbook.xml")).find("m:sheets", NS)
    sheet = next(s for s in sheets if s.get("name") == sheet_name)
    path = "xl/" + targets[sheet.get(REL)].lstrip("/").removeprefix("xl/")
    for row in ElementTree.fromstring(book.read(path)).iter("{%s}row" % NS["m"]):
        values = {}
        for cell in row.findall("m:c", NS):
            column = re.match(r"[A-Z]+", cell.get("r")).group(0)
            value = cell.find("m:v", NS)
            if value is None:
                inline = cell.find(".//m:t", NS)  # text stored in the cell itself
                if inline is not None:
                    values[column] = inline.text
                continue
            values[column] = shared[int(value.text)] if cell.get("t") == "s" else value.text
        yield values


def number(value):
    try:
        return round(float(value))
    except (TypeError, ValueError):
        return None  # ONS writes "x" where an estimate is too uncertain to show


def main():
    page = get(PAGE).decode("utf-8", "replace")
    links = re.findall(r'href="(/file\?uri=[^"]+?/(\d{4})(provisional|revised)/[^"]+\.zip)"', page)
    if not links:
        raise SystemExit("No download link found on the ONS page")
    path, year, release = links[0]  # newest first
    archive = zipfile.ZipFile(io.BytesIO(get("https://www.ons.gov.uk" + path)))
    name = next(n for n in archive.namelist() if re.search(r"14\.7a\s+Annual pay - Gross", n))

    found = {}
    for row in sheet_rows(archive.read(name), "Full-Time"):
        code = row.get("B", "").lstrip("'")
        if code:
            found[code] = row

    occupations = []
    for slug, code, title in OCCUPATIONS:
        row = found.get(code)
        if row is None or number(row.get("D")) is None:
            raise SystemExit(f"No median for {title} ({code})")
        occupations.append(
            {
                "slug": slug,
                "soc": code,
                "name": title,
                "p10": number(row.get("H")),
                "p25": number(row.get("J")),
                "median": number(row.get("D")),
                "p75": number(row.get("O")),
                "p90": number(row.get("Q")),
            }
        )

    out = {"checkedOn": date.today().isoformat(), "year": int(year), "release": release, "occupations": occupations}
    Path(__file__).resolve().parent.parent.joinpath("data/uk-occupations.json").write_text(json.dumps(out, indent=2) + "\n")
    print(f"Saved {len(occupations)} occupations from ASHE {year} {release}")


if __name__ == "__main__":
    main()
