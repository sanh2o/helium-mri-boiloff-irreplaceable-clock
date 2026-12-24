#!/usr/bin/env python3
"""Generate web/data/study.json for helium-mri-boiloff-irreplaceable-clock."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "helium-mri-v1",
  "types": [
    {
      "id": "legacy",
      "label": "Legacy vented 1.5T",
      "fill_l": 1700,
      "boil_yr": 450,
      "quench_frac": 0.65,
      "note": "Pre-2005 open vent"
    },
    {
      "id": "zero_boil",
      "label": "Modern 4K cryocooler",
      "fill_l": 1700,
      "boil_yr": 20,
      "quench_frac": 0.45,
      "note": "Recondenses boil-off"
    },
    {
      "id": "low_he",
      "label": "Sealed ultra-low helium",
      "fill_l": 7,
      "boil_yr": 0,
      "quench_frac": 0.0,
      "note": "Micro-cooling loop"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
