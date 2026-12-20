"""Compare two rounding stages on the same synthetic footing, without writing reports."""
from decimal import Decimal, ROUND_HALF_UP
import json
from pathlib import Path

from cost_analyzer.engine import price_boq
from cost_analyzer.measured_boq import measured_boq


def summary(bill):
    footing = next(row for row in bill['items'] if row['item_id'] == 'F01')
    return {'quantity_m3': footing['quantity'], 'direct_cost': bill['direct_cost'],
            'overheads_profit': bill['overheads_profit'], 'contingency': bill['contingency'],
            'total': bill['total']}


def replay():
    path = Path(__file__).resolve().parent / 'examples' / 'measured-boq.json'
    sample = json.loads(path.read_text(encoding='utf-8'))
    example = measured_boq(sample)
    net_first = measured_boq({**sample, 'quantity_places': 0})
    lines = [row['squared_quantity'] for row in net_first['squaring'] if row['item_id'] == 'F01']
    abstract = next(row for row in net_first['abstract'] if row['item_id'] == 'F01')

    # Deliberate counterexample. Change only the billed quantity for F01 and
    # feed both priced items back to the same allowance and rounding rules.
    early = sum(Decimal(q).quantize(Decimal(1), rounding=ROUND_HALF_UP) for q in lines)
    items = [dict(row, quantity=str(early)) if row['item_id'] == 'F01' else row
             for row in net_first['items']]
    premature = price_boq(items, sample['project'])
    difference = Decimal(str(premature['total'])) - Decimal(str(net_first['total']))
    return {'squared_m3': lines, 'net_m3': abstract['net_quantity'],
            'example_3dp': summary(example), 'net_first_0dp': summary(net_first),
            'premature_rounding_0dp': summary(premature), 'difference_gbp': format(difference, '.2f')}


if __name__ == '__main__':
    print(json.dumps(replay(), indent=2))
