# One footing, two totals · 同一条基础，两个总价

[Input / 输入](../examples/measured-boq.json) · [Replay / 演示](../replay_rounding.py) · [Test / 测试](../tests/test_rounding_replay.py) · [Measured BOQ / 计量到清单](measured-boq.md)

Two strips meet at a junction. The sketch counts the overlap twice. If the bill calls for whole cubic metres, should you round each line before subtracting the overlap?

两条基础在交接处重叠。按长度分别列式时，交接处多算了一次。如果清单要求工程量取整，应先把每条记录取整，还是先扣掉重复部分？

Run from the source root with Python 3.10+. The script reads the bundled example and prints the comparison. 在源码根目录执行，只需 Python 3.10+ 标准库。

```sh
python -S replay_rounding.py
```

| Record · 记录 | Dimensions · 尺寸 | Volume · 体积 |
| --- | --- | ---: |
| M01 · Two strips · 两条基础 | 2 × 4.2 × 0.6 × 0.3 | +1.512 m³ |
| M02 · Overlap · 重复部分 | 0.4 × 0.6 × 0.3 | −0.072 m³ |
| F01 · Net concrete · 混凝土净量 | 1.512 − 0.072 | **1.440 m³** |

The original example keeps three decimal places and produces **£351.20**. Below, both columns use whole cubic metres. The tool rounds the net quantity. The counterexample rounds each measurement first, so the deduction vanishes.

原算例保留三位小数，总价 **£351.20**。下表两列都要求取整，唯一改动是取整时机。工具先汇总再取整。右列故意提前取整，结果把扣减量变成了零。

| Stage · 阶段 | Net first · 汇总后取整 | Counterexample · 逐行取整 |
| --- | ---: | ---: |
| Billed quantity · 清单量 | 1.440 → 1 m³ | 2 − 0 = 2 m³ |
| F01 × £120.50/m³ | £120.50 | £241.00 |
| Plus PC01 · 加暂定金额 £100 | £220.50 | £341.00 |
| OH&P · 管理费与利润 20% | £44.10 | £68.20 |
| Contingency · 风险准备 7% | £18.52 | £28.64 |
| **Total · 总计** | **£283.12** | **£437.84** |

The extra cubic metre adds £120.50 to direct cost, £24.10 to overheads and profit, and £10.12 to contingency. The difference is **£154.72**. The daywork rate D01 has no hours and stays outside the total.

多出的 1 m³ 让直接费增加 £120.50，管理费与利润增加 £24.10，风险准备增加 £10.12，合计相差 **£154.72**。计日工 D01 只列费率，没有工时，未计入总价。

[Measurement](../cost_analyzer/measured_boq.py) retains the signed decimal products until the net quantity is known. Both columns use the same [pricing engine](../cost_analyzer/engine.py). All rates are invented. Actual precision depends on the project’s measurement rules.

[计量模块](../cost_analyzer/measured_boq.py)保留带符号的十进制计算结果，汇总后再按清单精度舍入。两列使用同一个[计价引擎](../cost_analyzer/engine.py)。算例单价为虚构数据，实际精度应按项目计量规则确定。

[Report a discrepancy / 用合成数据反馈差异](https://github.com/KaiserIIII/construction-cost-analyzer/issues/new?template=calculation.md)
