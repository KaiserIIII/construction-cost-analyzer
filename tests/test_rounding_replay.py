"""Keep the worked example tied to both the measured bill and pricing engine."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


class RoundingReplayTests(unittest.TestCase):
    def test_same_dimensions_and_rates_different_rounding_stage(self):
        with tempfile.TemporaryDirectory() as folder:
            run = subprocess.run([sys.executable, '-B', '-S', str(ROOT / 'replay_rounding.py')],
                                 cwd=folder, capture_output=True, encoding='utf-8', timeout=20)
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertEqual(list(Path(folder).iterdir()), [])
        result = json.loads(run.stdout)
        self.assertEqual(result['squared_m3'], ['1.512', '-0.072'])
        self.assertEqual(result['net_m3'], '1.44')
        self.assertEqual(result['example_3dp']['total'], 351.20)
        self.assertEqual(result['net_first_0dp'], {
            'quantity_m3': 1, 'direct_cost': 220.50, 'overheads_profit': 44.10,
            'contingency': 18.52, 'total': 283.12,
        })
        self.assertEqual(result['premature_rounding_0dp'], {
            'quantity_m3': 2, 'direct_cost': 341.00, 'overheads_profit': 68.20,
            'contingency': 28.64, 'total': 437.84,
        })
        self.assertEqual(result['difference_gbp'], '154.72')
