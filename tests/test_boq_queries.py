import copy
import csv
import io
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

from cost_analyzer.examples import measured_boq_example
from cost_analyzer.measured_boq import measured_boq
from cost_analyzer.web import prepare_export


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
    def test_browser_and_cli_example_keep_the_same_adopted_price(self):
        example = measured_boq_example()
        path = Path(__file__).resolve().parents[1] / 'examples' / 'measured-boq.json'
        self.assertEqual(example, json.loads(path.read_text(encoding='utf-8')))
        result = measured_boq(example)
        self.assertEqual(result['total'], 351.20)
        self.assertEqual(result['unresolved_direct_cost'], 273.52)
        self.assertEqual([q['alternative_total'] for q in result['query_register']],
                         [329.80, 368.76, None])
        self.assertEqual([q['total_change'] for q in result['query_register']],
                         [-21.40, 17.56, None])

    def test_exports_include_safe_traceable_alternatives_and_excel_checks(self):
        data = case(
            dict(query('Q1', {'item_id': 'PC01', 'action': 'exclude_ohp'}),
                 reason='<example>', source_ref='=Example()'),
            query('Q2', {'item_id': 'F01', 'action': 'reprice', 'alternative_rate': '130.005'}),
            query('Q3', {'item_id': 'F01'}),
        )
        payload = {'tool': 'measured-boq', 'inputs': data, 'format': 'zip', 'language': 'bilingual'}
        contents, _, _ = prepare_export(payload)
        with ZipFile(io.BytesIO(contents)) as archive:
            self.assertEqual(json.loads(archive.read('inputs.json')), data)
            html = archive.read('report.html').decode()
            self.assertIn('疑问记录 / Query register', html)
            self.assertIn('Do not add the changes', html)
            self.assertIn('&lt;example&gt;', html)
            self.assertNotIn('<example>', html)
            registers = archive.read('tables/query_register.csv').decode('utf-8-sig')
            self.assertIn("'=Example()", registers)
            csv_rows = list(csv.DictReader(io.StringIO(archive.read('report.csv').decode('utf-8-sig'))))
            changes = [r for r in csv_rows if r['field'] == 'total_change']
            self.assertEqual([(r['value'], r['unit']) for r in changes],
                             [('-21.4', 'money'), ('12.21', 'money'), ('', 'money')])
            with ZipFile(io.BytesIO(archive.read('estimate.xlsx'))) as workbook:
                manifest = workbook.read('xl/workbook.xml').decode()
                for name in ('Queries', 'Query links', 'Query effects'):
                    self.assertIn(f'name="{name}"', manifest)
                sheets = ''.join(workbook.read(n).decode() for n in workbook.namelist()
                                 if n.startswith('xl/worksheets/'))
                self.assertNotIn('<f>Example()', sheets)
                self.assertIn('排除该笔 PC 金额', sheets)
                self.assertIn('<v>-21.4</v>', sheets)
                self.assertRegex(sheets, r"SUM\('Query effects'![A-Z]+5:[A-Z]+10\)-Queries![A-Z]+5")
                self.assertRegex(sheets, r"SUM\('Query effects'![A-Z]+11:[A-Z]+16\)-Queries![A-Z]+6")
                self.assertRegex(sheets, r"SUM\('Query links'!J6:J6\)-'Query effects'!H11")
                self.assertIn("ROUND(Queries!G5-Queries!H5-Summary!D11,2)", sheets)

    def test_check_differences_use_reported_data_and_mixed_item_links(self):
        from cost_analyzer.reporting import report_xlsx
        from xml.etree import ElementTree as ET
        result = measured_boq(case(
            query('R', {'item_id':'D01'}),
            query('A', {'item_id':'F01','action':'omit'}, {'item_id':'PC01'}),
        ))
        self.assertEqual([link['amount_change'] for link in result['query_links']], [None, -120.50, None])
        # Simulate a report mismatch without changing any bill or input.
        result['query_links'][1]['amount_change'] += 2
        result['query_register'][1]['alternative_total'] += 1
        with ZipFile(io.BytesIO(report_xlsx(result))) as book:
            ns = {'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
            names = ET.fromstring(book.read('xl/workbook.xml')).findall('.//s:sheet',ns)
            checks = next(i for i,s in enumerate(names,1) if s.get('name')=='Checks')
            root = ET.fromstring(book.read(f'xl/worksheets/sheet{checks}.xml'))
            cached = {cell.findtext('s:f',namespaces=ns):float(cell.findtext('s:v',namespaces=ns))
                      for cell in root.findall('.//s:c',ns) if cell.find('s:f',ns) is not None}
        self.assertEqual(cached["ROUND(SUM('Query links'!J6:J7)-'Query effects'!H5,2)"], 2)
        self.assertEqual(cached['ROUND(Queries!G6-Queries!H6-Summary!D11,2)'], 1)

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
