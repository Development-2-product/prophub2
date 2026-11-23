"""Generate the manual states/cities SQL seed from India's government directory."""
from html import unescape
from pathlib import Path
import re
from urllib.request import HTTPCookieProcessor, Request, build_opener
from http.cookiejar import CookieJar

OPENER = build_opener(HTTPCookieProcessor(CookieJar()))

STATES = [
    ('Andaman and Nicobar Islands', 'AN'), ('Andhra Pradesh', 'AP'), ('Arunachal Pradesh', 'AR'), ('Assam', 'AS'),
    ('Bihar', 'BR'), ('Chandigarh', 'CH'), ('Chhattisgarh', 'CG'), ('Dadra and Nagar Haveli and Daman and Diu', 'ND'),
    ('Delhi', 'DL'), ('Goa', 'GA'), ('Gujarat', 'GJ'), ('Haryana', 'HR'), ('Himachal Pradesh', 'HP'),
    ('Jammu and Kashmir', 'JK'), ('Jharkhand', 'JH'), ('Karnataka', 'KA'), ('Kerala', 'KL'), ('Ladakh', 'LA'),
    ('Lakshadweep', 'LD'), ('Madhya Pradesh', 'MP'), ('Maharashtra', 'MH'), ('Manipur', 'MN'), ('Meghalaya', 'ML'),
    ('Mizoram', 'MZ'), ('Nagaland', 'NL'), ('Odisha', 'OD'), ('Puducherry', 'PY'), ('Punjab', 'PB'),
    ('Rajasthan', 'RJ'), ('Sikkim', 'SK'), ('Tamil Nadu', 'TN'), ('Telangana', 'TS'), ('Tripura', 'TR'),
    ('Uttar Pradesh', 'UP'), ('Uttarakhand', 'UK'), ('West Bengal', 'WB'),
]


def slug(value: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', value.lower()).strip('-')


def sql(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def fetch_districts(code: str) -> list[str]:
    url = f'https://igod.gov.in/sg/{code}/E042/organizations'
    request = Request(url, headers={'User-Agent': 'PropHub location seed generator'})
    body = OPENER.open(request, timeout=30).read().decode('utf-8', errors='replace')
    names = re.findall(r'<a[^>]+class="[^"]*search-title[^"]*"[^>]*>(.*?)<span', body, flags=re.I | re.S)
    count_match = re.search(r"var\s+count\s*=\s*'(?P<count>\d+)'", body)
    first_match = re.search(r"var\s+items_on_first_page\s*=\s*'(?P<first>\d+)'", body)
    if count_match and first_match:
        count = int(count_match.group('count'))
        first = int(first_match.group('first'))
        if count > first:
            more_url = f'https://igod.gov.in/sg/{code}/E042/organizations_more/{first}/{count - first}'
            more_request = Request(more_url, headers={'User-Agent': 'PropHub location seed generator', 'Referer': url, 'X-Requested-With': 'XMLHttpRequest'})
            body += OPENER.open(more_request, timeout=30).read().decode('utf-8', errors='replace')
            names = re.findall(r'<a[^>]+class="[^"]*search-title[^"]*"[^>]*>(.*?)<span', body, flags=re.I | re.S)
    result = []
    for name in names:
        clean = unescape(re.sub(r'<[^>]+>', '', name)).strip()
        if clean and clean not in result:
            result.append(clean)
    return result


def main() -> None:
    districts = [(state, code, district) for state, code in STATES for district in fetch_districts(code)]
    if len(districts) < 700:
        raise RuntimeError(f'Only extracted {len(districts)} districts; refusing to write an incomplete seed')
    lines = [
        '-- Generated from the Government of India Integrated Government Online Directory.',
        '-- Run manually in the PostgreSQL prop_hub database. This replaces the old locations table.',
        'DROP TABLE IF EXISTS locations;', 'DROP TABLE IF EXISTS cities;', 'DROP TABLE IF EXISTS states;', '',
        'CREATE TABLE states (id BIGSERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, code VARCHAR(10) NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_states_name UNIQUE (name), CONSTRAINT uq_states_code UNIQUE (code));',
        'CREATE TABLE cities (id BIGSERIAL PRIMARY KEY, state_id BIGINT NOT NULL, name VARCHAR(150) NOT NULL, slug VARCHAR(220) NOT NULL, is_active BOOLEAN NOT NULL DEFAULT TRUE, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT uq_cities_slug UNIQUE (slug), CONSTRAINT fk_cities_state FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE);',
        'CREATE INDEX IF NOT EXISTS idx_cities_state_id ON cities(state_id);',
        '', 'INSERT INTO states (name, code) VALUES', ',\n'.join(f'({sql(state)}, {sql(code)})' for state, code in STATES) + ';',
        '', 'INSERT INTO cities (state_id, name, slug) SELECT states.id, source.name, source.slug FROM states JOIN (',
    ]
    city_rows = ',\n'.join(f'SELECT {sql(state)} AS state_name, {sql(district)} AS name, {sql(slug(state) + "-" + slug(district))} AS slug' + (' UNION ALL' if index < len(districts) - 1 else '') for index, (state, _, district) in enumerate(districts))
    lines.append(city_rows)
    lines.extend([') AS source ON states.name = source.state_name;', '', f'-- States: {len(STATES)} | District/city rows: {len(districts)}'])
    Path(__file__).resolve().parents[1].joinpath('sql', 'locations.sql').write_text('\n'.join(lines) + '\n', encoding='utf-8')
    print(f'Generated {len(STATES)} states and {len(districts)} district/city rows.')


if __name__ == '__main__':
    main()
