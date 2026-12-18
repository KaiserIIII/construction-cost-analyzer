# Measured BOQ / 计量到清单

Use **Measured BOQ** in the browser or run the example from the repository root.

```bash
python -m cost_analyzer measured-boq examples/measured-boq.json --output outputs/measured-boq
```

The editable JSON contains `project`, `items`, and `measurements`. Record the applicable measurement rules and edition in `measurement_standard`. Use the project's required number of decimal places in `quantity_places` (0–6, default 6).

In the browser, add a **Bill item** for each work description and rate. Add **Dimension records** for measured items using the same item ID. The dimensions field accepts comma-separated lengths in metres. The project settings control rounding, and the rate evidence can be expanded on each bill item. Save inputs as JSON to resume later or load existing inputs by file or by pasting JSON.

在网页「计量到清单」中添加清单项，再为实测项目录入同编号的尺寸记录。尺寸以米为单位，用逗号隔开。项目设置里可填计量规则及版本和清单量小数位，单价来源在各清单项内展开填写。可保存输入 JSON 继续练习，也可载入文件或粘贴已有 JSON。

| Stage / 工序 | Record / 记录 |
| --- | --- |
| Taking off / 计量 | Give each measurement a unique `measurement_id` and link it to an `item_id`. Enter the drawing, revision, detail or assumption reference in `drawing_ref`. Add the calculation basis or query reference in `note`. |
| Squaring / 列式计算 | Enter dimensions in metres, up to six decimal places. Use one, two or three dimensions for `m`, `m2` or `m3`. For `nr`, use an empty dimension array and put the count in `timesing`. `timesing` defaults to 1 and must be a positive whole number. Mark deductions with `operation: "deduct"`. |
| Abstracting / 汇总 | The same bill item may have several additions and deductions. The workflow retains the exact decimal products and subtracts deductions before rounding the combined quantity half up. |
| Billing / 清单计价 | Enter the description, unit rate, source and price date for each bill item. Measured quantities come from the abstract. The bill rounds each extended amount to two decimal places before summing. |

Items default to `kind: "measured"`. For a supplied quantity with no dimension lines, use `kind: "fixed"` and enter `quantity`. For a prime cost sum, use `kind: "pc_sum"`, unit `item`, and the sum as the rate. Its quantity is one. For a rates-only daywork schedule, use `kind: "daywork_rate"` and omit quantity. To price a daywork allowance, use a separate fixed line with an explicit basis.

实测项目由汇总表供量。已给定的数量可用 `fixed`，指定暂定金额用 `pc_sum`。`daywork_rate` 单独列出计日工费率，如需计入预算，可另建一条注明依据的固定清单项。

The shared BOQ engine applies the entered preliminaries percentage to priced items, OH&P to priced items plus preliminaries, and contingency after OH&P. Prime cost and fixed items are part of that base. Check the required allowance bases, scope overlaps, deduction rules and tender treatment for the specific project.

In the example, two strips give 2 × 4.2 × 0.6 × 0.3 = 1.512 m³. A junction deduction of 0.072 m³ leaves 1.440 m³. At £120.50/m³ the bill amount is £173.52. The £100 PC sum brings the subtotal to £273.52. OH&P is £54.70 and contingency is £22.98, giving **£351.20**. The example uses invented arithmetic inputs.

The Excel export preserves exact unrounded quantities as text and billed quantities as numbers. **Checks** compares the rounded abstract with the bill and recalculates line amounts. Edit the saved JSON and re-export to change the estimate. The accompanying CSV and HTML retain the same item IDs and reference records.

<a id="queries"></a>
## Queries and alternatives / 疑问记录与试算

In **Measured BOQ**, choose **Queries and pricing assumptions → Add query**. Record the question and select **Link bill item** for each affected line. Choose **Calculate and view results**, then expand a query to review the cost changes. **Unresolved only** filters the screen. Exports retain all entries.

在「计量到清单」中选择「疑问与计价假设 → 添加疑问」，填写问题并关联清单项。「计算并查看结果」后展开疑问，查看每项费用的原金额、试算金额、变动和计费基数。「仅看未确认」只筛选屏幕显示，导出保留全部记录。

| Status / 状态 | Required fields / 必填项 |
| --- | --- |
| `open` · 待答复 | Unique `query_id` and `question`. Use this default while waiting for information. / 疑问编号和问题。 |
| `assumed` · 暂按假设计价 | Also record `basis` and `reason`. The assumption remains under review. / 补充采用的做法及理由，仍计入未确认事项。 |
| `resolved` · 已解决 | Also supply `source_ref` for the decision. The tool checks that a reference exists. The estimator must check its content. / 还要填写依据出处，内容由使用者核实。 |

Add the optional `queries` array beside `items` and `measurements` in the [worked example](../examples/measured-boq.json). Each query can group several changes. A bill item may appear once per query. The limits are 1,000 queries and 10,000 links in total.

```json
{
  "queries": [
    {
      "query_id": "Q01",
      "status": "assumed",
      "question": "Does OH&P apply to the floor allowance?",
      "basis": "Include PC01 in the adopted base.",
      "reason": "The exercise gives one percentage for the whole bill.",
      "links": [{"item_id": "PC01", "action": "exclude_ohp"}]
    }
  ]
}
```

| Link action / 试算方式 | Effect on that alternative / 对该次试算的影响 |
| --- | --- |
| `reference` · 仅关联 | Keeps the link without pricing a change. This is the only action for rates-only dayworks. / 不产生试算金额，计日工费率仅可关联。 |
| `omit` · 不计此项 | Removes the full line amount from the alternative. / 试算时扣除整项金额。 |
| `reprice` · 替换单价 | Multiplies the billed quantity by `alternative_rate` in the same currency and unit. Supply a non-negative rate with up to six decimal places. / 用已舍入清单量乘试算单价，单位与币种不变。 |
| `exclude_ohp` · PC 金额不计入 OH&P 基数 | Retains the PC sum in direct cost and the preliminaries base. Deducts it only when calculating OH&P. / 保留 PC 金额及现场费用的计算基数，仅调整总部费与利润基数。 |

The £351.20 example compares two **independent** alternatives. Each one recalculates the rounded amounts for preliminaries, OH&P, contingency, fees and VAT. To test a combined change, group the relevant links in a single query. Adding the separate differences can double-count a line or miss interactions.

| Example / 示例 | Direct / 直接费 | OH&P | Contingency / 风险准备 | Total / 总价 | Change / 变动 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Adopted bill / 原清单 | £273.52 | £54.70 | £22.98 | £351.20 | — |
| Q01 · PC01 excluded from OH&P | £273.52 | £34.70 | £21.58 | £329.80 | −£21.40 |
| Q02 · F01 at £130/m³ | £287.20 | £57.44 | £24.12 | £368.76 | +£17.56 |

**Direct value under review** counts the adopted amount of each priced item linked to open or assumed queries once. It measures the value being reviewed. A reference-only entry has no alternative total, whereas a zero-price scenario has a numeric zero.

**关联原金额**按未确认疑问关联的清单项去重汇总，不能当成预计损失。每条疑问都以同一份原清单为起点，变动额不能相加。要比较同时发生的几项改变，请把它们放在同一条疑问下。仅关联时试算总价留空，零元试算会显示数值 0。

The Excel schedules **Queries**, **Query links** and **Query effects** correspond to `query_register`, `query_links` and `query_effects` in JSON and the ZIP tables. Schedules appear when they have rows. **Checks** reconciles linked changes to direct cost, stage totals and differences to the register, and each alternative back to the adopted total. Keep the exported row order for these checks. Edit inputs in the app and recalculate to change the estimate.
