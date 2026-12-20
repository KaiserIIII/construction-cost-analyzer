"""Exercise file identity and preflight checks through the actual CLI."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
CLI = ('-m', 'cost_analyzer')


class ExportInputTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = Path(folder.name)

    def copy_input(self, source, name):
        target = self.folder / name
        target.write_bytes((ROOT / source).read_bytes())
        return target

    def invoke(self, *args):
        return subprocess.run([sys.executable, *args, '--output', self.folder], cwd=ROOT,
                              capture_output=True, encoding='utf-8', timeout=30)

    def assert_blocked(self, *args):
        def snapshot():
            return {p.name: p.read_bytes() for p in self.folder.iterdir()}

        before = snapshot()
        run = self.invoke(*args)
        after = snapshot()
        self.assertEqual(after.keys(), before.keys(), 'A report was created before the collision check')
        for name, data in before.items():
            self.assertEqual(after[name], data, name)
        self.assertEqual(run.returncode, 2, run.stderr)
        self.assertIn('overwrite', run.stderr.lower())
        self.assertIn('--output', run.stderr)

    def test_measured_bill_input_named_report_json(self):
        source = self.copy_input('examples/measured-boq.json', 'report.json')
        self.assert_blocked(*CLI, 'measured-boq', source)

    def test_bill_csv_collision_preserves_the_previous_json_report(self):
        source = self.copy_input('examples/boq.csv', 'report.csv')
        (self.folder / 'report.json').write_bytes(b'previous report')
        self.assert_blocked(*CLI, 'boq', '--input', source, '--project', ROOT / 'examples/project.json')

    def test_bill_project_is_also_an_input(self):
        project = self.copy_input('examples/project.json', 'report.json')
        self.assert_blocked(*CLI, 'boq', '--input', ROOT / 'examples/boq.csv', '--project', project)

    def test_hard_link_for_the_last_output_cannot_replace_the_source(self):
        source = self.copy_input('examples/early-estimate.json', 'estimate.json')
        try:
            (self.folder / 'report.zip').hardlink_to(source)
        except OSError as error:
            self.skipTest(f'Hard links unavailable on the temporary volume: {error}')
        self.assert_blocked(*CLI, 'estimate', source)

    def test_legacy_analyzer_protects_input_csv(self):
        source = self.copy_input('data/construction_projects.csv', 'report.csv')
        self.assert_blocked('analysis/analyzer.py', '--input', source)

    def test_unrelated_report_can_be_refreshed_in_the_input_directory(self):
        source = self.copy_input('examples/early-estimate.json', 'estimate.json')
        original = source.read_bytes()
        (self.folder / 'report.json').write_bytes(b'previous report')
        run = self.invoke(*CLI, 'estimate', source)
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertEqual(source.read_bytes(), original)
        self.assertEqual({p.name for p in self.folder.glob('report.*')},
                         {'report.json', 'report.csv', 'report.html', 'report.xlsx', 'report.zip'})
        self.assertNotEqual((self.folder / 'report.json').read_bytes(), b'previous report')
