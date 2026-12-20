(function () {
  'use strict';
  const apiPaths = {early:'/api/early',takeoff:'/api/takeoff',rate:'/api/rate',boq:'/api/boq',benchmark:'/api/benchmark',appraise:'/api/appraise',development:'/api/development','measured-boq':'/api/measured-boq'};
  const copy = {zh:{
    skip:'跳至计算工作区',brand:'量价工坊',local:'本地计算',eyebrow:'从工程量，到投资决策',title:'让每一笔造价\n都有计算依据。',intro:'从面积估算、工程量与单价，到工程量清单和现金流评价。输入假设，查看计算明细，导出可复核的结果。',loadExample:'载入教学示例',exampleNote:'自编示例 · 可直接修改',methodLabel:'估算思路',areaShort:'工程量',rateShort:'单价',allowanceShort:'附加费用',methodNote:'明确计量单位、价格日期和费用范围，再比较结果。',traceable:'明细可追溯',twoLanguages:'中英双语',workspaceLabel:'计算工作区',workspaceTitle:'选择你的计算阶段',print:'打印报告',tabEarly:'初步估算',tabTakeoff:'工程量与单价',tabBoq:'工程量清单',tabBenchmark:'同类项目比较',tabAppraise:'投资评价',principle1:'先统一口径',principle1Note:'面积、货币、费用范围与基准日期，决定哪些项目可以比较。',principle2:'看清附加费用',principle2Note:'现场费用、总部费与利润分别列示，避免重复计取。',principle3:'保留计算依据',principle3Note:'导出的结果包含输入与来源字段，便于复核和后续调整。',footerTitle:'建筑造价学习与计算工具',footerNote:'示例与模拟数据用于练习；项目判断取决于你提供的依据。',
    earlyTitle:'面积法初步估算',earlyNote:'调整历史单价的时间、地点与质量条件，分别列示附加费用及计算基数。',takeoffTitle:'净工程量',takeoffNote:'尺寸单位为米。规则适用的扣减量由你输入；材料损耗在单价中计取。',rateTitle:'人材机单价',rateNote:'将购买单位、班组产量和机械费率统一到一个工程单位。',boqTitle:'工程量清单计价',boqNote:'导入或编辑 CSV，按清单逐行取整后汇总；先确认每项单价的包含范围。',benchmarkTitle:'可比成本参考',benchmarkNote:'按同一币种、费用范围和来源类型筛选，再调整至同一价格和地点基准。四分位区间描述这组数据，不代表预测区间。',appraiseTitle:'开发现金流评价',appraiseNote:'现金流从第 0 期开始，支出为负，收入为正；折现率与期间保持一致。',
    project:'项目与价格依据',dimensions:'尺寸与计量',resources:'人工、机械与分包',adjustments:'价格调整',oncosts:'附加费用（%）',materials:'材料用量与购买价格',investment:'年度期末现金流',residual:'土地剩余法',calculate:'计算并查看明细',working:'正在计算…',ready:'已计算',pending:'等待输入',result:'计算结果',emptyTitle:'从你的输入开始',emptyNote:'填写左侧参数并计算，结果和计价依据将显示在这里。',netNote:'所有输入与结果均在本地处理。',csvImport:'导入 CSV',dataset:'载入 500 个模拟情景',syntheticNote:'内置的 500 个项目为可复现模拟数据，用于演示筛选和计算流程。实际估价请导入有来源的可比项目。',json:'导出 JSON',csv:'导出 CSV',inputJson:'保存输入',inputImport:'载入输入 JSON',inputs:'输入与来源',breakdown:'费用组成与基数',notes:'使用条件',stale:'输入已修改，请重新计算后再导出。',loaded:'示例已载入，可修改参数后计算。',failed:'计算未完成，请检查输入。',uploaded:'文件已载入。',all:'全部',yes:'是',no:'否',addMaterial:'添加材料',remove:'移除',opiTitle:'官方历史指数参考（可选）',opiNote:'ONS OPI 是建筑产出价格指数，与 BCIS 投标价格指数不同。适用于核对英国历史价格变化；不包含地区系数，也不提供未来指数预测。',opiApply:'使用所选指数',opiUnavailable:'官方指数暂不可用，可手动填写。',opiApplied:'历史指数已填入；请确认单价的原始价格月份和项目适用性。',series:'指数系列',basePeriod:'原始价格月份',targetPeriod:'目标价格月份',formula:'计算式',rows:'项目明细',currency:'币种',area_m2:'建筑面积 GIFA（m²）',base_rate:'原始建筑单价（货币 / m²）',base_index:'原始价格指数',target_index:'目标价格指数',base_location_index:'原始地区指数',target_location_index:'目标地区指数',quality_factor:'质量调整系数',project_name:'项目名称',source_ref:'单价来源 / 报价编号',price_date:'单价价格日期',cost_scope:'费用范围',preliminaries_pct:'现场费用 %（按本体）',overheads_profit_pct:'总部费与利润 %（按本体＋现场费）',contingency_pct:'风险准备 %（按前述工程费）',fees_pct:'顾问费 %（含风险准备）',vat_pct:'增值税 %（含顾问费）',rate_includes_preliminaries:'历史单价已含现场费用',rate_includes_ohp:'历史单价已含总部费与利润',method:'计量方法',length:'外部长度（m）',width:'外部宽度（m）',height:'高度 / 深度（m）',count:'重复数量（整数）',deduction:'总扣减量（同计量单位）',wall_thickness:'墙厚（m）',trench_width:'沟槽宽度（m）',trench_depth:'沟槽深度（m）',concrete_width:'混凝土宽度（m）',concrete_depth:'混凝土深度（m）',other_displaced_volume:'其他占用体积（m³）',rectangle:'矩形面积',volume:'体积',linear:'长度',countMethod:'个数',centreline:'矩形中心线',strip_foundation:'连续条形基础',unit:'工程单位',crew_hourly_cost:'班组总小时费用',crew_output_per_hour:'整个班组每小时完成量',plant_hourly_cost:'机械小时费用',plant_output_per_hour:'机械每小时完成量',subcontract_per_unit:'每工程单位分包费用',markup_pct:'直接成本加价 %',name:'材料名称',consumption:'净耗量 / 工程单位',pack_price:'每包装价格',pack_size:'每包装数量',waste_pct:'该材料损耗 %',building_type:'建筑用途',region:'地区',source_type:'数据来源类型',observed:'实际项目记录',synthetic:'模拟情景',illustrative:'原始教学示例',cashflows:'现金流（逗号或换行分隔）',discount_rate_pct:'年折现率 %',gdv:'开发总价值 GDV',non_land_cost:'不含土地的开发成本',target_profit_pct:'目标利润 %',profit_basis:'利润百分比基数',gdvBasis:'销售额 / GDV',costBasis:'总开发成本（含土地）',total:'估算合计',adjusted_rate:'调整后单价 / m²',direct_cost:'本体 / 净工程成本',cost_per_m2:'合计 / m²',preliminaries:'现场费用',overheads_profit:'总部费与利润',contingency:'风险准备',fees:'顾问费',vat:'增值税',base:'计算基数',percent:'比例 %',amount:'金额',quantity:'净工程量',gross_quantity:'毛工程量',centreline_m:'中心线长度（m）',excavation_m3:'沟槽自然方（m³）',concrete_m3:'混凝土（m³）',backfill_m3:'自然回填（m³）',material:'材料单价',labour:'人工单价',plant:'机械单价',subcontract:'分包单价',direct_rate:'直接成本单价',quoted_rate:'加价后单价',sample_count:'可比样本数',median_cost_per_m2:'归一化成本中位数 / m²',p25_cost_per_m2:'第 25 百分位 / m²',p75_cost_per_m2:'第 75 百分位 / m²',mean_deviation_pct:'平均成本偏差 %',over_budget_count:'实际成本超过预算数',npv:'净现值 NPV',irr_pct:'内部收益率 IRR %',payback_period:'简单回收期（年）',discounted_payback_period:'折现回收期（年）',residual_land_value:'土地剩余价值',item_id:'清单编号',description:'工作说明',element:'分部',rate:'单价',project_id:'项目编号',normalized_cost_per_m2:'归一化成本 / m²',cost_deviation_pct:'成本偏差 %',na:'不适用 / 未达到',showAll:'完整记录在导出文件中。',cashflowError:'现金流格式无效，请使用有限数字并用逗号或换行分隔。',quantityActions:'将净量或报价单价加入清单时，请保持工程单位一致。',elementTotals:'分部金额',npvPeriods:'折现现金流',period:'期间',present_value:'现值',precisionNote:'金额逐项四舍五入至 2 位小数；单价保留至 6 位小数。',benchmarkCaution:'模拟记录不提供真实市场价格预测。',boqSourceNote:'CSV 可选列 included_preliminaries、included_ohp 用 true/false 标记单价包含项。'
  },en:{
    skip:'Skip to the calculation workspace',brand:'Cost Studio',local:'Local calculations',eyebrow:'FROM QUANTITIES TO INVESTMENT DECISIONS',title:'A clear basis\nfor every estimate.',intro:'Work through floor-area estimates, quantities and rates, bills of quantities, and cashflow appraisal. Enter your assumptions, inspect the calculation, and export results for review.',loadExample:'Load worked example',exampleNote:'Original example · Editable inputs',methodLabel:'THE COST BUILD-UP',areaShort:'Quantity',rateShort:'Rate',allowanceShort:'Allowances',methodNote:'Align measurement units, price dates and cost scope before comparing results.',traceable:'Traceable calculations',twoLanguages:'中文 / English',workspaceLabel:'WORKSPACE',workspaceTitle:'Choose your calculation stage',print:'Print report',tabEarly:'Early estimate',tabTakeoff:'Quantities & rates',tabBoq:'Bill of quantities',tabBenchmark:'Cost benchmarks',tabAppraise:'Appraisal',principle1:'Match the cost basis',principle1Note:'Area definitions, currencies, scope and price dates determine which records are comparable.',principle2:'Make allowances explicit',principle2Note:'Show preliminaries, overheads and profit separately to avoid counting the same cost twice.',principle3:'Keep the calculation basis',principle3Note:'Exports include inputs and source fields for review and later adjustments.',footerTitle:'Construction costing and learning tools',footerNote:'Examples and synthetic records support practice. Project decisions depend on the evidence you supply.',
    earlyTitle:'Floor-area estimate',earlyNote:'Adjust the historic rate for time, location and quality. Show each allowance and its calculation base.',takeoffTitle:'Net quantity takeoff',takeoffNote:'Dimensions are in metres. Enter deductions under the applicable measurement rules; allow for material waste in the rate.',rateTitle:'Build a unit rate',rateNote:'Convert purchase units, whole-crew productivity and plant costs to one completed work unit.',boqTitle:'Price a bill of quantities',boqNote:'Import or edit CSV. Round each line before summing, and check what is included in each rate.',benchmarkTitle:'Comparable cost references',benchmarkNote:'Select one currency, scope and source type, then normalize prices to the same time and location basis. Quartiles describe the selected records; they are not prediction intervals.',appraiseTitle:'Development appraisal',appraiseNote:'Cashflows begin at period 0. Outflows are negative and inflows positive. Use a discount rate consistent with the periods.',
    project:'PROJECT AND PRICE BASIS',dimensions:'DIMENSIONS AND MEASUREMENT',resources:'LABOUR, PLANT AND SUBCONTRACTS',adjustments:'PRICE ADJUSTMENTS',oncosts:'ALLOWANCES (%)',materials:'MATERIAL CONSUMPTION AND PURCHASE PRICES',investment:'ANNUAL END-PERIOD CASHFLOWS',residual:'RESIDUAL LAND VALUATION',calculate:'Calculate and review',working:'Calculating…',ready:'Calculated',pending:'Awaiting input',result:'Calculation result',emptyTitle:'Start with your inputs',emptyNote:'Complete the parameters and calculate to see results and their pricing basis here.',netNote:'Inputs and calculations stay on this computer.',csvImport:'Import CSV',dataset:'Load 500 synthetic scenarios',syntheticNote:'The 500 bundled projects are reproducible synthetic scenarios for practising this workflow. Import sourced comparable projects for actual estimating.',json:'Export JSON',csv:'Export CSV',inputJson:'Save inputs',inputImport:'Load input JSON',inputs:'INPUTS AND SOURCES',breakdown:'Cost build-up and bases',notes:'Conditions of use',stale:'Inputs changed. Recalculate before exporting.',loaded:'Worked examples loaded. Edit the parameters before calculating.',failed:'Calculation failed. Check the inputs.',uploaded:'File loaded.',all:'All',yes:'Yes',no:'No',addMaterial:'Add material',remove:'Remove',opiTitle:'Official historic index reference (optional)',opiNote:'The ONS OPI measures construction output prices, not BCIS tender prices. Use it to review historic UK price movements. It provides neither location factors nor future index forecasts.',opiApply:'Apply selected indexes',opiUnavailable:'Official indexes unavailable. Enter index values manually.',opiApplied:'Historic indexes applied. Check the original rate month and relevance to your project.',series:'Index series',basePeriod:'Original price month',targetPeriod:'Target price month',formula:'Calculation',rows:'Item detail',currency:'Currency',area_m2:'Gross internal floor area (m²)',base_rate:'Original works rate (currency / m²)',base_index:'Original price index',target_index:'Target price index',base_location_index:'Original location index',target_location_index:'Target location index',quality_factor:'Quality adjustment factor',project_name:'Project name',source_ref:'Rate source / quotation reference',price_date:'Rate price date',cost_scope:'Cost scope',preliminaries_pct:'Preliminaries % (direct works)',overheads_profit_pct:'OH&P % (direct works + preliminaries)',contingency_pct:'Contingency % (preceding works total)',fees_pct:'Fees % (including contingency)',vat_pct:'VAT % (including fees)',rate_includes_preliminaries:'Historic rate includes preliminaries',rate_includes_ohp:'Historic rate includes OH&P',method:'Measurement method',length:'External length (m)',width:'External width (m)',height:'Height / depth (m)',count:'Repetition count (whole number)',deduction:'Total deduction (same measurement unit)',wall_thickness:'Wall thickness (m)',trench_width:'Trench width (m)',trench_depth:'Trench depth (m)',concrete_width:'Concrete width (m)',concrete_depth:'Concrete depth (m)',other_displaced_volume:'Other displaced volume (m³)',rectangle:'Rectangular area',volume:'Volume',linear:'Length',countMethod:'Count',centreline:'Rectangular centreline',strip_foundation:'Continuous strip foundation',unit:'Completed work unit',crew_hourly_cost:'Total crew hourly cost',crew_output_per_hour:'Whole-crew output per hour',plant_hourly_cost:'Plant hourly cost',plant_output_per_hour:'Plant output per hour',subcontract_per_unit:'Subcontract cost per work unit',markup_pct:'Markup on direct cost %',name:'Material name',consumption:'Net consumption / work unit',pack_price:'Pack purchase price',pack_size:'Units per pack',waste_pct:'Material waste %',building_type:'Building function',region:'Region',source_type:'Record source type',observed:'Observed project records',synthetic:'Synthetic scenarios',illustrative:'Original illustrative records',cashflows:'Cashflows (comma or newline separated)',discount_rate_pct:'Annual discount rate %',gdv:'Gross development value',non_land_cost:'Development cost excluding land',target_profit_pct:'Target profit %',profit_basis:'Profit percentage basis',gdvBasis:'Sales value / GDV',costBasis:'Total development cost (including land)',total:'Estimate total',adjusted_rate:'Adjusted rate / m²',direct_cost:'Direct works / net cost',cost_per_m2:'Total / m²',preliminaries:'Preliminaries',overheads_profit:'Overheads & profit',contingency:'Contingency',fees:'Fees',vat:'VAT',base:'Calculation base',percent:'Percent',amount:'Amount',quantity:'Net quantity',gross_quantity:'Gross quantity',centreline_m:'Centreline length (m)',excavation_m3:'Natural excavation (m³)',concrete_m3:'Concrete (m³)',backfill_m3:'Natural backfill (m³)',material:'Materials per unit',labour:'Labour per unit',plant:'Plant per unit',subcontract:'Subcontract per unit',direct_rate:'Direct cost per unit',quoted_rate:'Rate with markup',sample_count:'Comparable records',median_cost_per_m2:'Normalized median cost / m²',p25_cost_per_m2:'25th percentile / m²',p75_cost_per_m2:'75th percentile / m²',mean_deviation_pct:'Mean cost deviation %',over_budget_count:'Projects exceeding budget',npv:'Net present value',irr_pct:'Internal rate of return %',payback_period:'Simple payback (years)',discounted_payback_period:'Discounted payback (years)',residual_land_value:'Residual land value',item_id:'Item ID',description:'Description',element:'Element',rate:'Rate',project_id:'Project ID',normalized_cost_per_m2:'Normalized cost / m²',cost_deviation_pct:'Cost deviation %',na:'Not applicable / not reached',showAll:'All records are included in the exports.',cashflowError:'Invalid cashflows: use finite numbers separated by commas or newlines.',quantityActions:'Keep work units consistent when transferring net quantities or quoted rates to the BOQ.',elementTotals:'Element totals',npvPeriods:'Discounted cashflows',period:'Period',present_value:'Present value',precisionNote:'Round line amounts to 2 decimals; rates retain up to 6 decimals.',benchmarkCaution:'Synthetic records do not predict real market prices.',boqSourceNote:'Optional CSV columns included_preliminaries and included_ohp accept true/false for rate inclusions.'
  }};
  const formFields={early:['project_name','currency','area_m2','base_rate','source_ref','price_date','cost_scope','base_index','target_index','base_location_index','target_location_index','quality_factor','preliminaries_pct','overheads_profit_pct','contingency_pct','fees_pct','vat_pct','rate_includes_preliminaries','rate_includes_ohp'],takeoff:['method','length','width','height','count','deduction','wall_thickness','trench_width','trench_depth','concrete_width','concrete_depth','other_displaced_volume'],rate:['unit','currency','crew_hourly_cost','crew_output_per_hour','plant_hourly_cost','plant_output_per_hour','subcontract_per_unit','markup_pct'],boq:['project_name','currency','csv','preliminaries_pct','overheads_profit_pct','contingency_pct','fees_pct','vat_pct'],benchmark:['csv','currency','cost_scope','source_type','building_type','region','target_index','target_location_index'],appraise:['currency','cashflows','discount_rate_pct','gdv','non_land_cost','target_profit_pct','profit_basis']};
  const measuredProjectFields=['project_name','currency','preliminaries_pct','overheads_profit_pct','contingency_pct','fees_pct','vat_pct'];
  const measuredItemFields=['item_id','description','element','kind','unit','quantity','rate','currency','source_ref','price_date','included_preliminaries','included_ohp'];
  const measurementFields=['measurement_id','item_id','drawing_ref','timesing','dimensions','operation','note'];
  const queryFields=['query_id','status','question','basis','reason','source_ref','links'];
  const queryStatuses=['open','assumed','resolved'];
  const queryActions=['reference','omit','reprice','exclude_ohp'];
  const measuredKinds=['measured','fixed','pc_sum','daywork_rate'];
  const measuredUnits=['m','m2','m3','nr','item','h','day','t','kg'];
  formFields['measured-boq']=[...measuredProjectFields,'measurement_standard','quantity_places'];
  const measuredBoqCopy = {
    tabMeasuredBoq:['计量到清单','Measured BOQ'],
    measuredBoqTitle:['计量、汇总与清单计价','Take-off, abstracting and billing'],
    measuredBoqNote:['输入清单项，再用清单编号关联尺寸记录。计算后依次查看列式、工程量汇总和清单金额。','Enter bill items, then link dimension records by item ID. Calculate to review squaring, abstract quantities and bill amounts.'],
    schedule_json:['计量和计价输入（JSON）','Measurement and pricing inputs (JSON)'],
    pasteSchedule:['粘贴 JSON','Paste JSON'], applySchedule:['载入到表单','Load into form'],
    measuredItems:['清单项目','Bill items'], measurementRows:['图纸尺寸记录','Dimension records'],
    addMeasuredItem:['添加清单项','Add bill item'], addMeasurement:['添加尺寸记录','Add dimension record'],
    removeMeasuredItem:['移除此清单项','Remove bill item'], removeMeasurement:['移除此尺寸记录','Remove dimension record'],
    measuredRateDetails:['单价来源及包含项','Rate evidence and inclusions'],
    daywork_rate:['计日工费率','Daywork rate'],
    measurement_standard:['计量规则及版本','Measurement rules and edition'],
    quantity_places:['清单量小数位（0–6）','Billing quantity decimal places (0–6)'],
    dimensionsHelp:['尺寸以米为单位，用逗号分隔。计数项（nr）留空，在倍数栏填写数量。','Enter dimensions in metres, separated by commas. For counts (nr), leave dimensions blank and enter the count under Timesing.'],
    taking_off:['计量底稿','Taking off'], squaring:['列式计算','Squaring'],
    abstract:['工程量汇总','Abstract'], daywork_rates:['计日工费率','Daywork rates'],
    measurement_id:['计量编号','Measurement ID'], drawing_ref:['图纸或假设依据','Drawing or assumption reference'],
    timesing:['倍数','Timesing'], operation:['加减项','Operation'], squared_quantity:['计算量','Squared quantity'],
    added_quantity:['加项合计','Added quantity'], deducted_quantity:['扣减合计','Deducted quantity'],
    net_quantity:['未舍入净量','Unrounded net quantity'], billed_quantity:['清单量','Billed quantity'],
    kind:['清单项类型','Item type'], measured:['实测计价','Measured'], pc_sum:['指定暂定金额','Prime cost sum'],
    fixed:['给定工程量','Fixed quantity'], dimensions_m:['尺寸（米）','Dimensions (m)'],
    add:['加项','Add'], deduct:['扣减','Deduct'], measurement_note:['计量说明','Measurement note'],
    queries:['疑问与计价假设','Queries and pricing assumptions'],
    queriesHelp:['按疑问记录采用的做法和理由。每条疑问独立试算，不改变原清单。','Record the adopted basis and reason. Each query tests one alternative against the original bill.'],
    query_id:['疑问编号','Query ID'],status:['状态','Status'],question:['待明确的问题','Question'],
    basis:['当前采用的做法','Adopted basis'],reason:['采用理由','Reason'],
    querySource:['图纸、指示或回复出处','Drawing, instruction or reply reference'],
    open:['待答复','Open'],assumed:['暂按假设计价','Assumed'],resolved:['已解决','Resolved'],
    action:['试算方式','Alternative treatment'],reference:['仅关联','Reference only'],
    omit:['不计此项','Omit item'],reprice:['替换单价','Replace rate'],
    exclude_ohp:['仅从 OH&P 基数扣除 PC 金额','Exclude PC sum from OH&P only'],
    alternative_rate:['试算单价','Alternative rate'],addQuery:['添加疑问','Add query'],
    removeQuery:['移除疑问','Remove query'],addLink:['关联清单项','Link bill item'],
    removeLink:['取消关联','Unlink'],editQuery:['编辑此疑问','Edit query'],
    queryRules:['已解决须填写做法、理由及出处。计日工费率只能关联。','Resolved queries need a basis, reason and source. Daywork rates are reference only.'],
    reviewCount:['未确认疑问','Unresolved queries'],reviewItems:['关联计价项','Priced items linked'],
    reviewOnly:['仅看未确认','Unresolved only'],allQueries:['全部疑问','All queries'],
    queryResults:['疑问及总价变动','Queries and changes to the total'],
    reviewLabel:['仅统计待答复与暂按假设计价的清单项。','Figures cover open and assumed queries only.'],
    queryStage:['计费项目','Cost stage'],queryCost:['原金额','Original'],queryBasis:['原基数','Original base'],
    jumpCalculate:['计算并查看结果','Calculate and view results'],
    reviewCost:['关联原金额（去重）','Direct value counted once'],
    queryNote:['每项试算均从原清单出发，变动额不能相加。','Each comparison uses the original bill. Do not add the changes together.'],
    alternative_total:['试算总价','Alternative total'],total_change:['总价变动','Total change'],
    altBase:['试算基数','Alt. base'], altAmount:['试算金额','Alt. amount'],change:['变动','Change'],
    original:['原金额','Original'],linkedItems:['关联项目','Linked items'],
  };
  for (const [key,[zh,en]] of Object.entries(measuredBoqCopy)) {
    copy.zh[key]=zh; copy.en[key]=en;
  }
  const developmentCopy={
    tabDevelopment:['方案估算','Development options'],developmentTitle:['开发方案估算与比较','Compare development options'],developmentNote:['按住宅组合估算各方案的总成本、销售价值与利润，检查目标回报，再查看每月融资与敏感性情景。所有百分比输入使用 0–100。','Estimate cost, sales value and profit for each housing mix, check the target return, then inspect monthly finance and sensitivity scenarios. Enter percentages from 0 to 100.'],
    developmentProject:['项目与土地','PROJECT AND LAND'],developmentHousing:['住宅组合 CSV','HOUSING MIX CSV'],developmentCosts:['工程费与费用范围','WORKS COSTS AND INCLUSIONS'],developmentPrices:['指数与价格基准','INDEXES AND PRICE BASIS'],developmentRisk:['风险与通胀（%）','RISK AND INFLATION (%)'],developmentFinance:['工期与融资','TIMING AND FINANCE'],developmentTargets:['回报与敏感性','RETURN AND SENSITIVITY'],developmentSources:['来源与日期','SOURCES AND DATES'],
    housingCsvNote:['每行是一种住宅；option 相同的行归为同一方案。area_m2 为每户 GIFA，sale_price 为每户销售总价。基准单价按面积计价。来源字段可留空，计算结果会提示补全。','Each row is a housing type; rows with the same option belong to one option. area_m2 is GIFA per unit and sale_price is the sale value per unit. The base rate is per m². Blank sources produce a reminder in the result.'],housing_csv:['住宅组合（CSV）','Housing mix (CSV)'],housingCsvError:['住宅 CSV 无效：','Invalid housing CSV: '],saveHousingCsv:['保存住宅 CSV','Save housing CSV'],resetInputs:['重置本页输入','Reset this page'],
    site_area_m2:['土地面积（m²）','Site area (m²)'],land_rate:['土地单价 / m²','Land rate / m²'],site_clearance_rate:['场地清理单价 / 土地 m²','Site clearance rate / site m²'],facilitating_cost:['前期场地工程总额','Facilitating works allowance'],external_works_pct:['室外工程 %','External works %'],embedded_preliminaries_pct:['单价内含现场费用 %','Embedded preliminaries %'],index_source_ref:['指数来源 / 系列 / 基年','Index source / series / base year'],price_basis:['价格计算基准','Price basis'],estimate_plus_inflation:['估算价格＋通胀','Estimate price plus inflation'],completion_index:['竣工价格指数','Completion price index'],risk_scope:['风险准备基数','Risk allowance basis'],all_in:['全部基础成本','All base costs'],works_only:['工程费与顾问费','Works and fees'],risk_design_pct:['设计风险 %','Design risk %'],risk_construction_pct:['施工风险 %','Construction risk %'],risk_employer_change_pct:['业主变更风险 %','Employer change risk %'],risk_other_pct:['其他风险 %','Other risk %'],tender_inflation_pct:['招标前通胀 %','Tender inflation %'],construction_inflation_pct:['施工期通胀 %','Construction inflation %'],duration_months:['总工期（月）','Total duration (months)'],prep_months:['准备期（月）','Preparation (months)'],prep_spend_pct:['准备期工程费支出 %','Preparation works spend %'],loan_share_pct:['贷款占成本 %','Loan share of cost %'],loan_interest_pct:['贷款年利率 %','Annual loan interest %'],loan_fee_pct:['贷款安排费 %','Loan arrangement fee %'],hurdle_pct:['项目成本利润率目标 %','Project return on cost hurdle %'],sensitivity_pct:['成本与售价变动幅度 %','Cost and sales sensitivity %'],start_date:['开始日期','Start date'],
    comparison:['方案比较','Option comparison'],recommended:['达到目标的推荐方案','Recommended viable option'],noViable:['没有方案达到目标回报，当前无推荐方案。请检查假设或调整设计。','No option meets the return hurdle. There is no recommended option; review the assumptions or design.'],optionDetails:['方案明细','Option detail'],housingDetail:['住宅面积、成本与销售价值','Housing area, cost and sales value'],monthlyFinance:['每月支出与融资','Monthly spending and finance'],sensitivityTitle:['成本与销售价值敏感性（9 个情景）','Cost and sales sensitivity (9 scenarios)'],financeExplanation:['融资按每月贷款余额计算单利，利息不计入本金。成本利润率是整个项目的利润 / 总成本；年化 IRR 来自每月现金流，两者不能直接当作同一指标比较。','Finance uses simple monthly interest on the loan balance; interest is not capitalized. Return on cost is whole-project profit / total cost. Annual IRR is derived from monthly cashflows, so it measures a different return.'],developmentPrecision:['内部计算保留精度，展示与导出金额取 2 位小数，面积、数量和单价最多 6 位。完整输入随结果保留。','Calculations retain precision internally. Displayed and exported money uses 2 decimals; areas, quantities and rates use up to 6. Full inputs accompany the results.'],
    option:['方案','Option'],option_count:['方案数量','Options'],viable_count:['达标方案数量','Viable options'],gifa_m2:['总 GIFA（m²）','Total GIFA (m²)'],units_count:['住宅总户数','Total housing units'],sale_price:['每户销售总价','Sale value per unit'],area_source_ref:['面积来源 / 图纸编号','Area source / drawing reference'],cost:['建筑成本','Building cost'],profit:['项目利润','Project profit'],return_on_cost_pct:['成本利润率 %（全项目）','Return on cost % (whole project)'],profit_on_gdv_pct:['销售利润率 %','Profit on GDV %'],meets_hurdle:['达到目标回报','Meets return hurdle'],land_cost:['土地成本','Land cost'],works_and_fees:['工程费与顾问费','Works and fees'],finance:['融资成本','Finance cost'],interest:['贷款利息','Loan interest'],arrangement_fee:['贷款安排费','Loan arrangement fee'],loan_principal:['贷款本金','Loan principal'],breakeven_gdv:['盈亏平衡销售价值','Breakeven GDV'],target_gdv:['达到目标的销售价值','GDV needed for hurdle'],affordable_cost:['目标下可承受成本','Affordable cost at hurdle'],budget_npv:['项目现金流 NPV','Budget cashflow NPV'],equity_npv:['权益现金流 NPV','Equity cashflow NPV'],budget_irr_annual_pct:['项目年化 IRR %','Budget annual IRR %'],equity_irr_annual_pct:['权益年化 IRR %','Equity annual IRR %'],month:['月份（第 0 月起）','Month (starting at 0)'],spend_fraction:['工程费支出比例','Works spend fraction'],land_payment:['土地付款','Land payment'],works_payment:['工程付款','Works payment'],sales:['销售收入','Sales'],marketing:['销售费用','Marketing'],budget_cashflow:['项目现金流','Budget cashflow'],loan_draw:['贷款提取','Loan draw'],loan_balance:['贷款余额','Loan balance'],loan_repayment:['贷款偿还','Loan repayment'],equity_cashflow:['权益现金流','Equity cashflow'],cost_change_pct:['成本变化 %','Cost change %'],value_change_pct:['销售价值变化 %','Value change %'],
    building_works:['建筑工程','Building works'],external_works:['室外工程','External works'],building_estimate:['建筑工程估算','Building estimate'],site_clearance:['场地清理','Site clearance'],facilitating_works:['前期场地工程','Facilitating works'],contract_subtotal:['合同费用小计','Contract subtotal'],works_total:['工程费合计','Works total'],base_cost:['基础成本','Base cost'],risk_design:['设计风险准备','Design risk'],risk_construction:['施工风险准备','Construction risk'],risk_employer_change:['业主变更风险准备','Employer change risk'],risk_other:['其他风险准备','Other risk'],after_risk:['计入风险后','After risk'],tender_inflation:['招标前通胀','Tender inflation'],after_tender:['计入招标通胀后','After tender inflation'],construction_inflation:['施工期通胀','Construction inflation']
  };
  for(const [key,[zh,en]] of Object.entries(developmentCopy)){copy.zh[key]=zh;copy.en[key]=en;}
  Object.assign(copy.zh,{marketing_pct:'销售费用 %（按 GDV）',date:'日期',housingName:'住宅类型',developmentFeesPct:'顾问费 %（按工程费）',developmentPreliminariesPct:'现场费用 %（按建筑工程估算）',developmentOhpPct:'总部费与利润 %（含现场费）'});
  Object.assign(copy.en,{marketing_pct:'Marketing % (GDV)',date:'Date',housingName:'Housing type',developmentFeesPct:'Fees % (works total)',developmentPreliminariesPct:'Preliminaries % (building estimate)',developmentOhpPct:'OH&P % (including preliminaries)'});
  Object.assign(copy.zh,{loan_share_pct:'土地及风险前工程/设计费借款 %',budget_npv:'预算现金流 NPV',budget_irr_annual_pct:'预算现金流年化 IRR %',budget_cashflow:'预算现金流',works_payment:'工程与准备金支出'});
  Object.assign(copy.en,{loan_share_pct:'Loan % of land and pre-reserve works/fees',budget_npv:'Budget cashflow NPV',budget_irr_annual_pct:'Budget cashflow annual IRR %',budget_cashflow:'Budget cashflow',works_payment:'Works and reserve payments'});
  formFields.development=['project_name','currency','site_area_m2','land_rate','site_clearance_rate','facilitating_cost','external_works_pct','preliminaries_pct','overheads_profit_pct','fees_pct','rate_includes_preliminaries','embedded_preliminaries_pct','rate_includes_ohp','base_index','target_index','base_location_index','target_location_index','price_basis','risk_scope','risk_design_pct','risk_construction_pct','risk_employer_change_pct','risk_other_pct','tender_inflation_pct','construction_inflation_pct','duration_months','prep_months','prep_spend_pct','loan_share_pct','loan_interest_pct','loan_fee_pct','hurdle_pct','discount_rate_pct','sensitivity_pct','start_date','source_ref','index_source_ref','price_date','csv'];
  const housingColumns=['option','name','count','area_m2','base_rate','sale_price','source_ref','area_source_ref'];
  const developmentDefaults={project_name:'',currency:'GBP',site_area_m2:0,land_rate:0,site_clearance_rate:0,facilitating_cost:0,external_works_pct:0,preliminaries_pct:0,overheads_profit_pct:0,fees_pct:0,rate_includes_preliminaries:false,embedded_preliminaries_pct:0,rate_includes_ohp:false,base_index:100,target_index:100,base_location_index:100,target_location_index:100,price_basis:'estimate_plus_inflation',risk_scope:'all_in',risk_design_pct:0,risk_construction_pct:0,risk_employer_change_pct:0,risk_other_pct:0,tender_inflation_pct:0,construction_inflation_pct:0,duration_months:5,prep_months:1,prep_spend_pct:10,loan_share_pct:0,loan_interest_pct:0,loan_fee_pct:0,hurdle_pct:10,discount_rate_pct:0,sensitivity_pct:10,start_date:'',source_ref:'',index_source_ref:'',price_date:'',options:[]};
  formFields.development.splice(formFields.development.indexOf('hurdle_pct'),0,'marketing_pct');
  developmentDefaults.marketing_pct=0;
  formFields.development.splice(formFields.development.indexOf('csv'),0,'assumptions');
  developmentDefaults.assumptions='';
  copy.zh.assumptions='假设、包含范围与排除项';copy.en.assumptions='Assumptions, inclusions and exclusions';
  const extensionCopy={reportIdentity:['报告信息','REPORT DETAILS'],report_reference:['报告编号','Report reference'],revision:['版本','Revision'],estimate_date:['估算日期','Estimate date'],prepared_by:['编制人','Prepared by'],client_name:['委托方 / 项目团队','Client / project team'],cost_changes_pct:['成本变化范围（逗号分隔）','Cost changes (comma separated)'],value_changes_pct:['售价变化范围（逗号分隔）','Value changes (comma separated)'],rangeNote:['空白使用上方变动幅度。自定义每轴最多 7 个值，须包含 0，范围 −100 至 100。','Blank uses the percentage above. Each custom axis accepts up to 7 unique values, including 0, from −100 to 100.'],optionSettings:['各方案独立参数','OPTION SETTINGS'],overrideNote:['空白沿用公共参数。填写 0 表示采用零。调整住宅 CSV 中的方案名称后，请刷新此处。','Blank inherits the common value. Enter 0 to adopt zero. Refresh after changing option names in the housing CSV.'],refreshOptions:['刷新方案参数','Refresh option settings'],adoptedSettings:['采用的方案参数','Adopted option settings'],exportLanguage:['报告语言','Report language'],bilingual:['中文与英文','Chinese and English'],zh:['中文','Chinese'],en:['英文','English'],xlsx:['导出 Excel','Export Excel'],html:['导出报告 HTML','Export report HTML'],zip:['导出交付包 ZIP','Export delivery ZIP'],preparingReport:['正在准备报告…','Preparing report…'],cost_per_unit:['每户总开发成本','Total development cost per unit']};
  for(const [key,[zh,en]] of Object.entries(extensionCopy)){copy.zh[key]=zh;copy.en[key]=en;}
  copy.zh.value='数值';copy.en.value='Value';
  copy.zh.sensitivityTitle='成本与销售价值敏感性';copy.en.sensitivityTitle='Cost and sales sensitivity';
  const reportFields=['report_reference','revision','estimate_date','prepared_by','client_name'];
  const rangeFields=['cost_changes_pct','value_changes_pct'];
  formFields.development.push(...reportFields,...rangeFields);
  for(const key of reportFields)developmentDefaults[key]='';
  const optionSettingKeys=new Set(['duration_months','prep_months','prep_spend_pct','start_date','external_works_pct','facilitating_cost','marketing_pct','loan_share_pct','loan_interest_pct','loan_fee_pct']);
  const developmentTextFields=new Set(['project_name','currency','source_ref','index_source_ref','assumptions','start_date','price_date',...reportFields]);
  const developmentFlags=new Set(['rate_includes_preliminaries','rate_includes_ohp']);
  const developmentSettings=new Set(formFields.development.filter(key=>key!=='csv'));
  function knownDevelopmentObject(value,allowed,context){
    if(!value||typeof value!=='object'||Array.isArray(value))throw new Error(context+': expected an object');
    for(const key of Object.keys(value))if(!allowed.has(key))throw new Error(context+': unknown field '+key);
  }
  function developmentNumber(value,key){
    if((typeof value!=='number'&&typeof value!=='string')||(typeof value==='string'&&!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim()))||!Number.isFinite(Number(value)))throw new Error(key+': expected a finite number');
    return typeof value==='string'?value.trim().replace(/^\+/,'').replace(/^(-?)\./,(_match,sign)=>sign+'0.').replace(/\.(?=e|$)/i,''):value;
  }
  function sensitivityValues(values,key){
    if(!Array.isArray(values)||values.length<1||values.length>7)throw new Error(key+': use 1–7 values including 0');
    const numbers=values.map(value=>Number(developmentNumber(value,key)));
    if(numbers.some(v=>v< -100||v>100)||!numbers.includes(0)||new Set(numbers).size!==numbers.length)throw new Error(key+': use unique values from −100 to 100 including 0');
    return numbers.sort((a,b)=>a-b);
  }
  function parseSensitivityRange(value,key){return value.trim()?sensitivityValues(value.split(',').map(v=>v.trim()),key):undefined;}
  function validateOptionSettings(value){
    knownDevelopmentObject(value,optionSettingKeys,'Option settings');
    for(const [key,item] of Object.entries(value)){
      if(key==='start_date'){if(typeof item!=='string')throw new Error('start_date: use text');validateDevelopmentInput({start_date:item});}
      else developmentNumber(item,key);
    }
  }
  function validateDevelopmentOptions(options){
    if(!Array.isArray(options))throw new Error('Development options must be an array');
    const optionKeys=new Set(['name','units','settings']),unitKeys=new Set(housingColumns.filter(key=>key!=='option'));
    for(const [optionIndex,option] of options.entries()){
      const context='options['+optionIndex+']';knownDevelopmentObject(option,optionKeys,context);
      if(typeof option.name!=='string'||!option.name.trim())throw new Error(context+'.name: expected a nonempty string');
      if('settings' in option)validateOptionSettings(option.settings);
      if(!Array.isArray(option.units))throw new Error(context+'.units: expected an array');
      for(const [unitIndex,unit] of option.units.entries()){
        const unitContext=context+'.units['+unitIndex+']';knownDevelopmentObject(unit,unitKeys,unitContext);
        if(typeof unit.name!=='string'||!unit.name.trim())throw new Error(unitContext+'.name: expected a nonempty string');
        for(const key of ['source_ref','area_source_ref'])if(key in unit&&typeof unit[key]!=='string')throw new Error(unitContext+'.'+key+': expected a string');
        for(const key of ['count','area_m2','base_rate','sale_price'])developmentNumber(unit[key],unitContext+'.'+key);
      }
    }
  }
  function validateDevelopmentInput(data,editor=false){
    knownDevelopmentObject(data,new Set([...developmentSettings,editor?'csv':'options']),'Development input');
    const validated={...data};
    for(const [key,value] of Object.entries(data)){
      if(key==='options'){validateDevelopmentOptions(value);continue;}
      if(rangeFields.includes(key)){const grid=editor?parseSensitivityRange(value,key):sensitivityValues(value,key);if(grid===undefined)delete validated[key];else validated[key]=grid;continue;}
      if(key==='csv'||developmentTextFields.has(key)){
        if(typeof value!=='string')throw new Error(key+': expected a string');
        if(['start_date','price_date','estimate_date'].includes(key)&&value){
          const dateValue=new Date(value+'T00:00:00Z');
          if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value.startsWith('0000')||!Number.isFinite(dateValue.getTime())||dateValue.toISOString().slice(0,10)!==value)throw new Error(key+': expected a valid YYYY-MM-DD date or blank string');
        }
        continue;
      }
      if(developmentFlags.has(key)){
        if(typeof value==='boolean')continue;
        if(typeof value!=='string'||!['true','false','yes','no','1','0'].includes(value.trim().toLowerCase()))throw new Error(key+': expected a boolean or true/false, yes/no, 1/0 text');
        validated[key]=['true','yes','1'].includes(value.trim().toLowerCase());continue;
      }
      if(key==='price_basis'||key==='risk_scope'){
        const allowed=key==='price_basis'?['estimate_plus_inflation','completion_index']:['all_in','works_only'];
        if(typeof value!=='string'||!allowed.includes(value))throw new Error(key+': invalid choice');continue;
      }
      validated[key]=developmentNumber(value,key);
    }
    return validated;
  }
  function csvCell(value){
    if(value===null||value===undefined)return '';
    let s=String(value);
    if(typeof value==='string'&&(/^[\s]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s)))s="'"+s;
    return /[,"\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;
  }
  function parseCashflows(value){
    if(typeof value!=='string'||!value.trim())throw new Error('Invalid cashflow input');
    const entries=value.trim().split(/[,\n]/).map(v=>v.trim());
    if(entries.some(v=>!v||!Number.isFinite(Number(v))))throw new Error('Invalid cashflow input');
    return entries.map(Number);
  }
  function restoreIndexSource(data){return data.index_source&&typeof data.index_source==='object'?JSON.parse(JSON.stringify(data.index_source)):null;}
  function rateInclusions(result){return {included_preliminaries:false,included_ohp:Number(result.markup_pct)>0};}
  function parseCSV(content){const rows=[];let row=[],field='',quoted=false,closed=false;for(let i=0;i<content.length;i++){const c=content[i];if(quoted){if(c==='"'){if(content[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;}else if(c==='"'){if(field||closed)throw new Error('Invalid CSV quote');quoted=true;}else if(c===','){row.push(field);field='';closed=false;}else if(c==='\n'||c==='\r'){if(c==='\r'&&content[i+1]==='\n')i++;row.push(field);if(row.some(v=>v!==''))rows.push(row);row=[];field='';closed=false;}else{if(closed&&!/\s/.test(c))throw new Error('Invalid CSV after closing quote');if(!closed)field+=c;}}if(quoted)throw new Error('Unterminated CSV quoted field');row.push(field);if(row.some(v=>v!==''))rows.push(row);return rows;}
  function decimalToken(value){
    const parts=String(value).match(/^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i);
    const fraction=parts[3]||'',digits=(parts[2]+fraction).replace(/^0+/,'');
    if(!digits)return '0';
    const trailing=digits.match(/0*$/)[0].length;
    return (parts[1]==='-'?'-':'')+digits.slice(0,digits.length-trailing)+'e'+(Number(parts[4]||0)-fraction.length+trailing);
  }
  function parseDevelopmentCSV(content){
    if(typeof content!=='string')throw new Error('Housing CSV must be text');
    const rows=parseCSV(content.replace(/^\ufeff/,''));
    if(rows.length<2)throw new Error('Housing CSV needs a header and at least one housing row');
    const header=rows.shift().map(value=>value.trim());
    if(header.length!==housingColumns.length||new Set(header).size!==header.length||!housingColumns.every(key=>header.includes(key)))throw new Error('Housing CSV columns must be '+housingColumns.join(','));
    const grouped=new Map();
    rows.forEach((row,index)=>{
      if(row.length!==header.length)throw new Error('Housing CSV row '+(index+2)+' has the wrong number of columns');
      const record=Object.fromEntries(header.map((key,column)=>[key,row[column]]));
      if(!record.option.trim()||!record.name.trim())throw new Error('Housing CSV row '+(index+2)+' needs option and name');
      for(const key of ['count','area_m2','base_rate','sale_price']){
        record[key]=record[key].trim();
        if(!/^(?:\+|-)?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(record[key])||!Number.isFinite(Number(record[key])))throw new Error('Housing CSV row '+(index+2)+' has invalid '+key);
        const value=Number(record[key]),exact=decimalToken(record[key])===decimalToken(value);
        if(value<0||(['count','area_m2','base_rate'].includes(key)&&value===0)||(key==='count'&&(!Number.isSafeInteger(value)||!exact)))throw new Error('Housing CSV row '+(index+2)+' has invalid '+key);
        record[key]=exact?value:record[key];
      }
      const {option,...unit}=record;
      if(!grouped.has(option))grouped.set(option,{name:option,units:[]});
      grouped.get(option).units.push(unit);
    });
    return Array.from(grouped.values());
  }
  function developmentOptionsCSV(options,protect=true){
    validateDevelopmentOptions(options);
    const rows=[housingColumns];
    for(const option of options){
      if(!option||typeof option.name!=='string'||!Array.isArray(option.units))throw new Error('Each option needs a name and units array');
      for(const unit of option.units){if(!unit||typeof unit!=='object'||Array.isArray(unit))throw new Error('Housing units must be objects');rows.push(housingColumns.map(key=>key==='option'?option.name:unit[key]??''));}
    }
    const cell=protect?csvCell:value=>{const s=String(value??'');return /[,"\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
    return rows.map(row=>row.map(cell).join(',')).join('\r\n')+'\r\n';
  }
  function developmentPayload(data,overrides=new Map()){
    const {csv,...settings}=validateDevelopmentInput(data,true),options=parseDevelopmentCSV(csv),names=new Set(options.map(option=>option.name));
    for(const [name,values] of overrides){validateOptionSettings(values);if(!names.has(name)&&Object.keys(values).length)throw new Error('Refresh option settings / 请刷新方案参数');}
    for(const option of options){const values=overrides.get(option.name);if(values&&Object.keys(values).length)option.settings={...values};}
    return {...settings,options};
  }
  function reportExportRequest(tool,format,record,language){
    if(record.stale)throw new Error('Inputs are stale; recalculate / 请重新计算');
    if(!Object.hasOwn(apiPaths,tool)||!['json','csv','xlsx','html','zip'].includes(format)||!['zh','en','bilingual'].includes(language))throw new Error('Invalid export choice');
    return {tool,format,inputs:record.inputs,language};
  }
  function measuredForm(data){
    function fields(record, keys, name){
      if(!record||Array.isArray(record)||typeof record!=='object')throw new Error(name+' must be an object');
      for(const key of Object.keys(record)){
        if(!keys.includes(key))throw new Error(name+': unknown field '+key);
        if(!['project','items','measurements','dimensions','queries','links'].includes(key)&&record[key]!==null&&!['string','number','boolean'].includes(typeof record[key])){
          throw new Error(name+': invalid '+key);
        }
      }
      return record;
    }
    function rows(key, keys, transform){
      const entries=Object.hasOwn(data,key)?data[key]:[];
      if(!Array.isArray(entries))throw new Error(key+' must be an array');
      return entries.map((record,index)=>transform(fields(record,keys,key+' '+(index+1))));
    }
    function choice(value, options, key){
      if(!options.includes(value))throw new Error('Invalid '+key+': '+value);
      return value;
    }
    function included(value,key){
      const flag=String(value??'').trim().toLowerCase();
      return ['true','yes','1'].includes(choice(flag,['true','false','yes','no','1','0',''],key));
    }
    const {project={},quantity_places=6,measurement_standard=''}=
      fields(data,['project','quantity_places','measurement_standard','items','measurements','queries'],'Measured BOQ');
    const settings=fields(project,measuredProjectFields,'Project');
    return {
      fields:{currency:'GBP',...settings,quantity_places,measurement_standard},
      queries:rows('queries',queryFields,({links=[],status='open',...query})=>{
        if(!Array.isArray(links))throw new Error('links must be an array');
        for(const [key,value] of Object.entries(query)){
          if(typeof value!=='string')throw new Error('Query '+key+' must be text');
        }
        return {...query,status:choice(status,queryStatuses,'status'),links:links.map(link=>{
          fields(link,['item_id','action','alternative_rate'],'Query link');
          if(Object.hasOwn(link,'item_id')&&typeof link.item_id!=='string')throw new Error('Query item_id must be text');
          const action=choice(link.action===undefined?'reference':link.action,queryActions,'action');
          if(Object.hasOwn(link,'alternative_rate')){
            if(action!=='reprice')throw new Error('alternative_rate requires reprice');
            if(!['number','string'].includes(typeof link.alternative_rate))throw new Error('Invalid alternative_rate');
          }
          return {...link,action};
        })};
      }),
      items:rows('items',measuredItemFields,record=>{
        const kind=choice(record.kind??'measured',measuredKinds,'kind');
        const unit=choice(String(record.unit??'item').trim().replace('²','2').replace('³','3'),measuredUnits,'unit');
        if((kind==='measured'||kind==='daywork_rate')&&Object.hasOwn(record,'quantity')){
          throw new Error('quantity must be omitted for '+kind);
        }
        return {...record,kind,unit,rate:record.rate==null?'':String(record.rate),
          included_preliminaries:included(record.included_preliminaries,'included_preliminaries'),
          included_ohp:included(record.included_ohp,'included_ohp')};
      }),
      measurements:rows('measurements',measurementFields,record=>{
        const dimensions=Object.hasOwn(record,'dimensions')?record.dimensions:[];
        if(!Array.isArray(dimensions)||dimensions.some(value=>!['string','number'].includes(typeof value)||!String(value).trim()||/[,，]/.test(String(value)))){
          throw new Error('dimensions must be an array of numbers or decimal strings');
        }
        return {...record,timesing:record.timesing??1,dimensions:dimensions.join(', '),
          operation:choice(record.operation??'add',['add','deduct'],'operation')};
      }),
    };
  }
  function measuredBoqInput(form){
    const {measurement_standard='',quantity_places=6,...settings}=form.fields;
    if(!/^[0-6]$/.test(String(quantity_places).trim()))throw new Error('quantity_places must be an integer from 0 to 6');
    const filled=record=>Object.fromEntries(Object.entries(record).filter(([,value])=>value!=null&&value!==''));
    return {
      project:Object.fromEntries(Object.entries(filled(settings)).map(([key,value])=>[key,String(value)])),
      quantity_places:Number(quantity_places),measurement_standard,
      ...(form.queries?.length?{queries:form.queries.map(({links,...query})=>({
        ...filled(query),links:links.map(link=>filled(link)),
      }))}:{}),
      items:form.items.map(({quantity,...item})=>{
        if(item.kind==='fixed'||item.kind==='pc_sum')item.quantity=quantity;
        return filled(item);
      }),
      measurements:form.measurements.map(row=>({
        ...filled(row),dimensions:row.dimensions.trim()?row.dimensions.split(/[,，]/).map(value=>value.trim()):[],
      })),
    };
  }
  function normalizedInputs(tool,data={}){
    if(tool==='measured-boq')return measuredForm(data);
    if(tool==='development'){
      const value={...developmentDefaults,...validateDevelopmentInput(data)};
      if(data.prep_months===undefined&&Number(value.duration_months)===1)value.prep_months=0;
      if(data.prep_spend_pct===undefined&&Number(value.prep_months)===0)value.prep_spend_pct=0;
      developmentOptionsCSV(value.options);
      value.options=JSON.parse(JSON.stringify(value.options));
      // Resolve omitted schedule defaults before the form materializes them.
      for(const option of value.options){
        const settings=option.settings||{},duration=Number(settings.duration_months??data.duration_months??5);
        const prep=settings.prep_months??data.prep_months??(duration>1?1:0);
        const spend=settings.prep_spend_pct??data.prep_spend_pct??(Number(prep)?10:0);
        if(settings.prep_months===undefined&&Number(prep)!==Number(value.prep_months))settings.prep_months=prep;
        if(settings.prep_spend_pct===undefined&&Number(spend)!==Number(value.prep_spend_pct))settings.prep_spend_pct=spend;
        if(Object.keys(settings).length)option.settings=settings;
      }
      value.csv=developmentOptionsCSV(value.options,false);
      return value;
    }
    const common={currency:'GBP'},oncosts={preliminaries_pct:0,overheads_profit_pct:0,contingency_pct:0,fees_pct:0,vat_pct:0};const defaults={early:{...common,...oncosts,project_name:'Area estimate',area_m2:'',base_rate:'',source_ref:'',price_date:'',cost_scope:'building',base_index:100,target_index:100,base_location_index:100,target_location_index:100,quality_factor:1,rate_includes_preliminaries:false,rate_includes_ohp:false},takeoff:{method:'rectangle',length:'',width:'',height:'',count:1,deduction:0,wall_thickness:'',trench_width:'',trench_depth:'',concrete_width:'',concrete_depth:'',other_displaced_volume:0},rate:{...common,unit:'m2',materials:[],crew_hourly_cost:0,crew_output_per_hour:1,plant_hourly_cost:0,plant_output_per_hour:1,subcontract_per_unit:0,markup_pct:0},boq:{csv:'',project:{...common,...oncosts,project_name:'BOQ estimate'}},benchmark:{csv:'',filters:{currency:'',cost_scope:'',source_type:'',building_type:'',region:''},target_index:100,target_location_index:100},appraise:{...common,cashflows:[],discount_rate_pct:8,gdv:0,non_land_cost:0,target_profit_pct:0,profit_basis:'gdv'}};const value={...defaults[tool],...data};if(tool==='boq')value.project={...defaults.boq.project,...data.project};if(tool==='benchmark')value.filters={...defaults.benchmark.filters,...data.filters};return value;
  }
  function resultCSV(r,inputs){
    if(Array.isArray(r.options)){
      const rows=[['section','option_index','field','value']];
      function flatten(value,path,section,optionIndex){
        if(value!==null&&typeof value==='object'){
          const entries=Object.entries(value);
          if(!entries.length)rows.push([section,optionIndex,path,JSON.stringify(value)]);
          for(const [key,child] of entries)flatten(child,Array.isArray(value)?path+'['+key+']':path?path+'.'+key:key,section,optionIndex);
        }else rows.push([section,optionIndex,path,value]);
      }
      for(const [key,value] of Object.entries(r)){
        if(key==='options')value.forEach((option,index)=>flatten(option,'','options',index));
        else if(key!=='inputs')flatten(value,key,'result','');
      }
      rows.push([],['inputs_json',JSON.stringify(inputs)]);
      return '\ufeff'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
    }
    const rows=[['metric','value']];for(const [key,value] of Object.entries(r))if(typeof value!=='object')rows.push([key,value]);for(const list of ['breakdown','items','projects'])if(Array.isArray(r[list])&&r[list].length){const fields=Object.keys(r[list][0]);rows.push([],fields,...r[list].map(row=>fields.map(k=>row[k])));}rows.push([],['inputs_json',JSON.stringify(inputs)]);return '\ufeff'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
  }
  function developmentRecommendation(result){return Number(result.viable_count)>0&&typeof result.recommended_option==='string'&&result.recommended_option?result.recommended_option:null;}
  const developmentMoney=new Set(['total','gdv','profit','land_cost','works_and_fees','finance','interest','arrangement_fee','loan_principal','breakeven_gdv','target_gdv','residual_land_value','affordable_cost','budget_npv','equity_npv','base','amount','cost','sale_price','land_payment','works_payment','sales','marketing','budget_cashflow','loan_draw','loan_balance','loan_repayment','equity_cashflow','present_value']);
  function formatDevelopmentValue(value,key,locale='en-GB'){
    const language=locale.startsWith('zh')?'zh':'en';
    if(value===null||value===undefined)return copy[language].na;
    if(typeof value==='boolean')return copy[language][value?'yes':'no'];
    if(typeof value==='number')return new Intl.NumberFormat(locale,{minimumFractionDigits:developmentMoney.has(key)?2:0,maximumFractionDigits:developmentMoney.has(key)?2:6}).format(value);
    return String(value);
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={copy,apiPaths,csvCell,parseCashflows,formFields,restoreIndexSource,rateInclusions,parseCSV,normalizedInputs,measuredBoqInput,parseDevelopmentCSV,developmentOptionsCSV,developmentPayload,resultCSV,developmentRecommendation,formatDevelopmentValue,parseSensitivityRange,reportExportRequest};return;}
  if(typeof document==='undefined')return;
  let lang='zh';try{lang=localStorage.getItem('cost-language')==='en'?'en':'zh';}catch(_e){}
  copy.zh.label='费用项目'; copy.en.label='Cost item';
  copy.zh.addBoqRow='加入清单';copy.en.addBoqRow='Add BOQ item';
  copy.zh.rowEditor='新增清单项';copy.en.rowEditor='NEW BOQ ITEM';
  copy.zh.useQuantity='将净量填入清单项';copy.en.useQuantity='Use quantity in BOQ item';
  copy.zh.useRate='将报价填入清单项';copy.en.useRate='Use rate in BOQ item';
  copy.zh.transferNotice='已填入新增清单项，请填写编号、说明和价格来源，再加入清单。';copy.en.transferNotice='BOQ item populated. Check the ID, description and price source, then add it to the bill.';
  const state={active:'early',results:{},indices:[],indexSource:null,revisions:{},pending:{},loading:false,reportLanguages:{}};
  const $=id=>document.getElementById(id), t=key=>copy[lang][key]||key;
  function el(tag,attrs={},children=[]){const n=document.createElement(tag);for(const [key,value] of Object.entries(attrs)){if(key==='class')n.className=value;else if(key==='text')n.textContent=value;else if(key==='i18n'){n.dataset.i18n=value;n.textContent=t(value);}else n.setAttribute(key,value);}for(const child of children)n.append(child);return n;}
  function label(key){return el('span',{i18n:key});}
  function status(key,error=false){const n=$('global-status');n.textContent=t(key);n.classList.toggle('error',error);}
  function field(tool,key,value,type='number',options){
    const wrap=el('div',{class:'field'+(['csv','cashflows','source_ref','assumptions','schedule_json'].includes(key)?' wide':'')});
    const id=tool+'-'+key;wrap.append(el('label',{for:id,i18n:key}));
    let input;
    if(options){input=el('select',{id,name:key});for(const [val,title] of options)input.append(el('option',{value:val,i18n:title}));}
    else if(type==='textarea')input=el('textarea',{id,name:key,rows:['csv','schedule_json'].includes(key)?10:4});
    else{input=el('input',{id,name:key,type,step:'any'});if(type==='number')input.setAttribute('inputmode','decimal');}
    input.value=value??'';wrap.append(input);return wrap;
  }
  function check(tool,key){const input=el('input',{id:tool+'-'+key,type:'checkbox',name:key});return el('label',{class:'checkbox-field'},[input,label(key)]);}
  function group(title,fields){return el('fieldset',{class:'field-group'},[el('legend',{i18n:title}),el('div',{class:'field-grid'},fields)]);}
  function actions(tool,form){const button=el('button',{class:'primary-button',type:'submit',id:tool+'-calculate',i18n:'calculate'});form.append(el('div',{class:'form-actions'},[button,el('span',{class:'quiet-note',i18n:'netNote'})]),el('div',{class:'form-error',id:tool+'-error',role:'alert'}));}
  function resultCard(tool){return el('aside',{class:'result-card',id:'result-'+tool},[el('div',{class:'result-heading'},[el('h3',{i18n:'result'}),el('span',{class:'result-state',i18n:'pending'})]),el('div',{class:'result-empty'},[el('span',{class:'empty-symbol',text:'Σ'}),el('h4',{i18n:'emptyTitle'}),el('p',{i18n:'emptyNote'})])]);}
  function makeTool(tool,title,note){const form=el('form',{class:'cost-form',id:tool+'-form'}),card=el('div',{class:'form-card'},[el('div',{class:'card-heading'},[el('h3',{i18n:title}),el('p',{i18n:note})]),form]);const layout=el('div',{class:'tool-layout'},[card,resultCard(tool)]);$('panel-'+(tool==='rate'?'takeoff':tool)).append(layout);return form;}
  const allowanceKeys=['preliminaries_pct','overheads_profit_pct','contingency_pct','fees_pct','vat_pct'];
  function allowances(tool){return group('oncosts',allowanceKeys.map(key=>field(tool,key,0)));}
  const early=makeTool('early','earlyTitle','earlyNote');
  early.append(group('project',[field('early','project_name','My estimate','text'),field('early','currency','GBP','text'),field('early','area_m2',1000),field('early','base_rate',1000),field('early','source_ref','','text'),field('early','price_date','2026-01-01','date'),field('early','cost_scope','building','text')]),group('adjustments',['base_index','target_index','base_location_index','target_location_index','quality_factor'].map(key=>field('early',key,key==='quality_factor'?1:100))));
  const opi=el('fieldset',{class:'field-group',id:'opi-group'},[el('legend',{i18n:'opiTitle'}),el('p',{class:'group-note',i18n:'opiNote'})]);
  const opiGrid=el('div',{class:'field-grid'});for(const [key,id]of[['series','opi-series'],['basePeriod','opi-base'],['targetPeriod','opi-target']]){opiGrid.append(el('div',{class:'field'},[el('label',{for:id,i18n:key}),el('select',{id})]));}opi.append(opiGrid,el('button',{class:'small-button',id:'opi-apply',type:'button',i18n:'opiApply'}));early.append(opi,allowances('early'),check('early','rate_includes_preliminaries'),check('early','rate_includes_ohp'));actions('early',early);
  const measurement=makeTool('takeoff','takeoffTitle','takeoffNote');measurement.append(group('dimensions',[field('takeoff','method','rectangle','select',['rectangle','volume','linear','count','centreline','strip_foundation'].map(v=>[v,v==='count'?'countMethod':v])),...['length','width','height','count','deduction','wall_thickness','trench_width','trench_depth','concrete_width','concrete_depth','other_displaced_volume'].map(key=>field('takeoff',key,({length:10,width:8,height:3,count:1,deduction:0,wall_thickness:.3,trench_width:.8,trench_depth:1.2,concrete_width:.6,concrete_depth:.3,other_displaced_volume:0})[key]))]));actions('takeoff',measurement);
  const rate=makeTool('rate','rateTitle','rateNote');rate.append(group('project',[field('rate','unit','m2','select',['m','m2','m3','nr','item','h','day','t','kg'].map(v=>[v,v])),field('rate','currency','GBP','text')]));
  const materialTable=el('table',{class:'material-table'}),materialBody=el('tbody',{id:'materials-body'});materialTable.append(el('thead',{},[el('tr',{},['name','consumption','pack_price','pack_size','waste_pct','remove'].map(key=>el('th',{i18n:key})))]),materialBody);rate.append(el('fieldset',{class:'field-group'},[el('legend',{i18n:'materials'}),el('div',{class:'table-wrap'},[materialTable]),el('button',{class:'small-button',type:'button',id:'add-material',i18n:'addMaterial'})]));
  rate.append(group('resources',['crew_hourly_cost','crew_output_per_hour','plant_hourly_cost','plant_output_per_hour','subcontract_per_unit','markup_pct'].map(key=>field('rate',key,({crew_hourly_cost:48,crew_output_per_hour:2,plant_hourly_cost:0,plant_output_per_hour:1,subcontract_per_unit:0,markup_pct:10})[key]))));actions('rate',rate);
  function materialRow(data={name:'Material',consumption:1,pack_price:1,pack_size:1,waste_pct:0}){const row=el('tr');for(const key of ['name','consumption','pack_price','pack_size','waste_pct']){const input=el('input',{type:key==='name'?'text':'number',step:'any','data-material':key,'aria-label':t(key)});input.value=data[key]??0;row.append(el('td',{},[input]));}const remove=el('button',{type:'button',class:'remove-material',text:'×','aria-label':t('remove')});remove.addEventListener('click',()=>{row.remove();markStale('rate');});row.append(el('td',{},[remove]));materialBody.append(row);}
  materialRow({name:'Brick',consumption:60,pack_price:240,pack_size:500,waste_pct:5});materialRow({name:'Mortar',consumption:.036,pack_price:80,pack_size:1,waste_pct:0});$('add-material').addEventListener('click',()=>{materialRow();markStale('rate');});
  const boq=makeTool('boq','boqTitle','boqNote');boq.append(group('project',[field('boq','project_name','My bill of quantities','text'),field('boq','currency','GBP','text')]),group('dimensions',[field('boq','csv','','textarea')]),allowances('boq'),el('p',{class:'group-note',i18n:'boqSourceNote'}));actions('boq',boq);
  const boqEditor=group('rowEditor',[field('item','item_id','ITEM-01','text'),field('item','description','','text'),field('item','element','Unassigned','text'),field('item','unit','m2','select',['m','m2','m3','nr','item','h','day','t','kg'].map(v=>[v,v])),field('item','quantity',1),field('item','rate',0),field('item','source_ref','','text'),field('item','price_date','2026-01-01','date')]);
  copy.zh.included_preliminaries='该项单价已含现场费';copy.en.included_preliminaries='Item rate includes preliminaries';copy.zh.included_ohp='该项单价已含总部费或利润';copy.en.included_ohp='Item rate includes overheads or profit';boqEditor.append(check('item','included_preliminaries'),check('item','included_ohp'));
  const addRow=el('button',{id:'add-boq-row',class:'small-button',type:'button',i18n:'addBoqRow'});boqEditor.append(addRow);boq.insertBefore(boqEditor,boq.children[2]);
  addRow.addEventListener('click',()=>{try{const fields=['item_id','description','element','unit','quantity','rate','currency','source_ref','price_date','included_preliminaries','included_ohp'],parsed=parseCSV($('boq-csv').value.trim());const header=parsed.length?parsed.shift():fields;if(header.some(k=>!fields.includes(k))||!fields.slice(0,9).every(k=>header.includes(k)))throw new Error(lang==='zh'?'快捷录入支持标准 CSV 及两个包含项列。其他列请直接编辑。':'Quick entry supports the standard CSV and two inclusion columns. Edit other schemas directly.');const rows=parsed.map(row=>fields.map(key=>header.includes(key)?row[header.indexOf(key)]:false));const added=fields.map(key=>key==='currency'?$('boq-currency').value:key.startsWith('included_')?$('item-'+key).checked:$('item-'+key).value);if(!added[0]||!added[1])throw new Error(lang==='zh'?'请输入清单编号和工作说明。':'Enter an item ID and description.');rows.push(added);$('boq-csv').value=[fields,...rows].map(row=>row.map(csvCell).join(',')).join('\n')+'\n';markStale('boq');$('boq-error').textContent='';}catch(error){$('boq-error').textContent=error.message;}});
  const bench=makeTool('benchmark','benchmarkTitle','benchmarkNote');bench.append(el('div',{class:'dataset-note'},[el('span',{text:'ⓘ'}),el('p',{i18n:'syntheticNote'})]),el('button',{id:'load-dataset',class:'small-button',type:'button',i18n:'dataset'}),group('project',[field('benchmark','csv','','textarea'),field('benchmark','currency','GBP','text'),field('benchmark','cost_scope','building','text'),field('benchmark','source_type','synthetic','select',[['synthetic','synthetic'],['observed','observed'],['illustrative','illustrative']]),field('benchmark','building_type','','text'),field('benchmark','region','','text'),field('benchmark','target_index',100),field('benchmark','target_location_index',100)]));actions('benchmark',bench);
  const appraisal=makeTool('appraise','appraiseTitle','appraiseNote');appraisal.append(group('investment',[field('appraise','currency','GBP','text'),field('appraise','cashflows','-100000,30000,30000,30000,30000','textarea'),field('appraise','discount_rate_pct',8)]),group('residual',[field('appraise','gdv',1000000),field('appraise','non_land_cost',700000),field('appraise','target_profit_pct',20),field('appraise','profit_basis','gdv','select',[['gdv','gdvBasis'],['cost','costBasis']])]));actions('appraise',appraisal);
  const development=makeTool('development','developmentTitle','developmentNote');
  function developmentField(key){
    if(['rate_includes_preliminaries','rate_includes_ohp'].includes(key))return check('development',key);
    const options=key==='price_basis'?[['estimate_plus_inflation','estimate_plus_inflation'],['completion_index','completion_index']]:key==='risk_scope'?[['all_in','all_in'],['works_only','works_only']]:undefined;
    const type=options?'select':key==='assumptions'?'textarea':['start_date','price_date','estimate_date'].includes(key)?'date':developmentTextFields.has(key)||rangeFields.includes(key)?'text':'number';
    const node=field('development',key,developmentDefaults[key],type,options),input=node.querySelector('input');
    const specialLabels={fees_pct:'developmentFeesPct',preliminaries_pct:'developmentPreliminariesPct',overheads_profit_pct:'developmentOhpPct'};
    if(specialLabels[key]){const title=node.querySelector('label');title.dataset.i18n=specialLabels[key];title.textContent=t(specialLabels[key]);}
    if(input&&type==='number'){input.min=0;if(key.endsWith('_pct'))input.max=100;if(key.endsWith('_months'))input.step=1;if(key==='duration_months')input.min=1;if(key.endsWith('_index'))input.min='0.000001';}
    return node;
  }
  const developmentGroups=el('div',{class:'development-groups'});
  const housingGroup=group('developmentHousing',[field('development','csv',developmentOptionsCSV([],false),'textarea')]);
  const csvTitle=housingGroup.querySelector('label');csvTitle.dataset.i18n='housing_csv';csvTitle.textContent=t('housing_csv');
  housingGroup.classList.add('housing-group');housingGroup.append(el('p',{class:'group-note',i18n:'housingCsvNote'}),el('p',{class:'schema-note',text:housingColumns.join(',')}));
  const overrideBody=el('div',{class:'option-settings-body'}),overrideCards=[];
  const overrideSection=el('details',{class:'option-settings'},[el('summary',{i18n:'optionSettings'}),el('p',{class:'group-note',i18n:'overrideNote'}),overrideBody]);
  const refreshOverrides=el('button',{type:'button',class:'small-button',i18n:'refreshOptions'});
  overrideSection.append(refreshOverrides);
  function readOptionOverrides(){
    const result=new Map();
    for(const card of overrideCards){const values={};for(const input of card.inputs)if(input.value.trim()!=='')values[input.dataset.setting]=input.value;validateOptionSettings(values);result.set(card.name,values);}
    return result;
  }
  function renderOptionSettings(options,adopted=new Map()){
    overrideBody.replaceChildren();overrideCards.length=0;
    options.forEach((option,index)=>{
      const values=adopted.get(option.name)||{},inputs=[],fields=[];
      for(const key of optionSettingKeys){
        const node=field('option-'+index,key,values[key]??'',key==='start_date'?'date':'number'),input=node.querySelector('input');
        input.dataset.setting=key;if(key!=='start_date'){input.min=key==='duration_months'?1:0;if(key.endsWith('_pct'))input.max=100;if(key.endsWith('_months'))input.step=1;}
        inputs.push(input);fields.push(node);
      }
      overrideBody.append(el('fieldset',{class:'field-group'},[el('legend',{text:option.name}),el('div',{class:'field-grid'},fields)]));overrideCards.push({name:option.name,inputs});
    });
  }
  refreshOverrides.addEventListener('click',()=>{try{renderOptionSettings(parseDevelopmentCSV($('development-csv').value),readOptionOverrides());markStale('development');$('development-error').textContent='';}catch(error){$('development-error').textContent=error.message;}});
  const targetsGroup=group('developmentTargets',['hurdle_pct','discount_rate_pct','sensitivity_pct',...rangeFields].map(developmentField));
  targetsGroup.append(el('p',{class:'group-note',i18n:'rangeNote'}));
  developmentGroups.append(group('developmentProject',['project_name','currency','site_area_m2','land_rate'].map(developmentField)),group('reportIdentity',reportFields.map(developmentField)),housingGroup,overrideSection,
    group('developmentCosts',['site_clearance_rate','facilitating_cost','external_works_pct','preliminaries_pct','overheads_profit_pct','fees_pct','rate_includes_preliminaries','embedded_preliminaries_pct','rate_includes_ohp'].map(developmentField)),
    group('developmentPrices',['base_index','target_index','base_location_index','target_location_index','price_basis'].map(developmentField)),
    group('developmentRisk',['risk_scope','risk_design_pct','risk_construction_pct','risk_employer_change_pct','risk_other_pct','tender_inflation_pct','construction_inflation_pct'].map(developmentField)),
    group('developmentFinance',['duration_months','prep_months','prep_spend_pct','loan_share_pct','loan_interest_pct','loan_fee_pct','marketing_pct','start_date'].map(developmentField)),
    targetsGroup,
    group('developmentSources',['source_ref','index_source_ref','price_date','assumptions'].map(developmentField)));
  development.append(developmentGroups,el('p',{class:'group-note',i18n:'financeExplanation'}));actions('development',development);
  const developmentReset=el('button',{class:'small-button',type:'button',i18n:'resetInputs'}),housingDownload=el('button',{class:'small-button',type:'button',i18n:'saveHousingCsv'});
  developmentReset.addEventListener('click',()=>{applyInput('development',{});$('development-error').textContent='';});
  housingDownload.addEventListener('click',async()=>{housingDownload.disabled=true;try{await download('development-housing.csv','\ufeff'+developmentOptionsCSV(parseDevelopmentCSV($('development-csv').value)),'text/csv');$('development-error').textContent='';}catch(error){$('development-error').textContent=t('housingCsvError')+error.message;}finally{housingDownload.disabled=false;}});
  housingGroup.append(el('div',{class:'housing-actions'},[housingDownload,developmentReset]));
  const measuredTool='measured-boq';
  const measuredBoq=makeTool(measuredTool,'measuredBoqTitle','measuredBoqNote');
  const measuredBillRows=el('div',{class:'measured-rows','data-schedule':'items'});
  const measuredDimensionRows=el('div',{class:'measured-rows','data-schedule':'measurements'});
  const measuredItemOptions=el('datalist',{id:'measured-item-options'});
  const queryRows=el('div',{class:'measured-rows','data-schedule':'queries'});
  const queryItemOptions=el('datalist',{id:'query-item-options'});
  let nextMeasuredRow=0;

  function measuredRow(section,row){
    const isItem=section===measuredBillRows;
    const prefix='measured-row-'+(++nextMeasuredRow);
    const card=el('div',{class:'measured-row'});
    const readControl=node=>node.querySelector('input,select');
    const makeField=(key,options,title=key)=>{
      const multiline=['description','drawing_ref','note'].includes(key);
      const node=field(prefix,key,row[key],multiline?'textarea':options?'select':'text',options);
      if(multiline){
        node.classList.add('wide');
        node.querySelector('textarea').rows=2;
      }
      if(title!==key){const label=node.querySelector('label');label.dataset.i18n=title;label.textContent=t(title);}
      return node;
    };
    if(isItem){
      const kind=makeField('kind',measuredKinds.map(value=>[value,value]));
      const unit=makeField('unit',measuredUnits.map(value=>[value,value]));
      const itemId=makeField('item_id');
      const quantity=makeField('quantity',null,'billed_quantity');
      const rate=makeField('rate');
      for(const node of [quantity,rate])readControl(node).inputMode='decimal';
      const refreshQuantity=()=>{
        const value=readControl(kind).value;
        quantity.hidden=value!=='fixed'&&value!=='pc_sum';
      };
      readControl(kind).addEventListener('change',()=>{
        if(readControl(kind).value==='pc_sum'){
          readControl(unit).value='item';
          readControl(quantity).value='1';
        }
        refreshQuantity();
        refreshMeasuredItemOptions();
      });
      readControl(itemId).addEventListener('input',refreshMeasuredItemOptions);
      refreshQuantity();
      const details=el('details',{class:'measured-rate-details'},[
        el('summary',{i18n:'measuredRateDetails'}),
        el('div',{class:'field-grid'},[makeField('element'),makeField('currency'),makeField('source_ref'),makeField('price_date')]),
      ]);
      for(const key of ['included_preliminaries','included_ohp']){
        const node=check(prefix,key);
        readControl(node).checked=Boolean(row[key]);
        details.append(node);
      }
      const description=makeField('description');
      description.addEventListener('change',refreshMeasuredItemOptions);
      card.append(el('div',{class:'field-grid'},[itemId,kind,description,unit,rate,quantity]),details);
    }else{
      const itemId=makeField('item_id');
      readControl(itemId).setAttribute('list',measuredItemOptions.id);
      const timesing=makeField('timesing');
      readControl(timesing).inputMode='numeric';
      const dimensions=makeField('dimensions',null,'dimensions_m');
      dimensions.classList.add('wide');
      card.append(el('div',{class:'field-grid'},[makeField('measurement_id'),itemId,makeField('drawing_ref'),
        makeField('operation',[['add','add'],['deduct','deduct']]),timesing,dimensions,makeField('note',null,'measurement_note')]));
    }
    const remove=el('button',{type:'button',class:'text-button measured-remove',i18n:isItem?'removeMeasuredItem':'removeMeasurement'});
    remove.addEventListener('click',()=>{
      card.remove();
      if(isItem)refreshMeasuredItemOptions();
      markStale(measuredTool);
      section.nextElementSibling.focus();
    });
    card.append(remove);
    return card;
  }
  function readRow(card){
    return Object.fromEntries(Array.from(card.querySelectorAll('[name]:enabled'),
      control=>[control.name,control.type==='checkbox'?control.checked:control.value]));
  }
  function measuredRows(section){
    return Array.from(section.children,readRow);
  }
  function refreshMeasuredItemOptions(){
    const rows=measuredRows(measuredBillRows);
    const ids=rows.filter(row=>row.kind==='measured').map(row=>row.item_id.trim()).filter(Boolean);
    measuredItemOptions.replaceChildren(...Array.from(new Set(ids),value=>el('option',{value})));
    queryItemOptions.replaceChildren(...rows.filter(row=>row.item_id.trim()).map(row=>
      el('option',{value:row.item_id.trim(),label:row.description})));
  }
  function queryLink(row,add){
    const prefix='query-link-'+(++nextMeasuredRow);
    const item=field(prefix,'item_id',row.item_id,'text');
    const id=item.querySelector('input');
    id.setAttribute('list',queryItemOptions.id);
    id.required=true;
    const treatment=field(prefix,'action',row.action||'reference','select',queryActions.map(key=>[key,key]));
    const action=treatment.querySelector('select');
    const rate=field(prefix,'alternative_rate',row.alternative_rate,'text');
    rate.querySelector('input').inputMode='decimal';
    rate.querySelector('input').required=true;
    function updateRate(){
      rate.hidden=action.value!=='reprice';
      rate.querySelector('input').disabled=rate.hidden;
    }
    action.addEventListener('change',updateRate);
    updateRate();
    const remove=el('button',{type:'button',class:'text-button',i18n:'removeLink'});
    const link=el('div',{class:'query-link'},[item,treatment,rate,remove]);
    remove.addEventListener('click',()=>{
      link.remove();
      markStale(measuredTool);
      add.focus();
    });
    return link;
  }
  function queryCard(row){
    const prefix='query-row-'+(++nextMeasuredRow);
    const status=field(prefix,'status',row.status,'select',queryStatuses.map(key=>[key,key]));
    const fields=el('div',{class:'field-grid'},[field(prefix,'query_id',row.query_id,'text'),status]);
    for(const key of ['question','basis','reason','source_ref']){
      const wrap=field(prefix,key,row[key],'textarea');
      wrap.classList.add('wide');
      wrap.querySelector('textarea').rows=2;
      if(key==='source_ref'){
        const title=wrap.querySelector('label');
        title.dataset.i18n='querySource';
        title.textContent=t('querySource');
      }
      fields.append(wrap);
    }
    const stateInput=status.querySelector('select');
    function requireEvidence(){
      for(const control of fields.querySelectorAll('textarea,input')){
        control.required=control.name==='source_ref'?stateInput.value==='resolved':
          stateInput.value!=='open'||['question','query_id'].includes(control.name);
      }
    }
    stateInput.addEventListener('change',requireEvidence);
    requireEvidence();
    const links=el('div',{class:'query-links'});
    const add=el('button',{type:'button',class:'small-button',i18n:'addLink'});
    const remove=el('button',{type:'button',class:'text-button',i18n:'removeQuery'});
    const card=el('div',{class:'measured-row query-editor'},[
      fields,el('p',{class:'group-note',i18n:'queryRules'}),links,el('div',{class:'query-tools'},[add,remove]),
    ]);
    for(const link of row.links)links.append(queryLink(link,add));
    add.addEventListener('click',()=>{
      const node=queryLink({},add);
      links.append(node);
      markStale(measuredTool);
      node.querySelector('input').focus();
    });
    remove.addEventListener('click',()=>{
      card.remove();
      markStale(measuredTool);
      queryRows.nextElementSibling.focus();
    });
    return card;
  }
  function readQueries(){
    return Array.from(queryRows.children,card=>({
      ...readRow(card.firstElementChild),links:measuredRows(card.querySelector('.query-links')),
    }));
  }
  function measuredRowGroup(title,section,buttonLabel,defaults,hint){
    const add=el('button',{type:'button',class:'small-button',i18n:buttonLabel});
    add.addEventListener('click',()=>{
      const card=section===queryRows?queryCard(defaults):measuredRow(section,defaults);
      section.append(card);
      markStale(measuredTool);
      card.querySelector('input').focus();
    });
    const contents=[el('legend',{i18n:title})];
    if(hint)contents.push(el('p',{class:'group-note',i18n:hint}));
    return el('fieldset',{class:'field-group'},[...contents,section,add]);
  }
  function loadMeasuredForm(form){
    for(const key of formFields[measuredTool])$(measuredTool+'-'+key).value=form.fields[key]??'';
    measuredBillRows.replaceChildren(...form.items.map(row=>measuredRow(measuredBillRows,row)));
    measuredDimensionRows.replaceChildren(...form.measurements.map(row=>measuredRow(measuredDimensionRows,row)));
    queryRows.replaceChildren(...form.queries.map(queryCard));
    refreshMeasuredItemOptions();
    markStale(measuredTool);
  }
  const measuredPaste=el('details',{class:'measured-paste'},[el('summary',{i18n:'pasteSchedule'})]);
  const pastedSchedule=field(measuredTool,'schedule_json','','textarea');
  for(const event of ['input','change'])pastedSchedule.addEventListener(event,e=>e.stopPropagation());
  const applySchedule=el('button',{type:'button',class:'small-button',i18n:'applySchedule'});
  const pasteError=el('div',{class:'form-error',role:'alert'});
  applySchedule.addEventListener('click',()=>{
    try{
      const textarea=pastedSchedule.querySelector('textarea');
      applyInput(measuredTool,JSON.parse(textarea.value));
      textarea.value='';
      measuredPaste.open=false;
      pasteError.textContent='';
      $(measuredTool+'-error').textContent='';
      status('uploaded');
      $(measuredTool+'-project_name').focus();
    }catch(error){pasteError.textContent=error.message;}
  });
  measuredPaste.append(pastedSchedule,applySchedule,pasteError);
  measuredBoq.append(measuredPaste,measuredItemOptions,queryItemOptions,
    group('project',[field(measuredTool,'project_name','','text'),field(measuredTool,'currency','GBP','text'),
      field(measuredTool,'quantity_places',6,'text'),field(measuredTool,'measurement_standard','','text')]),
    measuredRowGroup('measuredItems',measuredBillRows,'addMeasuredItem',{kind:'measured',unit:'m3'}),
    measuredRowGroup('measurementRows',measuredDimensionRows,'addMeasurement',{timesing:1,operation:'add'},'dimensionsHelp'),
    measuredRowGroup('queries',queryRows,'addQuery',{status:'open',links:[]},'queriesHelp'),
    allowances(measuredTool));
  actions(measuredTool,measuredBoq);
  const shortcuts=el('div',{class:'measured-shortcuts'});
  for(const [label,section] of [['measuredItems',measuredBillRows],['measurementRows',measuredDimensionRows],['queries',queryRows]]){
    const button=el('button',{type:'button',class:'small-button',i18n:label});
    button.addEventListener('click',()=>{
      const target=section.querySelector('input')||section.nextElementSibling;
      target.focus({preventScroll:true});
      section.parentElement.scrollIntoView({block:'start'});
    });
    shortcuts.append(button);
  }
  shortcuts.append(el('button',{class:'primary-button',type:'submit',i18n:'jumpCalculate'}));
  measuredPaste.before(shortcuts);
  function readFields(tool){const data={};for(const key of formFields[tool]){const input=$(tool+'-'+key);data[key]=input.type==='checkbox'?input.checked:input.value;}return data;}
  function payload(tool){
    const data=readFields(tool);
    if(tool===measuredTool)return measuredBoqInput({
      fields:data,items:measuredRows(measuredBillRows),measurements:measuredRows(measuredDimensionRows),
      queries:readQueries(),
    });
    if(tool==='development'){try{return developmentPayload(data,readOptionOverrides());}catch(error){throw new Error(t('housingCsvError')+error.message);}}if(tool==='early'&&state.indexSource)data.index_source=state.indexSource;if(tool==='rate')data.materials=Array.from(materialBody.children).map(row=>Object.fromEntries(Array.from(row.querySelectorAll('[data-material]')).map(input=>[input.dataset.material,input.value])));if(tool==='boq'){const {csv,...project}=data;return {csv,project};}if(tool==='benchmark'){const {csv,target_index,target_location_index,...filters}=data;return {csv,target_index,target_location_index,filters};}if(tool==='appraise'){try{data.cashflows=parseCashflows(data.cashflows);}catch(_e){throw new Error(t('cashflowError'));}}return data;}
  function applyInput(tool,data){let values=normalizedInputs(tool,data);if(tool===measuredTool){loadMeasuredForm(values);return;}if(tool==='early')state.indexSource=restoreIndexSource(data);if(tool==='boq')values={...values.project,csv:values.csv};if(tool==='benchmark')values={...values.filters,csv:values.csv,target_index:values.target_index,target_location_index:values.target_location_index};for(const key of formFields[tool]){const input=$(tool+'-'+key);if(input.type==='checkbox')input.checked=values[key]===true||values[key]==='true';else input.value=Array.isArray(values[key])?values[key].join(','):values[key]??'';}if(tool==='development')renderOptionSettings(values.options,new Map(values.options.map(option=>[option.name,option.settings||{}])));if(tool==='rate'){if(!Array.isArray(values.materials))throw new Error('materials must be an array');materialBody.replaceChildren();values.materials.forEach(materialRow);}markStale(tool);showDimensions();}
  function markStale(tool){state.revisions[tool]=(state.revisions[tool]||0)+1;if(!state.results[tool]||state.results[tool].stale)return;state.results[tool].stale=true;renderResult(tool);updatePrint();}
  for(const tool of Object.keys(formFields)){
    const form=$(tool+'-form');
    form.addEventListener('input',()=>markStale(tool));
    form.addEventListener('change',()=>markStale(tool));
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      if(state.loading||state.pending[tool])return;
      const buttons=Array.from(form.querySelectorAll('button[type=submit]'));
      const revision=state.revisions[tool]||0;
      const errorNode=$(tool+'-error');
      errorNode.textContent='';
      state.pending[tool]=true;
      for(const button of buttons){
        button.disabled=true;
        button.textContent=t('working');
      }
      try{
        const inputs=payload(tool);
        const response=await fetch(apiPaths[tool],{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(inputs)});
        const result=await response.json();
        if(!response.ok)throw new Error(result.error||t('failed'));
        const stale=revision!==(state.revisions[tool]||0);
        state.results[tool]={value:result,inputs,stale};
        renderResult(tool);
        updatePrint();
        if(tool===measuredTool&&!stale&&state.active===tool){
          const panel=$('result-'+tool);
          panel.scrollTop=0;
          panel.tabIndex=-1;
          panel.focus({preventScroll:true});
          panel.scrollIntoView({block:'start'});
        }
      }catch(error){
        errorNode.textContent=t('failed')+' '+error.message;
        if(tool===measuredTool&&state.active===tool)errorNode.scrollIntoView({block:'center'});
      }finally{
        state.pending[tool]=false;
        for(const button of buttons){
          button.disabled=state.loading;
          button.textContent=t(button.dataset.i18n);
        }
      }
    });
  }
  function showDimensions(){const method=$('takeoff-method').value;const fields={rectangle:['length','width','count','deduction'],volume:['length','width','height','count','deduction'],linear:['length','count','deduction'],count:['count','deduction'],centreline:['length','width','wall_thickness','count','deduction'],strip_foundation:['length','width','wall_thickness','count','trench_width','trench_depth','concrete_width','concrete_depth','other_displaced_volume']}[method]||[];for(const key of formFields.takeoff.filter(k=>k!=='method'))$( 'takeoff-'+key).parentElement.hidden=!fields.includes(key);}
  $('takeoff-method').addEventListener('change',showDimensions);showDimensions();
  function fmt(value){if(value===null||value===undefined)return t('na');if(typeof value==='number')return new Intl.NumberFormat(lang==='zh'?'zh-CN':'en-GB',{maximumFractionDigits:6}).format(value);return String(value);}
  function moneyDisplay(value, places=2){
    return new Intl.NumberFormat(lang==='zh'?'zh-CN':'en-GB',{minimumFractionDigits:2,maximumFractionDigits:places}).format(value);
  }
  function table(rows,keys,{labels={},format=fmt}={}){const node=el('table'),head=el('thead',{},[el('tr',{},keys.map(key=>el('th',{text:t(labels[key]||key)})))]),body=el('tbody');for(const row of rows){body.append(el('tr',{},keys.map(key=>el('td',{text:format(key==='label'?t(row[key]):row[key],key)}))));}node.append(head,body);return el('div',{class:'table-wrap'},[node]);}
  const primary={early:'total',takeoff:'quantity',rate:'quoted_rate',boq:'total',benchmark:'median_cost_per_m2',appraise:'npv'};
  const secondary={early:['adjusted_rate','cost_per_m2','direct_cost'],takeoff:['gross_quantity','deduction','centreline_m','excavation_m3','concrete_m3','backfill_m3'],rate:['material','labour','plant','subcontract','direct_rate'],boq:['direct_cost','preliminaries','contingency'],benchmark:['sample_count','p25_cost_per_m2','p75_cost_per_m2','mean_deviation_pct','over_budget_count'],appraise:['irr_pct','payback_period','discounted_payback_period','residual_land_value']};
  primary['measured-boq']=primary.boq;
  secondary['measured-boq']=['direct_cost','preliminaries','overheads_profit','contingency'];
  function exportControls(tool,record){
    const controls=el('div',{class:'result-actions export-controls'}),select=el('select',{id:'report-language-'+tool,'aria-label':t('exportLanguage')});
    for(const language of ['bilingual','zh','en'])select.append(el('option',{value:language,text:t(language)}));
    select.value=state.reportLanguages[tool]||'bilingual';select.addEventListener('change',()=>{state.reportLanguages[tool]=select.value;});
    controls.append(el('label',{for:select.id,text:t('exportLanguage')}),select);
    for(const kind of ['xlsx','zip','html','csv','json']){
      const button=el('button',{class:'small-button',type:'button',text:t(kind),'data-export':kind});button.disabled=record.stale;
      button.addEventListener('click',async()=>{
        try{
          const request=reportExportRequest(tool,kind,record,select.value);button.disabled=true;button.textContent=t('preparingReport');
          const response=await fetch('/api/export',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)}),attachment=await response.json();
          if(!response.ok)throw new Error(attachment.error||t('failed'));
          if(record.stale||state.results[tool]!==record)throw new Error(t('stale'));
          if(typeof attachment.url!=='string'||!/^\/download\/[A-Za-z0-9_-]+$/.test(attachment.url))throw new Error('Invalid download response');
          const anchor=el('a',{href:attachment.url,download:attachment.filename});document.body.append(anchor);anchor.click();anchor.remove();$(tool+'-error').textContent='';
        }catch(error){$(tool+'-error').textContent=error.message;}
        finally{button.disabled=record.stale;button.textContent=t(kind);}
      });controls.append(button);
    }
    return controls;
  }
  function renderResult(tool){
    const record=state.results[tool];
    if(!record)return;
    const r=record.value,node=$('result-'+tool);
    if(tool==='development'){renderDevelopmentResult(record,node);return;}
    node.replaceChildren(el('div',{class:'result-heading'},[
      el('h3',{text:t('result')}),el('span',{class:'result-state',text:t(record.stale?'pending':'ready')}),
    ]));
    const body=el('div',{class:'result-body'});
    if(record.stale)body.append(el('p',{class:'stale-notice',text:t('stale')}));
    const key=tool==='takeoff'&&r.quantity===undefined?'excavation_m3':primary[tool];
    const metricValue=value=>tool===measuredTool?moneyDisplay(value):fmt(value);
    body.append(el('div',{class:'primary-metric'},[
      el('div',{class:'metric-label',text:t(key)}),el('div',{class:'metric-value',text:metricValue(r[key])}),
      el('div',{class:'metric-unit',text:r.currency||r.unit||'m³'}),
    ]));
    const metrics=el('div',{class:'metrics-grid'});
    for(const metric of secondary[tool])if(metric in r)metrics.append(el('div',{class:'small-metric'},[
      el('div',{class:'metric-label',text:t(metric)}),el('div',{class:'metric-value',text:metricValue(r[metric])}),
    ]));
    body.append(metrics);
    if(r.breakdown&&!r.taking_off){body.append(el('h4',{class:'result-section-title',text:t('breakdown')}),table(r.breakdown,['label','base','percent','amount']));}
    if(r.taking_off){
      if(r.query_register)renderQueries(body,record);
      for(const [section,fields,labels] of [
        ['taking_off',['measurement_id','item_id','drawing_ref','timesing','dimensions','operation','note'],{dimensions:'dimensions_m',note:'measurement_note'}],
        ['squaring',['measurement_id','item_id','unit','squared_quantity'],{}],
        ['abstract',['item_id','unit','added_quantity','deducted_quantity','net_quantity','quantity'],{quantity:'billed_quantity'}],
      ]) appendMeasuredTable(body,section,r[section],fields,labels);
      appendMeasuredTable(body,'rows',r.items,['item_id','kind','description','unit','quantity','rate','total'],{quantity:'billed_quantity'});
      if(r.daywork_rates.length)appendMeasuredTable(body,'daywork_rates',r.daywork_rates,['item_id','description','unit','rate']);
    }else if(r.items){
      body.append(el('h4',{class:'result-section-title',text:t('rows')}),table(r.items,['item_id','description','unit','quantity','rate','total']));
    }
    if(r.breakdown&&r.taking_off){
      appendMeasuredTable(body,'breakdown',r.breakdown,['label','base','percent','amount']);
    }
    if(r.element_totals){body.append(el('h4',{class:'result-section-title',text:t('elementTotals')}),table(Object.entries(r.element_totals).map(([element,total])=>({element,total})),['element','total']));}
    if(r.projects){body.append(el('h4',{class:'result-section-title',text:t('rows')}),el('div',{class:'project-table'},[table(r.projects.slice(0,50),['project_id','normalized_cost_per_m2','cost_deviation_pct'])]),el('p',{class:'group-note',text:t('showAll')}));}
    if(r.discounted_cashflows){body.append(el('h4',{class:'result-section-title',text:t('npvPeriods')}),table(r.discounted_cashflows.map((present_value,period)=>({period,present_value})),['period','present_value']));}
    if(r.formula)body.append(el('p',{class:'formula-note',text:r.formula}));
    if(r.warnings?.length){const list=el('ul',{class:'warning-list'});r.warnings.forEach(w=>list.append(el('li',{text:translateWarning(w)})));body.append(el('h4',{class:'result-section-title',text:t('notes')}),list);}
    body.append(el('p',{class:'group-note',text:t('precisionNote')}),el('details',{class:'report-inputs'},[el('summary',{text:t('inputs')}),el('pre',{text:JSON.stringify(record.inputs,null,2)})]));node.append(body);
    const exports=exportControls(tool,record);if(tool==='rate'||(tool==='takeoff'&&r.quantity!==undefined)){const button=el('button',{id:'transfer-'+tool,class:'small-button',type:'button',text:t(tool==='rate'?'useRate':'useQuantity')});button.disabled=record.stale;button.addEventListener('click',()=>{if(tool==='rate'){$('item-rate').value=r.quoted_rate;$('boq-currency').value=r.currency;$('item-unit').value=r.unit;const included=rateInclusions(r);$('item-included_ohp').checked=included.included_ohp;$('item-included_preliminaries').checked=false;}else{$('item-quantity').value=r.quantity;$('item-unit').value=r.unit;}setTab('boq');status('transferNotice');});exports.append(button);}node.insertBefore(exports,body);
  }
  function renderQueries(body,record){
    const r=record.value;
    const block=el('section',{class:'review-section'});
    const showOpen=el('button',{type:'button',class:'small-button','aria-pressed':'false',text:t('reviewOnly')});
    const title=el('div',{class:'query-tools'},[el('h4',{text:t('queryResults')}),showOpen]);
    const figures=el('dl',{class:'review-totals'});
    for(const [key,value] of [['reviewCount',r.unresolved_query_count],['reviewItems',r.unresolved_item_count],
      ['reviewCost',moneyDisplay(r.unresolved_direct_cost)+' '+r.currency]]){
      figures.append(el('div',{},[el('dt',{text:t(key)}),el('dd',{text:value})]));
    }
    block.append(title,figures,el('p',{class:'group-note',text:t('reviewLabel')+' '+t('queryNote')}));
    function groupRows(rows){
      const byQuery=new Map();
      for(const row of rows){
        if(!byQuery.has(row.query_id))byQuery.set(row.query_id,[]);
        byQuery.get(row.query_id).push(row);
      }
      return byQuery;
    }
    const links=groupRows(r.query_links),effects=groupRows(r.query_effects);
    const signed=value=>(value>0?'+':'')+moneyDisplay(value);
    function format(value,key){
      if(value==null)return '—';
      if(key==='action')return t(value);
      if(key==='amount_change')return signed(value);
      if(key==='alternative_rate'||key==='rate')return moneyDisplay(value,6);
      return typeof value==='number'?moneyDisplay(value):value;
    }
    r.query_register.forEach((row,index)=>{
      const heading=el('summary',{},[
        el('strong',{text:row.query_id}),el('span',{class:'query-status',text:t(row.status)}),
        el('span',{class:'query-question',text:row.question}),
      ]);
      if(row.alternative_total!=null){
        heading.append(el('span',{class:'query-amounts'},[
          el('span',{text:t('alternative_total')+' '+moneyDisplay(row.alternative_total)}),
          el('strong',{text:t('total_change')+' '+signed(row.total_change)}),
        ]));
      }
      const detail=el('details',{class:'query-result','data-status':row.status},[heading]);
      const notes=el('dl',{class:'query-evidence'});
      for(const key of ['basis','reason','source_ref']){
        if(row[key])notes.append(el('dt',{text:t(key==='source_ref'?'querySource':key)}),el('dd',{text:row[key]}));
      }
      if(notes.children.length)detail.append(notes);
      if(links.has(row.query_id)){
        const rows=links.get(row.query_id);
        const columns=['item_id','action','amount','alternative_amount','amount_change'];
        if(rows.some(link=>link.action==='reprice'))columns.splice(2,0,'rate','alternative_rate');
        detail.append(table(rows,columns,{format,labels:{amount:'original',alternative_amount:'altAmount',amount_change:'change'}}));
      }
      if(effects.has(row.query_id)){
        detail.append(table(effects.get(row.query_id),['label','amount','alternative_amount','amount_change','base','alternative_base'],{
          format,labels:{label:'queryStage',amount:'queryCost',alternative_amount:'altAmount',
            amount_change:'change',base:'queryBasis',alternative_base:'altBase'},
        }));
      }
      if(!record.stale){
        const edit=el('button',{class:'text-button',type:'button',text:t('editQuery')});
        edit.addEventListener('click',()=>queryRows.children[index].querySelector('[name=question]').focus());
        detail.append(edit);
      }
      block.append(detail);
    });
    showOpen.hidden=r.unresolved_query_count===0||r.unresolved_query_count===r.query_register.length;
    showOpen.addEventListener('click',()=>{
      const filtering=block.classList.toggle('unresolved-only');
      showOpen.setAttribute('aria-pressed',String(filtering));
      showOpen.textContent=t(filtering?'allQueries':'reviewOnly');
    });
    body.append(block);
  }
  function appendMeasuredTable(body, heading, rows, columns, labels={}){
    const preview=rows.slice(0,40);
    function format(value,key){
      if(key==='operation'||key==='kind')return t(value);
      if(key==='rate')return moneyDisplay(value,6);
      if(['base','amount','total'].includes(key))return moneyDisplay(value);
      return fmt(value);
    }
    body.append(el('h4',{class:'result-section-title',text:t(heading)}),table(preview,columns,{labels,format}));
    if(rows.length>preview.length)body.append(el('p',{class:'group-note',text:t('showAll')}));
  }
  function renderDevelopmentResult(record,node){
    const r=record.value,body=el('div',{class:'result-body development-result'}),format=(value,key)=>formatDevelopmentValue(value,key,lang==='zh'?'zh-CN':'en-GB');
    node.replaceChildren(el('div',{class:'result-heading'},[el('h3',{text:t('comparison')}),el('span',{class:'result-state',text:t('ready')})]));
    if(record.stale)body.append(el('p',{class:'stale-notice',text:t('stale')}));
    const recommendation=developmentRecommendation(r);
    if(recommendation)body.append(el('div',{class:'recommendation'},[el('strong',{text:t('recommended')}),el('span',{text:recommendation})]));
    else body.append(el('p',{class:'no-viable',text:t('noViable')}));
    body.append(el('p',{class:'source-meta',text:[r.project_name,r.currency,t('option_count')+': '+fmt(r.option_count),t('viable_count')+': '+fmt(r.viable_count)].filter(Boolean).join(' · ')}),
      table(r.options,['name','gifa_m2','units_count','total','gdv','profit','return_on_cost_pct','profit_on_gdv_pct','meets_hurdle'],{labels:{name:'option'},format}),
      el('p',{class:'group-note',text:t('financeExplanation')}));
    for(const option of r.options){
      const details=el('details',{class:'development-option'}),content=el('div',{class:'option-detail-body'});
      details.append(el('summary',{},[el('span',{text:option.name}),el('span',{class:option.meets_hurdle?'viability viable':'viability',text:t('meets_hurdle')+': '+t(option.meets_hurdle?'yes':'no')})]));
      const metrics=el('div',{class:'metrics-grid development-metrics'});
      for(const key of ['cost_per_m2','cost_per_unit','land_cost','works_and_fees','finance','interest','arrangement_fee','loan_principal','breakeven_gdv','target_gdv','residual_land_value','affordable_cost','budget_npv','equity_npv','budget_irr_annual_pct','equity_irr_annual_pct'])if(key in option)metrics.append(el('div',{class:'small-metric'},[el('div',{class:'metric-label',text:t(key)}),el('div',{class:'metric-value',text:format(option[key],key)})]));
      content.append(el('h4',{class:'result-section-title',text:t('adoptedSettings')}),table(Object.entries(option.effective_settings||{}).map(([key,value])=>({label:key,value})),['label','value'],{format}),metrics,el('h4',{class:'result-section-title',text:t('breakdown')}),table(option.breakdown||[],['label','base','percent','amount'],{format}),
        el('h4',{class:'result-section-title',text:t('housingDetail')}),table(option.housing||[],['name','count','area_m2','adjusted_rate','gifa_m2','cost','gdv','source_ref','area_source_ref'],{labels:{name:'housingName'},format}),
        el('h4',{class:'result-section-title',text:t('monthlyFinance')}),table(option.cashflows||[],['month','date','spend_fraction','land_payment','works_payment','sales','marketing','budget_cashflow','loan_draw','loan_balance','interest','arrangement_fee','loan_repayment','equity_cashflow','present_value'],{format}),
        el('h4',{class:'result-section-title',text:t('sensitivityTitle')+' ('+(option.sensitivity||[]).length+')'}),table(option.sensitivity||[],['cost_change_pct','value_change_pct','total','gdv','profit','return_on_cost_pct','meets_hurdle'],{format}));
      details.append(content);body.append(details);
    }
    if(r.warnings?.length){const warnings=el('ul',{class:'warning-list'});for(const warning of r.warnings)warnings.append(el('li',{text:warning.includes(' / ')?warning.split(' / ')[lang==='zh'?0:1]:translateWarning(warning)}));body.append(el('h4',{class:'result-section-title',text:t('notes')}),warnings);}
    body.append(el('p',{class:'group-note',text:t('developmentPrecision')}),el('details',{class:'report-inputs development-inputs'},[el('summary',{text:t('inputs')}),el('pre',{text:JSON.stringify(record.inputs,null,2)})]));
    const exports=exportControls('development',record);
    node.append(exports,body);
  }
  function translateWarning(w){if(lang==='en')return w;const translations={
    'Record the rate source and price date before using the estimate for a project.':'用于项目估价前，请补全单价来源和价格日期。',
    'The base includes stated on-costs; zero additional allowance does not strip embedded costs.':'原始单价含附加费用；将额外比例设为零不会移除单价中已含的费用。',
    'Net geometric quantities. Apply the project measurement rules to descriptions and deductions.':'结果为几何净工程量，请按项目计量规则确定项目描述与扣减。',
    'Rectangular continuous strip only. Junctions, working space, earthwork support, bulking and disposal are separate measured items.':'仅计算连续矩形条形基础。交接、工作空间、土方支护、膨胀及弃土应单独计量。',
    'Use total crew output, not individual output. Check whether subcontract and plant quotes already include labour or other costs.':'按整个班组的产量计算。核对分包和机械报价是否已经包含人工或其他成本。',
    'Illustrative/synthetic records demonstrate the workflow; they are not empirical market estimates or evidence of causal cost drivers.':'教学与模拟记录用于演示流程，不能作为实际市场估价或成本因果关系的证据。',
    'Fewer than 10 comparable records; interpret the descriptive range cautiously.':'可比记录不足 10 条，请谨慎使用这组数据的描述性区间。',
    'Multiple building functions may be pooled; select a building type for project benchmarking.':'当前可能混合多种建筑用途，实际对标时请筛选建筑用途。',
    'Location indexes normalize supplied prices; they do not remove specification, procurement or scope differences.':'地区指数只能调整提供的价格，不能消除规格、采购或费用范围的差异。',
    'IRR is unavailable: require an initial outflow followed only by nonnegative flows for a unique conventional result.':'无法给出唯一的常规 IRR；现金流须为初始支出，后续各期非负。',
    'IRR outside the supported search range.':'IRR 超出了支持的搜索范围。',
    'Index basis not fully recorded. Confirm one shared index series/base year and consistent location-index basis before applying this comparison.':'指数基准记录不完整。对标前请确认统一的指数系列、基年和地区指数基准。'};
    if(translations[w])return translations[w];const missing=w.match(/^(\d+) item\(s\) lack a complete rate source and price date\.$/);return missing?missing[1]+' 个清单项缺少完整的价格来源和日期。':w;
  }
  async function download(name,content){const response=await fetch('/api/source',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({filename:name,content})}),attachment=await response.json();if(!response.ok)throw new Error(attachment.error||t('failed'));if(!/^\/download\/[A-Za-z0-9_-]+$/.test(attachment.url))throw new Error('Invalid download URL');const a=el('a',{href:attachment.url,download:name});document.body.append(a);a.click();a.remove();}
  for(const tool of ['boq','benchmark','development']){const file=el('input',{type:'file',accept:'.csv,text/csv'}),wrap=el('label',{class:'file-label'},[label('csvImport'),file]);$(tool+'-csv').parentElement.prepend(wrap);file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f)return;if(f.size>5000000)throw new Error('CSV file exceeds 5 MB');const content=await file.text();if(tool==='development')parseDevelopmentCSV(content);$(tool+'-csv').value=content;markStale(tool);status('uploaded');}catch(error){$(tool+'-error').textContent=error.message;}finally{file.value='';}});}
  for(const tool of Object.keys(formFields)){const controls=el('div',{class:'upload-actions'}),save=el('button',{class:'small-button',type:'button',text:t('inputJson'),'data-i18n':'inputJson'}),file=el('input',{type:'file',accept:'.json,application/json'}),load=el('label',{class:'file-label'},[label('inputImport'),file]);save.addEventListener('click',async()=>{save.disabled=true;try{await download(tool+'-inputs.json',JSON.stringify(payload(tool),null,2));$(tool+'-error').textContent='';}catch(error){$(tool+'-error').textContent=error.message;}finally{save.disabled=false;}});file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f)return;if(f.size>5000000)throw new Error('File exceeds 5 MB');const input=JSON.parse(await f.text());if(!input||Array.isArray(input)||typeof input!=='object')throw new Error('Input must be a JSON object');applyInput(tool,input);status('uploaded');}catch(error){$(tool+'-error').textContent=error.message;}finally{file.value='';}});controls.append(save,load);$(tool+'-form').prepend(controls);}
  function updatePrint(){const visible=Object.entries(state.results).filter(([tool])=>tool===state.active||(state.active==='takeoff'&&tool==='rate'));$('print-report').disabled=!visible.length||visible.some(([,r])=>r.stale);}
  function setTab(tool){state.active=tool;for(const button of document.querySelectorAll('[data-tool]')){const active=button.dataset.tool===tool;button.setAttribute('aria-selected',active);button.tabIndex=active?0:-1;$('panel-'+button.dataset.tool).hidden=!active;}updatePrint();}
  const tabs=Array.from(document.querySelectorAll('[data-tool]'));for(const tab of tabs){tab.addEventListener('click',()=>setTab(tab.dataset.tool));tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const i=tabs.indexOf(tab),next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();setTab(tabs[next].dataset.tool);}});}
  $('print-report').addEventListener('click',()=>window.print());
  let printDetails=[];
  window.addEventListener('beforeprint',()=>{printDetails=Array.from(document.querySelectorAll('.development-option,.query-result')).map(details=>[details,details.open]);for(const [details] of printDetails)details.open=true;});
  window.addEventListener('afterprint',()=>{for(const [details,open] of printDetails)details.open=open;printDetails=[];});
  async function loadDataset(){try{const response=await fetch('/api/dataset');if(!response.ok)throw new Error('Dataset unavailable');const data=await response.json();applyInput('benchmark',{csv:data.csv,filters:{currency:'GBP',source_type:'synthetic',cost_scope:'building',region:'',building_type:''},target_index:100,target_location_index:100});status('uploaded');}catch(error){$('benchmark-error').textContent=error.message;}}
  $('load-dataset').addEventListener('click',loadDataset);
  $('load-example').addEventListener('click',async()=>{state.loading=true;$('load-example').disabled=true;for(const tool of Object.keys(formFields))$(tool+'-calculate').disabled=true;try{const response=await fetch('/api/example');if(!response.ok)throw new Error('Examples unavailable');const data=await response.json();for(const tool of ['early','takeoff','rate','boq','appraise','development','measured-boq'])applyInput(tool,data[tool]);await loadDataset();status('loaded');}catch(error){status('failed',true);$('global-status').append(' '+error.message);}finally{state.loading=false;$('load-example').disabled=false;for(const tool of Object.keys(formFields))$(tool+'-calculate').disabled=!!state.pending[tool];}});
  function translate(){document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.title=lang==='zh'?'量价工坊 · Construction Cost Studio':'Construction Cost Studio';for(const node of document.querySelectorAll('[data-i18n]'))node.textContent=t(node.dataset.i18n);$('language-toggle').textContent=lang==='zh'?'EN ⇄':'中文 ⇄';$('language-toggle').setAttribute('aria-label',lang==='zh'?'Switch to English':'切换到中文');$('workspace').setAttribute('aria-label',t('workspaceTitle'));document.querySelector('.tabs').setAttribute('aria-label',t('workspaceTitle'));for(const node of document.querySelectorAll('[data-material]'))node.setAttribute('aria-label',t(node.dataset.material));for(const node of document.querySelectorAll('.remove-material'))node.setAttribute('aria-label',t('remove'));for(const tool of Object.keys(state.results))renderResult(tool);$('global-status').textContent='';}
  $('language-toggle').addEventListener('click',()=>{lang=lang==='zh'?'en':'zh';try{localStorage.setItem('cost-language',lang);}catch(_e){}translate();});translate();
  async function loadIndices(){try{const response=await fetch('/api/indices');if(!response.ok)throw new Error('No indexes');const data=await response.json();state.indices=data.rows;const series=[...new Set(data.rows.map(r=>r.series))].sort(),months=[...new Set(data.rows.map(r=>r.period))].sort();for(const s of series)$('opi-series').append(el('option',{value:s,text:s}));for(const month of months){$('opi-base').append(el('option',{value:month,text:month}));$('opi-target').append(el('option',{value:month,text:month}));}$('opi-base').value='2020-01';$('opi-target').value=months[months.length-1];}catch(_e){$('opi-apply').disabled=true;opi.append(el('p',{class:'group-note',i18n:'opiUnavailable'}));}}
  $('opi-apply').addEventListener('click',()=>{const series=$('opi-series').value,base=state.indices.find(r=>r.series===series&&r.period===$('opi-base').value),target=state.indices.find(r=>r.series===series&&r.period===$('opi-target').value);if(!base||!target)return;if($('early-currency').value.toUpperCase()!=='GBP'){status('opiUnavailable',true);return;}$('early-base_index').value=base.index_value;$('early-target_index').value=target.index_value;state.indexSource={index_type:'OPI',series,base_period:base.period,target_period:target.period,source_ref:base.source_ref,base_year:base.base_year};markStale('early');status('opiApplied');});
  for(const key of ['base_index','target_index'])$('early-'+key).addEventListener('input',()=>{state.indexSource=null;});
  loadIndices();
})();
