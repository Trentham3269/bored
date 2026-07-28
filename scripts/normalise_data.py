#!/usr/bin/env python3
"""Normalize data/honour-board.csv into the athletes/honour_boards/
championships/events/results schema and load it into the app's SQLite db.

Idempotent full-refresh: safe to re-run any time the source CSV changes.
Run AFTER `npm run db:migrate` has created the schema — this script only
inserts data, it does not create tables.

Column names used in the raw SQL below must be kept in sync by hand with
server/database/schema.ts — there is no shared source of truth across the
Python and TypeScript/Drizzle sides.
"""
import argparse
import csv
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CSV = ROOT / 'data' / 'honour-board.csv'
DEFAULT_DB = ROOT / 'server' / 'database' / 'app.db'

TABLES_CHILD_TO_PARENT = ['results', 'events', 'championships', 'honour_boards', 'athletes']


def get_or_create(mapping: dict, key):
    if key not in mapping:
        mapping[key] = len(mapping) + 1
    return mapping[key]


def load_rows(csv_path: Path):
    with open(csv_path, newline='', encoding='utf-8') as f:
        return list(csv.DictReader(f))


def normalise(rows):
    athletes: dict[str, int] = {}
    honour_boards: dict[str, int] = {}
    championships: dict[tuple[int, str], int] = {}
    events: dict[tuple[int, int], int] = {}
    event_location: dict[tuple[int, int], tuple[str, str]] = {}
    results: list[tuple[int, int, str, str]] = []

    for row in rows:
        name = row['Name'].strip()
        hb_name = row['Honour_Board'].strip()
        champ_name = row['Championship'].strip()
        year = int(row['Year'].strip())
        location = row['Location'].strip()
        country = row['Country'].strip()
        rtype = row['Type'].strip().lower()
        place = row['Place'].strip()

        if rtype not in ('individual', 'pairs'):
            raise ValueError(f'unexpected Type value: {row["Type"]!r}')

        athlete_id = get_or_create(athletes, name)
        hb_id = get_or_create(honour_boards, hb_name)
        champ_id = get_or_create(championships, (hb_id, champ_name))

        event_key = (champ_id, year)
        if event_key in event_location:
            if event_location[event_key] != (location, country):
                raise ValueError(
                    f'inconsistent location/country for championship_id={champ_id} year={year}: '
                    f'{event_location[event_key]} vs {(location, country)}'
                )
        else:
            event_location[event_key] = (location, country)

        event_id = get_or_create(events, event_key)
        results.append((event_id, athlete_id, rtype, place))

    return athletes, honour_boards, championships, events, event_location, results


def load_into_db(db_path: Path, athletes, honour_boards, championships, events, event_location, results):
    conn = sqlite3.connect(db_path)
    conn.execute('PRAGMA foreign_keys = ON')
    try:
        conn.execute('BEGIN')

        for table in TABLES_CHILD_TO_PARENT:
            conn.execute(f'DELETE FROM {table}')
        placeholders = ','.join('?' for _ in TABLES_CHILD_TO_PARENT)
        conn.execute(f'DELETE FROM sqlite_sequence WHERE name IN ({placeholders})', TABLES_CHILD_TO_PARENT)

        conn.executemany(
            'INSERT INTO athletes (id, name) VALUES (?, ?)',
            [(i, name) for name, i in athletes.items()]
        )
        conn.executemany(
            'INSERT INTO honour_boards (id, name) VALUES (?, ?)',
            [(i, name) for name, i in honour_boards.items()]
        )
        conn.executemany(
            'INSERT INTO championships (id, honour_board_id, name) VALUES (?, ?, ?)',
            [(i, hb_id, name) for (hb_id, name), i in championships.items()]
        )
        conn.executemany(
            'INSERT INTO events (id, championship_id, year, location, country) VALUES (?, ?, ?, ?, ?)',
            [
                (i, champ_id, year, *event_location[(champ_id, year)])
                for (champ_id, year), i in events.items()
            ]
        )
        conn.executemany(
            'INSERT INTO results (event_id, athlete_id, type, place) VALUES (?, ?, ?, ?)',
            results
        )

        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--csv', type=Path, default=DEFAULT_CSV)
    parser.add_argument('--db', type=Path, default=DEFAULT_DB)
    args = parser.parse_args()

    if not args.db.exists():
        sys.exit(f'{args.db} does not exist — run `npm run db:migrate` first.')
    if not args.csv.exists():
        sys.exit(f'{args.csv} does not exist.')

    rows = load_rows(args.csv)
    athletes, honour_boards, championships, events, event_location, results = normalise(rows)
    load_into_db(args.db, athletes, honour_boards, championships, events, event_location, results)

    print(
        f'Imported {len(athletes)} athletes, {len(honour_boards)} honour boards, '
        f'{len(championships)} championships, {len(events)} events, {len(results)} results.'
    )


if __name__ == '__main__':
    main()
