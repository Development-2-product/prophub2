"""Generate the manual state/district SQL from sql/india_states_districts.json."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'sql' / 'india_states_districts.json'
TARGET = ROOT / 'sql' / 'locations.sql'


def slug(value: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', value.lower()).strip('-')


def quote(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def main() -> None:
    raw = json.loads(SOURCE.read_text(encoding='utf-8'))['districts']
    state_names = {'Andaman and Nicobar': 'Andaman and Nicobar Islands', 'National Capital Territory of Delhi': 'Delhi'}
    rows = []
    seen = set()
    for item in raw:
        state = state_names.get(item['state'], item['state'])
        key = (state, item['district'])
        if key not in seen:
            rows.append((state, item['stateCode'], item['district']))
            seen.add(key)
    states = []
    for state, code, _ in rows:
        if (state, code) not in states:
            states.append((state, code))
    lines = [
        '-- Generated from the India state/district dataset in sql/india_states_districts.json.',
        '-- Run manually in the PostgreSQL prop_hub database. This removes the old locations table.',
        'DROP TABLE IF EXISTS locations;', 'DROP TABLE IF EXISTS cities;', 'DROP TABLE IF EXISTS states;', '',
        'CREATE TABLE states (id BIGSERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, code VARCHAR(10) NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_states_name UNIQUE (name), CONSTRAINT uq_states_code UNIQUE (code));',
        'CREATE TABLE cities (id BIGSERIAL PRIMARY KEY, state_id BIGINT NOT NULL, name VARCHAR(150) NOT NULL, slug VARCHAR(220) NOT NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_cities_slug UNIQUE (slug), CONSTRAINT fk_cities_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE);',
        'CREATE INDEX IF NOT EXISTS idx_cities_state_id ON cities(state_id);',
        '', 'INSERT INTO states (name, code) VALUES', ',\n'.join(f'({quote(state)}, {quote(code)})' for state, code in states) + ';',
        '', 'INSERT INTO cities (state_id, name, slug) SELECT states.id, source.name, source.slug FROM states JOIN (',
    ]
    selects = [f'SELECT {quote(state)} AS state_name, {quote(district)} AS name, {quote(slug(state) + "-" + slug(district))} AS slug' for state, _, district in rows]
    lines.append(' UNION ALL\n'.join(selects))
    lines.extend([') AS source ON states.name = source.state_name;', '', f'-- States: {len(states)} | District/city rows: {len(rows)}'])
    TARGET.write_text('\n'.join(lines) + '\n', encoding='utf-8')
    print(f'Generated {len(states)} states and {len(rows)} districts.')


if __name__ == '__main__':
    main()
