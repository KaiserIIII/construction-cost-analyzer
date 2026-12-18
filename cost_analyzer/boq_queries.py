"""Record the adopted measurement basis and price independent alternatives."""
from decimal import Decimal

from .engine import allowances
from .validation import ZERO, check_fields, fixed_number, identifier, money, output, text


QUERY_FIELDS = {'query_id', 'status', 'question', 'basis', 'reason', 'source_ref', 'links'}
LINK_FIELDS = {'item_id', 'action', 'alternative_rate'}
ACTIONS = ('reference', 'omit', 'reprice', 'exclude_ohp')


def register_entry(row, name):
    check_fields(row, QUERY_FIELDS, name)
    status = row.get('status', 'open')
    if status not in ('open', 'assumed', 'resolved'):
        raise ValueError(f'{name}: status must be open, assumed or resolved')
    entry = {'query_id': identifier(row, 'query_id', name), 'status': status}
    required = {'question'}
    if status != 'open':
        required.update(('basis', 'reason'))
    if status == 'resolved':
        required.add('source_ref')
    for key in ('question', 'basis', 'reason', 'source_ref'):
        value = row.get(key, '')
        if not isinstance(value, str) or (key in required and not value.strip()):
            raise ValueError(f'{name}: {key} must be text' + (' and is required' if key in required else ''))
        entry[key] = text(value, f'{name} {key}')
    return entry


def price_link(link, item, name):
    """Use the billed quantity and rounded extension, never the raw dimension product."""
    action = link.get('action', 'reference')
    if action not in ACTIONS:
        raise ValueError(f'{name}: invalid action')
    if item['kind'] == 'daywork_rate' and action != 'reference':
        raise ValueError(f'{name}: daywork rates are reference only')
    if action == 'exclude_ohp' and item['kind'] != 'pc_sum':
        raise ValueError(f'{name}: only a PC sum can be excluded from the OH&P base')
    if action != 'reprice' and 'alternative_rate' in link:
        raise ValueError(f'{name}: alternative_rate is only valid for reprice')

    original = item.get('total')
    alternative = None
    rate = None
    if action == 'reprice':
        rate = fixed_number(link.get('alternative_rate'), f'{name} alternative_rate', maximum=10**9)
        alternative = money(Decimal(str(item['quantity'])) * rate)
    elif action == 'omit':
        alternative = ZERO
    elif action == 'exclude_ohp':
        alternative = Decimal(str(original))

    return {
        'item_id': item['item_id'], 'action': action, 'unit': item['unit'],
        'quantity': item.get('quantity'), 'rate': item['rate'], 'amount': original,
        'alternative_rate': output(rate) if rate is not None else None,
        'alternative_amount': output(alternative, 2) if alternative is not None else None,
        'amount_change': output(alternative - Decimal(str(original)), 2) if alternative is not None else None,
    }


def compare(entry, changes, bill, settings):
    direct = Decimal(str(bill['direct_cost']))
    excluded = ZERO
    for link in changes:
        direct += Decimal(str(link['amount_change']))
        if link['action'] == 'exclude_ohp':
            excluded += Decimal(str(link['amount']))
    alternative = allowances(direct, settings, ohp_exclusion=excluded)
    entry['alternative_total'] = alternative['total']
    entry['total_change'] = output(Decimal(str(alternative['total'])) - Decimal(str(bill['total'])), 2)
    return [{
        'query_id': entry['query_id'], 'label': base['label'], 'percent': base['percent'],
        'base': base['base'], 'alternative_base': other['base'],
        'amount': base['amount'], 'alternative_amount': other['amount'],
        'amount_change': output(Decimal(str(other['amount'])) - Decimal(str(base['amount'])), 2),
    } for base, other in zip(bill['breakdown'], alternative['breakdown'], strict=True)]


def query_schedules(queries, bill, settings):
    if not isinstance(queries, list) or len(queries) > 1000:
        raise ValueError('queries: provide a list of up to 1000 queries')
    if not queries:
        return {}
    items = {item['item_id']: item for item in bill['items']}
    items.update({item['item_id']: {**item, 'kind': 'daywork_rate'} for item in bill['daywork_rates']})
    register, links, effects = [], [], []
    query_ids, unresolved_items = set(), set()
    for position, row in enumerate(queries, 1):
        name = f'Query {position}'
        entry = register_entry(row, name)
        qid = entry['query_id']
        if qid in query_ids:
            raise ValueError(f'{name}: duplicated query_id ({qid})')
        query_ids.add(qid)
        records = row.get('links', [])
        if not isinstance(records, list) or len(records) + len(links) > 10000:
            raise ValueError(f'{qid}: links must be a list with at most 10000 links across all queries')
        seen, changes = set(), []
        for index, link in enumerate(records, 1):
            label = f'{qid} link {index}'
            check_fields(link, LINK_FIELDS, label)
            key = identifier(link, 'item_id', label)
            if key not in items:
                raise ValueError(f'{label}: unknown item_id ({key})')
            if key in seen:
                raise ValueError(f'{label}: duplicated item_id ({key})')
            seen.add(key)
            priced = price_link(link, items[key], label)
            links.append({'query_id': qid, **priced})
            if priced['action'] != 'reference':
                changes.append(priced)
            if entry['status'] != 'resolved' and priced['amount'] is not None:
                unresolved_items.add(key)

        entry.update(alternative_total=None, total_change=None)
        if changes:
            effects.extend(compare(entry, changes, bill, settings))
        register.append(entry)

    # A shared bill line can be reviewed under several queries, but is counted only once.
    linked = sum((Decimal(str(items[key]['total'])) for key in unresolved_items), ZERO)
    return {
        'unresolved_query_count': sum(row['status'] != 'resolved' for row in register),
        'unresolved_item_count': len(unresolved_items),
        'unresolved_direct_cost': output(linked, 2),
        'query_register': register, 'query_links': links, 'query_effects': effects,
    }
