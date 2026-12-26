"""Independently check the published fixtures without a browser or network."""
from pathlib import Path
import json, math

def check(data):
    wall, roll = data['wall'], data['roll']
    width, pitch = wall['width'], roll['width']
    points = wall['ceiling_points']
    n = math.ceil(width / pitch)
    excess = (n * pitch - width) / 2
    def height(x):
        for (a, u), (b, v) in zip(points, points[1:]):
            if a <= x <= b:
                return u + (v - u) * (x - a) / (b - a)
        raise ValueError(x)
    blanks = []
    for i in range(n):
        a, b = max(0, pitch*i-excess), min(width, pitch*(i+1)-excess)
        top = max([height(a), height(b)] + [y for x,y in points if a < x < b])
        blanks.append(round(top + roll['trim'], 6))
    assert blanks == data['expected']['blanks']
    stock = data['expected']['rolls']
    period = roll['repeat']
    seen = []
    for row in stock:
        end = 0
        for name, start in row['cuts']:
            i = int(name[1:]) - 1
            assert start >= end - 1e-6
            if period:
                phase = max(blanks) - blanks[i] + (i % 2) * period / 2
                delta = (start - phase) / period
                assert abs(delta-round(delta)) < 1e-6
            end = start + blanks[i]
            seen.append(i)
        tail = roll['length'] - roll['reserve'] - end
        assert tail >= -1e-6 and abs(tail-row['tail']) < 1e-6
    assert sorted(seen) == list(range(n))
    assert len(stock) == data['expected']['roll_count']
    print(data['url'], n, 'strips,', len(stock), 'rolls,', sum(blanks), 'inches of blanks')

if __name__ == '__main__':
    for case in json.loads(Path(__file__).with_name('examples.json').read_text(encoding='utf8')):
        check(case)
