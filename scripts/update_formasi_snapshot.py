#!/usr/bin/env python3
"""Refresh the static CPNS/PPPK 2026 formation snapshot from SSCASN's BKN API."""

import base64
import gzip
import json
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "formation-snapshot.js"
API = "https://api-rekrutmen.bkn.go.id/portal/api"
FORMASI_PAGE = "https://sscasn.bkn.go.id/daftar-formasi/"
HEADERS = {
    "Accept": "application/json",
    "Origin": "https://sscasn.bkn.go.id",
    "Referer": FORMASI_PAGE,
    "User-Agent": "CPNS-2026-formation-snapshot/1.0",
}
FIELDS = (
    "id",
    "event_id",
    "nama_event",
    "rekrutmen_id",
    "instansi",
    "jenis_pengadaan",
    "jenis_formasi",
    "nama_jabatan",
    "group_pendidikan",
    "nama_pendidikan",
    "lokasi_formasi",
    "is_disabilitas",
    "jumlah",
    "usia_min",
    "usia_max",
    "jobdesc",
    "penghasilan_min",
    "penghasilan_max",
    "is_butuh_str",
    "persyaratan",
)
STRING_FIELDS = {
    "id",
    "event_id",
    "nama_event",
    "rekrutmen_id",
    "instansi",
    "jenis_pengadaan",
    "jenis_formasi",
    "nama_jabatan",
    "group_pendidikan",
    "nama_pendidikan",
    "lokasi_formasi",
    "is_disabilitas",
    "jobdesc",
}


def fetch_json(url):
    with urlopen(Request(url, headers=HEADERS), timeout=120) as response:
        if response.status != 200:
            raise RuntimeError(f"Official endpoint returned HTTP {response.status}: {url}")
        return json.load(response)


def main():
    event_response = fetch_json(f"{API}/event")
    if event_response.get("error"):
        raise RuntimeError("The official BKN event endpoint reported an error.")

    events = [
        {"id": event["event_id"], "name": event["nama_event"]}
        for event in event_response.get("data", [])
        if "2026" in event.get("nama_event", "")
    ]
    if not events:
        raise RuntimeError("No 2026 events were returned; refusing to publish an empty snapshot.")

    records = []
    strings = []
    string_indexes = {}

    def intern(value):
        if value is None:
            return None
        if not isinstance(value, str):
            raise RuntimeError(f"Expected official text field to be a string, got {type(value).__name__}.")
        if value not in string_indexes:
            string_indexes[value] = len(strings)
            strings.append(value)
        return string_indexes[value]

    compact_events = [
        [intern(event["id"]), intern(event["name"])]
        for event in events
    ]
    for event in events:
        response = fetch_json(f"{API}/spf/{event['id']}")
        if response.get("error"):
            raise RuntimeError(f"The official BKN formation endpoint reported an error for {event['name']}.")
        for record in response.get("data", []):
            if record.get("event_id") != event["id"]:
                raise RuntimeError(f"Unexpected event ID in formation data for {event['name']}.")
            row = []
            for field in FIELDS[:-1]:
                value = record.get(field)
                row.append(intern(value) if field in STRING_FIELDS else value)
            requirements = [
                [
                    intern(item.get("nama")),
                    item.get("mandatory"),
                    intern(item.get("jenis_formasi_nama")),
                ]
                for item in (record.get("persyaratan") or [])
            ]
            row.append(requirements)
            records.append(row)

    if not records:
        raise RuntimeError("No 2026 formations were returned; refusing to publish an empty snapshot.")

    snapshot = {
        "retrieved_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "source_page": FORMASI_PAGE,
        "source_api": f"{API}/event and {API}/spf/{{event_id}}",
        "fields": list(FIELDS),
        "string_fields": [index for index, field in enumerate(FIELDS[:-1]) if field in STRING_FIELDS],
        "strings": strings,
        "events": compact_events,
        "formations": records,
    }
    compact = json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    encoded = base64.b64encode(gzip.compress(compact, compresslevel=9, mtime=0)).decode("ascii")
    OUTPUT.write_text(
        "window.CPNS_FORMASI_SNAPSHOT_GZIP = "
        + json.dumps(encoded)
        + ";\n",
        encoding="utf-8",
    )
    print(
        f"Wrote {len(records):,} official formation records from {len(events)} "
        f"2026 events to {OUTPUT.name} ({OUTPUT.stat().st_size:,} bytes)."
    )


if __name__ == "__main__":
    main()
