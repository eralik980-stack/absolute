"""Command line: ``python -m app.cli import path/to/workbook.xlsx``."""

from __future__ import annotations

import argparse
import json
import sys

from .db import SessionLocal, init_db
from .etl.pipeline import import_workbook


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="boviid")
    sub = parser.add_subparsers(dest="cmd", required=True)
    imp = sub.add_parser("import", help="перенести данные из Excel-файла комплекса")
    imp.add_argument("path")
    args = parser.parse_args(argv)

    if args.cmd == "import":
        init_db()
        with SessionLocal() as session:
            report = import_workbook(session, args.path)
        sys.stdout.reconfigure(encoding="utf-8")
        print(json.dumps(report, ensure_ascii=False, indent=2, default=str))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
