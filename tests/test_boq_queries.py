import copy
import unittest

from cost_analyzer.examples import measured_boq_example
from cost_analyzer.measured_boq import measured_boq


def query(query_id='Q1', *links):
    return {
        'query_id': query_id, 'status': 'assumed',
        'question': 'Which package includes the footing?',
        'basis': 'Measure the footing separately.',
        'reason': 'The package description covers the floor only.',
        'links': list(links),
    }


def case(*queries):
    return {**measured_boq_example(), 'quantity_places': 0, 'queries': list(queries)}


class QueryTests(unittest.TestCase):
    def test_register_deduplicates_unresolved_cost_and_preserves_original_bill(self):
        data = case(
            query('Q1', {'item_id': 'F01'}, {'item_id': 'D01'}),
            dict(query('Q2', {'item_id': 'F01'}), status='open'),
            dict(query('Q3', {'item_id': 'PC01'}), status='resolved', source_ref='Instruction 1'),
            {'query_id': 'Q4', 'question': 'What is the price date?'},
        )
        before = copy.deepcopy(data)
        result = measured_boq(data)
        self.assertEqual(data, before)
        self.assertEqual(result['inputs'], before)
        self.assertEqual([q['status'] for q in result['query_register']],
                         ['assumed', 'open', 'resolved', 'open'])
        self.assertEqual(result['unresolved_query_count'], 3)
        self.assertEqual(result['unresolved_item_count'], 1)
        self.assertEqual(result['unresolved_direct_cost'], 120.50)
        self.assertIsNone(result['query_links'][1]['amount'])
        self.assertIsNone(result['query_register'][0]['alternative_total'])
        self.assertFalse(result['query_effects'])
        del data['queries']
        original = measured_boq(data)
        self.assertNotIn('query_register', original)
        for field in ('items', 'daywork_rates', 'abstract', 'breakdown', 'total'):
            self.assertEqual(original[field], result[field])

    def test_independent_alternatives_reuse_rounded_quantities_and_cost_sequence(self):
        result = measured_boq(case(
            query('Q1', {'item_id': 'F01', 'action': 'omit'}, {'item_id': 'PC01'}),
            query('Q2', {'item_id': 'PC01', 'action': 'exclude_ohp'}),
            query('Q3', {'item_id': 'F01', 'action': 'reprice', 'alternative_rate': '130.005'}),
        ))
        self.assertEqual(result['direct_cost'], 220.50)
        self.assertEqual(result['total'], 283.12)
        self.assertEqual(result['unresolved_direct_cost'], 220.50)
        rows = result['query_register']
        self.assertEqual([r['alternative_total'] for r in rows], [128.40, 261.72, 295.33])
        self.assertEqual([r['total_change'] for r in rows], [-154.72, -21.40, 12.21])
        self.assertEqual(result['query_links'][-1]['alternative_amount'], 130.01)
        self.assertEqual(result['query_links'][0]['alternative_amount'], 0)
        effects = {r['label']: r for r in result['query_effects'] if r['query_id'] == 'Q2'}
        self.assertEqual(effects['overheads_profit']['alternative_base'], 120.50)
        self.assertEqual(effects['overheads_profit']['amount_change'], -20)
        self.assertEqual(effects['contingency']['amount_change'], -1.40)
        self.assertEqual(effects['direct_cost']['amount_change'], 0)

    def test_multiple_changes_all_cost_layers_and_replay(self):
        data = case(query('Q1', {'item_id': 'F01', 'action': 'reprice', 'alternative_rate': 200},
                          {'item_id': 'PC01', 'action': 'exclude_ohp'}))
        data['project'].update(preliminaries_pct=10, fees_pct=5, vat_pct=20)
        result = measured_boq(data)
        # Direct 300 + prelims 30 + 20% of 230 + contingency 26.32 + fees 20.12 + VAT 84.49
        self.assertEqual(result['query_register'][0]['alternative_total'], 506.93)
        self.assertEqual(measured_boq(result['inputs']), result)
        data['measurements'][0]['dimensions'][0] = '4.5'
        revised = measured_boq(data)
        self.assertEqual(revised['query_links'][0]['quantity'], 2)
        self.assertEqual(revised['query_links'][0]['alternative_amount'], 400)
        self.assertEqual(revised['unresolved_direct_cost'], 341)

    def test_omit_every_line_and_zero_rate_are_real_scenarios(self):
        data = case(query('Q1', {'item_id': 'F01', 'action': 'omit'},
                          {'item_id': 'PC01', 'action': 'reprice', 'alternative_rate': 0}))
        row = measured_boq(data)['query_register'][0]
        self.assertEqual(row['alternative_total'], 0)
        self.assertEqual(row['total_change'], -283.12)

    def test_status_requires_a_reason_and_resolution_evidence(self):
        for updates, error in [
            ({'status': 'done'}, 'status'), ({'basis': ''}, 'basis'),
            ({'reason': '  '}, 'reason'), ({'status': 'resolved'}, 'source_ref'),
            ({'source_ref': ['test']}, 'source_ref'), ({'query_id': ''}, 'query_id'),
            ({'question': ''}, 'question'), ({'link': []}, 'unknown field'),
            ({'links': {}}, 'links'),
        ]:
            with self.subTest(updates=updates), self.assertRaisesRegex(ValueError, error):
                measured_boq(case({**query(), **updates}))
        with self.assertRaisesRegex(ValueError, 'duplicated'):
            measured_boq(case(query(), query(' Q1 ')))
        with self.assertRaisesRegex(ValueError, 'queries'):
            measured_boq({**case(), 'queries': None})

    def test_no_dangling_links_implicit_changes_or_daywork_extensions(self):
        for link, error in [
            ({'item_id': 'X'}, 'item_id'), ({'item_id': ' PC01 '}, 'duplicated'),
            ({'item_id': 'D01', 'action': 'omit'}, 'daywork'),
            ({'item_id': 'F01', 'action': 'exclude_ohp'}, 'PC'),
            ({'item_id': 'F01', 'action': 'reprice'}, 'alternative_rate'),
            ({'item_id': 'F01', 'action': 'reprice', 'alternative_rate': -1}, 'alternative_rate'),
            ({'item_id': 'F01', 'action': 'reprice', 'alternative_rate': '1.0000001'}, 'alternative_rate'),
            ({'item_id': 'F01', 'action': 'omit', 'alternative_rate': 0}, 'alternative_rate'),
            ({'item_id': 'F01', 'action': 'drop'}, 'action'),
            ({'item_id': 'F01', 'value': 9}, 'unknown field'),
        ]:
            with self.subTest(link=link), self.assertRaisesRegex(ValueError, error):
                measured_boq(case(query('Q1', {'item_id': 'PC01'}, link)))
