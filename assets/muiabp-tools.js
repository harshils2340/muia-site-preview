/* Muia Business Partners - tax tools 2026.1. Original work. */
(function(){if(document.getElementById('mbp-tools-css'))return;var s=document.createElement('style');s.id='mbp-tools-css';s.textContent="\n#mbp-tools{font-family:var(--f-sans);color:var(--m-ink);text-align:left}\n#mbp-tools .grid{display:grid;grid-template-columns:minmax(280px,380px) 1fr;gap:40px;align-items:start}\n@media (max-width:900px){#mbp-tools .grid{grid-template-columns:1fr;gap:28px}}\n#mbp-tools .form{background:var(--m-grey-soft);border-top:2px solid var(--m-navy);padding:28px 24px;position:sticky;top:120px}\n@media (max-width:900px){#mbp-tools .form{position:static}}\n#mbp-tools .fld{display:block;margin:0 0 18px}\n#mbp-tools .fld span{display:block;font-family:var(--f-mono);font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--m-dim);margin-bottom:6px}\n#mbp-tools .fld small{display:block;color:var(--m-dim);font-size:12px;margin-top:6px}\n#mbp-tools input[type=number],#mbp-tools input[type=text],#mbp-tools input[type=date],#mbp-tools select{width:100%;padding:11px 12px;border:1px solid var(--m-rule-strong);border-radius:0;background:#fff;font:15px var(--f-sans);color:var(--m-ink);box-shadow:none}\n#mbp-tools input:focus,#mbp-tools select:focus{outline:none;border-color:var(--m-orange);box-shadow:inset 0 -2px 0 var(--m-orange)}\n#mbp-tools .pre{position:relative}\n#mbp-tools .pre::before{content:\"$\";position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--m-dim)}\n#mbp-tools .pre input{padding-left:26px}\n#mbp-tools .chk{display:flex;gap:10px;align-items:flex-start;margin:0 0 18px;font-size:14px;cursor:pointer;color:var(--m-ink-2)}\n#mbp-tools .chk input{margin-top:3px;width:17px;height:17px;accent-color:var(--m-orange)}\n#mbp-tools .fh{font-family:var(--f-mono);font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--m-orange);margin:22px 0 14px;padding-top:16px;border-top:1px solid var(--m-rule)}\n#mbp-tools .res{min-width:0;overflow-x:auto}\n#mbp-tools .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));border-top:2px solid var(--m-navy);border-left:1px solid var(--m-rule);margin-bottom:28px}\n#mbp-tools .kpi{border-right:1px solid var(--m-rule);border-bottom:1px solid var(--m-rule);padding:18px 18px 16px;background:#fff}\n#mbp-tools .kl{font-family:var(--f-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--m-dim)}\n#mbp-tools .kv{font-family:var(--f-serif);font-size:32px;font-weight:500;letter-spacing:-.02em;line-height:1.1;color:var(--m-navy);margin-top:6px}\n#mbp-tools .ks{font-size:13px;color:var(--m-ink-2);margin-top:4px}\n#mbp-tools .t{width:100%;border-collapse:collapse;background:#fff;margin:0 0 24px;font-size:14.5px}\n#mbp-tools .t th{font-family:var(--f-mono);font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--m-dim);text-align:right;padding:10px 12px;border-bottom:2px solid var(--m-navy)}\n#mbp-tools .t th:first-child{text-align:left}\n#mbp-tools .t td{padding:11px 12px;border-bottom:1px solid var(--m-rule);color:var(--m-ink)}\n#mbp-tools .t td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}\n#mbp-tools .t tr.hl td{background:rgba(251,133,1,.07);border-bottom:1px solid var(--m-orange)}\n#mbp-tools .mut{color:var(--m-dim)}\n#mbp-tools .sm{font-size:13px}\n#mbp-tools .note{font-size:14px;line-height:1.6;color:var(--m-ink-2);background:var(--m-grey-soft);border-left:3px solid var(--m-rule-strong);padding:14px 16px;margin:0 0 14px}\n#mbp-tools .note.warn{border-left-color:var(--m-orange);background:rgba(251,133,1,.08);color:var(--m-ink)}\n#mbp-tools .note.ok{border-left-color:var(--m-navy-soft)}\n#mbp-tools .why{margin:0 0 18px;padding-left:20px;font-size:15px;color:var(--m-ink-2)}\n#mbp-tools .why li{margin-bottom:8px}\n#mbp-tools h4{font-family:var(--f-serif);font-size:22px;margin:26px 0 12px;color:var(--m-ink)}\n#mbp-tools .chart{margin:0 0 20px;border:1px solid var(--m-rule);padding:12px;background:#fff}\n#mbp-tools .chart svg{width:100%;height:auto;display:block}\n#mbp-tools .chart .ax{stroke:var(--m-rule)}\n#mbp-tools .chart .ln{fill:none;stroke:var(--m-navy);stroke-width:2.5}\n#mbp-tools .chart .dot{fill:var(--m-orange);stroke:#fff;stroke-width:2}\n#mbp-tools .chart .lb{font:10px var(--f-mono);fill:var(--m-dim)}\n#mbp-tools .chart figcaption{font:10px var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--m-dim);padding-top:6px}\n#mbp-tools .acts{display:flex;gap:12px;flex-wrap:wrap;margin:8px 0 14px}\n#mbp-tools .disc{font-size:12.5px;color:var(--m-dim)}\n#mbp-tools .stub,#mbp-tools .slip{border:1px solid var(--m-rule);border-top:2px solid var(--m-navy);background:#fff;padding:18px;margin-bottom:24px}\n#mbp-tools .stub .t{margin:0}\n#mbp-tools .stubh{display:flex;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap}\n#mbp-tools .sliph{margin-bottom:14px;font-family:var(--f-mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--m-ink-2)}\n#mbp-tools .boxes{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:0;border-top:1px solid var(--m-rule);border-left:1px solid var(--m-rule)}\n#mbp-tools .box{border-right:1px solid var(--m-rule);border-bottom:1px solid var(--m-rule);padding:10px 12px}\n#mbp-tools .bn{font-family:var(--f-mono);font-size:11px;font-weight:700;color:var(--m-orange)}\n#mbp-tools .bl{font-size:12px;color:var(--m-dim);min-height:32px}\n#mbp-tools .bv{font-weight:600;font-variant-numeric:tabular-nums}\n@media print{\n  #wrapwrap header,#wrapwrap footer,#mbp-tools .form,#mbp-tools .acts,.mbp.cta-band,.mbp-tools-more{display:none!important}\n  .mbp.subhero{background:#fff!important;padding:0 0 16px!important}\n  .mbp.subhero h1,.mbp.subhero .subhero__sub{color:#023047!important}\n  #mbp-tools .grid{display:block}\n  #mbp-tools .kpi,#mbp-tools .t,#mbp-tools .note,#mbp-tools .chart,#mbp-tools .stub,#mbp-tools .slip{break-inside:avoid}\n}\n";document.head.appendChild(s);})();
/* MuiaBP Tax Engine — 2026 parameters + calculations.
   ONE file to update every year. Sources are listed in PARAM_SOURCES.
   Quebec is out of scope. Original work for Muia Business Partners. */
(function (root) {
"use strict";

const P = {
  year: 2026,
  fed: {
    brackets: [[58523, .14], [117045, .205], [181440, .26], [258482, .29], [Infinity, .33]],
    bpaMax: 16452, bpaMin: 14829, bpaPhaseStart: 181440, bpaPhaseEnd: 258482,
    creditRate: .14, cea: 1501,
    dtcElig: .150198, dtcNonElig: .090301,
  },
  grossUpElig: .38, grossUpNonElig: .15,
  cpp: { ympe: 74600, yampe: 85000, exemption: 3500, rate: .0595, baseRate: .0495, cpp2Rate: .04 },
  ei: { mie: 68900, rate: .0163, employerFactor: 1.4 },
  rrspLimit: 33810, rrspPct: .18,
  prov: {
    BC: { name: "British Columbia", brackets: [[50363,.056],[100728,.077],[115648,.105],[140430,.1229],[190405,.147],[265545,.168],[Infinity,.205]], bpa: 13216, spouse: 11317, dtcE: .12, dtcN: .0196, sbd: .02, gen: .12, sbl: 500000, sales: "gst", gst: .05 },
    AB: { name: "Alberta", brackets: [[61200,.08],[154259,.10],[185111,.12],[246813,.13],[370220,.14],[Infinity,.15]], bpa: 22769, spouse: 22769, dtcE: .0812, dtcN: .0218, sbd: .02, gen: .08, sbl: 500000, sales: "gst", gst: .05 },
    SK: { name: "Saskatchewan", brackets: [[54532,.105],[155805,.125],[Infinity,.145]], bpa: 20381, spouse: 20381, dtcE: .11, dtcN: .02519, sbd: .01, gen: .12, sbl: 600000, sales: "gst", gst: .05 },
    MB: { name: "Manitoba", brackets: [[47000,.108],[100000,.1275],[Infinity,.174]], bpa: 15780, spouse: 9134, dtcE: .08, dtcN: .007835, sbd: 0, gen: .12, sbl: 500000, sales: "gst", gst: .05 },
    ON: { name: "Ontario", brackets: [[53891,.0505],[107785,.0915],[150000,.1116],[220000,.1216],[Infinity,.1316]], bpa: 12989, spouse: 11029, dtcE: .10, dtcN: .029863,
          sbd: .032 * 181/365 + .022 * 184/365, sbdNote: "3.2% to June 30, 2026 and 2.2% from July 1, 2026, prorated for a calendar year",
          gen: .115, sbl: 500000, sales: "hst", gst: .13,
          surtax: [[5818, .20], [7446, .36]], taxReduction: { basic: 300, perDependant: 554 } },
    NB: { name: "New Brunswick", brackets: [[52333,.094],[104666,.14],[193861,.16],[Infinity,.195]], bpa: 13664, spouse: 10709, dtcE: .14, dtcN: .0275, sbd: .025, gen: .14, sbl: 500000, sales: "hst", gst: .15 },
    NS: { name: "Nova Scotia", brackets: [[30995,.0879],[61991,.1495],[97417,.1667],[157124,.175],[Infinity,.21]], bpa: 11932, spouse: 11932, dtcE: .0885, dtcN: .015, sbd: .015, gen: .14, sbl: 700000, sales: "hst", gst: .14 },
    PE: { name: "Prince Edward Island", brackets: [[33928,.095],[65820,.1347],[106890,.166],[142250,.1762],[200000,.19],[Infinity,.20]], bpa: 15000, spouse: 12740, dtcE: .105, dtcN: .013, sbd: .01, gen: .15, sbl: 600000, sales: "hst", gst: .15 },
    NL: { name: "Newfoundland and Labrador", brackets: [[44678,.087],[89354,.145],[159528,.158],[223340,.178],[285319,.198],[570638,.208],[1141275,.213],[Infinity,.218]], bpa: 13094, spouse: 9142, dtcE: .063, dtcN: .032, sbd: .025, gen: .15, sbl: 500000, sales: "hst", gst: .15 },
    YT: { name: "Yukon", brackets: [[58523,.064],[117045,.09],[181440,.109],[500000,.128],[Infinity,.15]], bpa: 16452, bpaFollowsFed: true, spouse: 16452, dtcE: .1202, dtcN: .0067, sbd: 0, gen: .12, sbl: 500000, sales: "gst", gst: .05, cea: 1500, territory: true },
    NT: { name: "Northwest Territories", brackets: [[53003,.059],[106009,.086],[172346,.122],[Infinity,.1405]], bpa: 18198, spouse: 18198, dtcE: .115, dtcN: .06, sbd: .02, gen: .115, sbl: 500000, sales: "gst", gst: .05, territory: true },
    NU: { name: "Nunavut", brackets: [[55801,.04],[111602,.07],[181439,.09],[Infinity,.115]], bpa: 19659, spouse: 19659, dtcE: .0551, dtcN: .0261, sbd: .03, gen: .12, sbl: 500000, sales: "gst", gst: .05, territory: true },
  },
  corpFed: { sbd: .09, gen: .15, sbl: 500000 },
  ccb: { under6: 8157, age6to17: 6883, t1: 38237, t2: 82847, r1: [0, .07, .135, .19, .23], r2: [0, .032, .057, .08, .095] },
  auto: { kmFirst: .73, kmAfter: .67, territoryAdd: .04, opBenefit: .34, cca101: 39000, ccaZev: 61000, lease: 1100, interest: 350 },
  overdue: [["2025-01-01", .08], ["2025-07-01", .07], ["2026-01-01", .07]],
  overdueValidFrom: "2025-01-01", overdueValidTo: "2026-12-31",
  quick: { gst: [.036, .018], ON: [.088, .044], NS: [.094, .047], hst15: [.10, .05], creditRate: .01, creditCap: 30000, maxSales: 400000 },
};

const PARAM_SOURCES = [
  "Federal brackets, basic personal amount, Canada employment amount: CRA T4127 (January 2026); KPMG 2026 tables",
  "Provincial brackets and credit amounts: KPMG federal and provincial/territorial tables for 2026",
  "Ontario surtax, Health Premium, tax reduction: CRA T4032-ON 2026; Ontario 2026 Budget",
  "CPP, CPP2, EI: ESDC and CRA 2026 (YMPE $74,600, YAMPE $85,000, EI maximum insurable earnings $68,900 at 1.63%)",
  "Dividend tax credits: TaxTips.ca 2026 tables (Ontario non-eligible credit falls to 1.9863% in 2027)",
  "Corporate rates: KPMG CCPC rates 2026–2027 (Ontario small business rate 2.2% from July 1, 2026)",
  "Canada Child Benefit July 2026 to June 2027: CRA ($8,157 / $6,883; thresholds $38,237 / $82,847)",
  "Automobile: Finance Canada, January 14, 2026 (73¢/67¢ per km, 34¢ operating benefit, Class 10.1 $39,000, lease $1,100)",
  "Prescribed interest: CRA quarterly announcements 2025–2026 (overdue rate 7% since July 2025)",
  "Quick Method rates: CRA RC4058",
];

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pos = x => Math.max(0, x);
function bracketTax(income, brackets) {
  let tax = 0, prev = 0;
  for (const [top, rate] of brackets) {
    if (income <= prev) break;
    tax += (Math.min(income, top) - prev) * rate;
    prev = top;
  }
  return tax;
}

/* CPP: base 4.95% is a credit; the 1% enhancement and all CPP2 are deductions */
function cppEmployee(earnings) {
  const c = P.cpp;
  const pensionable = pos(Math.min(earnings, c.ympe) - c.exemption);
  const cpp1 = pensionable * c.rate;
  const base = pensionable * c.baseRate;
  const cpp2 = pos(Math.min(earnings, c.yampe) - c.ympe) * c.cpp2Rate;
  return { total: cpp1 + cpp2, cpp1, cpp2, base, deductible: (cpp1 - base) + cpp2 };
}
function cppSelfEmployed(net) {
  const e = cppEmployee(net);
  return { total: e.total * 2, credit: e.base, deductible: e.total + e.deductible };
}
function eiEmployee(insurable) { return Math.min(pos(insurable), P.ei.mie) * P.ei.rate; }
function eiEmployer(insurable) { return eiEmployee(insurable) * P.ei.employerFactor; }

function ontarioHealthPremium(t) {
  if (t <= 20000) return 0;
  if (t <= 36000) return Math.min(300, .06 * (t - 20000));
  if (t <= 48000) return Math.min(450, 300 + .06 * (t - 36000));
  if (t <= 72000) return Math.min(600, 450 + .25 * (t - 48000));
  if (t <= 200000) return Math.min(750, 600 + .25 * (t - 72000));
  return Math.min(900, 750 + .25 * (t - 200000));
}

/* inc: employment, selfEmployment, other, eligDiv, nonEligDiv, capGains, rrsp,
        cppBaseCredit, cppDeductible, eiPaid, spouse, eligibleDependant, dependants */
function personalTax(provCode, inc) {
  const pv = P.prov[provCode];
  const emp = inc.employment || 0;
  const ed = inc.eligDiv || 0, nd = inc.nonEligDiv || 0;
  const edT = ed * (1 + P.grossUpElig), ndT = nd * (1 + P.grossUpNonElig);
  const totalIncome = emp + (inc.selfEmployment || 0) + (inc.other || 0) + edT + ndT + (inc.capGains || 0) * 0.5;
  const taxable = pos(totalIncome - (inc.rrsp || 0) - (inc.cppDeductible || 0));
  const f = P.fed;
  const bpaFed = f.bpaMax - (f.bpaMax - f.bpaMin) * clamp((taxable - f.bpaPhaseStart) / (f.bpaPhaseEnd - f.bpaPhaseStart), 0, 1);
  const twoPerson = inc.spouse || inc.eligibleDependant;
  const fedCredits = bpaFed + (twoPerson ? bpaFed : 0) + Math.min(f.cea, emp) + (inc.cppBaseCredit || 0) + (inc.eiPaid || 0);
  const fedTax = pos(bracketTax(taxable, f.brackets) - fedCredits * f.creditRate - (edT * f.dtcElig + ndT * f.dtcNonElig));

  const pRate = pv.brackets[0][1];
  const bpaProv = pv.bpaFollowsFed ? bpaFed : pv.bpa;
  const pCredits = bpaProv + (twoPerson ? (pv.bpaFollowsFed ? bpaFed : pv.spouse) : 0) + (pv.cea ? Math.min(pv.cea, emp) : 0) + (inc.cppBaseCredit || 0) + (inc.eiPaid || 0);
  const provBasic = pos(bracketTax(taxable, pv.brackets) - pCredits * pRate);
  let surtax = 0;
  if (pv.surtax) for (const [thr, r] of pv.surtax) surtax += pos(provBasic - thr) * r;
  let provTax = pos(provBasic + surtax - (edT * pv.dtcE + ndT * pv.dtcN));
  let reduction = 0, ohp = 0;
  if (pv.taxReduction) {
    reduction = Math.min(provTax, pos(2 * (pv.taxReduction.basic + pv.taxReduction.perDependant * (inc.dependants || 0)) - provTax));
    provTax -= reduction;
    ohp = ontarioHealthPremium(taxable);
  }
  return { totalIncome, taxable, fedTax, provTax: provTax + ohp, ohp, surtax, reduction, total: fedTax + provTax + ohp };
}
function marginalRate(provCode, inc, field, step) {
  step = step || 100;
  const a = personalTax(provCode, inc).total;
  const b = personalTax(provCode, Object.assign({}, inc, { [field]: (inc[field] || 0) + step })).total;
  return (b - a) / step;
}

function ccb(afni, under6, age6to17) {
  const c = P.ccb; const n = (under6 || 0) + (age6to17 || 0);
  if (!n) return 0;
  const max = under6 * c.under6 + age6to17 * c.age6to17, k = Math.min(n, 4);
  let red = 0;
  if (afni > c.t1) red += (Math.min(afni, c.t2) - c.t1) * c.r1[k];
  if (afni > c.t2) red += (afni - c.t2) * c.r2[k];
  return pos(max - red);
}

function corpRates(provCode) {
  const pv = P.prov[provCode];
  return { small: P.corpFed.sbd + pv.sbd, general: P.corpFed.gen + pv.gen, provSbl: pv.sbl, note: pv.sbdNote || "" };
}
/* Income above the federal $500,000 limit is general-rate income and supports eligible dividends */
function corpTax(provCode, taxable) {
  const pv = P.prov[provCode], t = pos(taxable);
  const fedSmall = Math.min(t, P.corpFed.sbl), provSmall = Math.min(t, pv.sbl);
  const fed = fedSmall * P.corpFed.sbd + (t - fedSmall) * P.corpFed.gen;
  const prov = provSmall * pv.sbd + (t - provSmall) * pv.gen;
  const generalIncome = t - fedSmall;
  const generalTax = generalIncome * P.corpFed.gen + (provSmall - fedSmall) * pv.sbd + (t - provSmall) * pv.gen;
  return { total: fed + prov, fed, prov, generalIncome, generalTax };
}

/* ---- salary vs dividends ---- */
function household(opts) {
  const k = (opts.under6 || 0) + (opts.age6to17 || 0);
  return { spouse: !!opts.spouse, eligibleDependant: !opts.spouse && k > 0, dependants: k };
}
function baselineTax(opts) {
  if (!opts.other) return 0;
  return personalTax(opts.prov, Object.assign({ other: opts.other }, household(opts))).total;
}
function payMix(opts, salary) {
  const pr = opts.prov, cpp = cppEmployee(salary), erCpp = cpp.total;
  const corpTaxable = opts.profit - salary - erCpp;
  let corpT = 0, divElig = 0, divNon = 0, lossRefund = 0;
  if (corpTaxable >= 0) {
    const c = corpTax(pr, corpTaxable);
    corpT = c.total;
    divElig = pos(c.generalIncome - c.generalTax);
    divNon = pos(corpTaxable - c.total - divElig);
  } else {
    lossRefund = -corpTaxable * corpRates(pr).small;
  }
  const inc = Object.assign({ employment: salary, other: opts.other || 0, eligDiv: divElig, nonEligDiv: divNon, cppBaseCredit: cpp.base, cppDeductible: cpp.deductible }, household(opts));
  const pt = personalTax(pr, inc);
  const tax = pt.total - baselineTax(opts);
  const benefit = ccb(pt.totalIncome - cpp.deductible, opts.under6 || 0, opts.age6to17 || 0);
  const benefitBase = ccb(opts.other || 0, opts.under6 || 0, opts.age6to17 || 0);
  return {
    salary, erCpp, eeCpp: cpp.total, corpTax: corpT, corpTaxable, lossRefund, divElig, divNon,
    personalTax: tax, ccb: benefit, ccbLost: benefitBase - benefit,
    keeps: salary - cpp.total + divElig + divNon - tax + benefit + lossRefund,
    totalTax: corpT + tax - lossRefund, totalCpp: cpp.total + erCpp,
    rrspRoom: Math.min(P.rrspLimit, salary * P.rrspPct),
  };
}
function allSalary(profit) {
  let lo = 0, hi = Math.max(0, profit);
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m + cppEmployee(m).total > profit) hi = m; else lo = m; }
  return lo;
}
function salaryGrid(profit) {
  const max = allSalary(profit), pts = new Set([0, max, P.cpp.ympe, P.cpp.yampe]);
  for (let s = 0; s <= max; s += 500) pts.add(s);
  return [...pts].filter(s => s <= max).sort((a, b) => a - b);
}
function optimizeMix(opts) {
  let best = null; const curve = [];
  for (const s of salaryGrid(opts.profit)) {
    const r = payMix(opts, s); curve.push(r);
    if (!best || r.keeps > best.keeps + 0.005) best = r;
  }
  return { best, curve };
}
/* "I need a set amount": cash to the household is fixed; maximize what stays in the company */
function retainedForTarget(opts, salary, target) {
  const pr = opts.prov, cpp = cppEmployee(salary);
  const corpTaxable = opts.profit - salary - cpp.total;
  if (corpTaxable < 0) return null;
  const c = corpTax(pr, corpTaxable), afterTax = corpTaxable - c.total, base = baselineTax(opts);
  const mk = d => {
    const pt = personalTax(pr, Object.assign({ employment: salary, other: opts.other || 0, nonEligDiv: d, cppBaseCredit: cpp.base, cppDeductible: cpp.deductible }, household(opts)));
    const ben = ccb(pt.totalIncome - cpp.deductible, opts.under6 || 0, opts.age6to17 || 0);
    return { cash: salary - cpp.total + d - (pt.total - base) + ben, tax: pt.total - base, ben };
  };
  let d = 0;
  if (mk(0).cash < target) {
    if (mk(afterTax).cash < target) return null;
    let lo = 0, hi = afterTax;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (mk(m).cash < target) lo = m; else hi = m; }
    d = hi;
  }
  const r = mk(d);
  return { salary, dividends: d, retained: afterTax - d, corpTax: c.total, personalTax: r.tax, cash: r.cash, ccb: r.ben, totalCpp: cpp.total * 2, totalTax: c.total + r.tax };
}
function optimizeTarget(opts, target) {
  let best = null;
  for (const s of salaryGrid(opts.profit)) {
    const r = retainedForTarget(opts, s, target);
    if (r && (!best || r.retained > best.retained + 0.005)) best = r;
  }
  return best;
}

/* ---- payroll (annualized; approximates CRA T4127 option 1) ---- */
function payPeriod(provCode, gross, periods, opts) {
  opts = opts || {};
  const annual = gross * periods, cppA = cppEmployee(annual), eiA = eiEmployee(annual);
  const rrspA = (opts.rrspPerPeriod || 0) * periods;
  const pt = personalTax(provCode, { employment: annual, cppBaseCredit: cppA.base, cppDeductible: cppA.deductible, eiPaid: eiA, rrsp: rrspA });
  const cpp = cppA.total / periods, ei = eiA / periods, fed = pt.fedTax / periods, prov = pt.provTax / periods;
  return { gross, cpp, ei, fed, prov, tax: fed + prov, rrsp: opts.rrspPerPeriod || 0,
    net: gross - cpp - ei - fed - prov - (opts.rrspPerPeriod || 0), erCpp: cpp, erEi: ei * P.ei.employerFactor, annual };
}

function employeeCost(provCode, wage, o) {
  o = o || {};
  const vac = wage * (o.vacationPct || 0) / 100, gross = wage + vac;
  const erCpp = cppEmployee(gross).total, erEi = eiEmployer(gross);
  const wsib = gross * (o.wsibRate || 0) / 100;
  const eht = provCode === "ON" && o.ehtApplies ? gross * 0.0195 : 0;
  const benefits = o.benefits || 0, other = o.other || 0;
  const total = gross + erCpp + erEi + wsib + eht + benefits + other;
  return { wage, vac, gross, erCpp, erEi, wsib, eht, benefits, other, total, loadPct: wage ? total / wage - 1 : 0 };
}

function t4(provCode, salary, o) {
  o = o || {};
  const box14 = salary + (o.taxableBenefits || 0), cpp = cppEmployee(box14);
  const ei = o.eiExempt ? 0 : eiEmployee(salary);
  const pt = personalTax(provCode, { employment: box14, cppBaseCredit: cpp.base, cppDeductible: cpp.deductible, eiPaid: ei, rrsp: o.rpp || 0 });
  return { box14, box16: cpp.cpp1, box16A: cpp.cpp2, box18: ei, box20: o.rpp || 0, box22: pt.total,
    box24: o.eiExempt ? 0 : Math.min(salary, P.ei.mie), box26: Math.min(box14, P.cpp.ympe), box44: o.unionDues || 0,
    box28: o.eiExempt ? "EI exempt" : "", employerCpp: cpp.total, employerEi: ei * P.ei.employerFactor, fedTax: pt.fedTax, provTax: pt.provTax };
}
function t5(provCode, elig, nonElig) {
  const pv = P.prov[provCode];
  const box25 = elig * (1 + P.grossUpElig), box11 = nonElig * (1 + P.grossUpNonElig);
  return { box24: elig, box25, box26: box25 * P.fed.dtcElig, box10: nonElig, box11, box12: box11 * P.fed.dtcNonElig, provDtc: box25 * pv.dtcE + box11 * pv.dtcN };
}

function soleProp(provCode, profit, o) {
  o = o || {};
  const se = cppSelfEmployed(profit);
  const hh = { spouse: !!o.spouse };
  const pt = personalTax(provCode, Object.assign({ selfEmployment: profit, other: o.other || 0, cppBaseCredit: se.credit, cppDeductible: se.deductible }, hh));
  const base = o.other ? personalTax(provCode, Object.assign({ other: o.other }, hh)).total : 0;
  const tax = pt.total - base;
  return { tax, cpp: se.total, cash: profit - tax - se.total };
}

function instalments(o) {
  const res = { required: true, options: [] };
  if (o.priorTax <= 3000 || o.currentTax <= 3000) { res.required = false; return res; }
  const n = o.qualifiesSmallCCPC ? 4 : 12;
  res.frequency = n === 4 ? "quarterly" : "monthly";
  res.options.push({ name: "Based on this year's estimate", amounts: Array(n).fill(o.currentTax / n) });
  res.options.push({ name: "Based on last year's tax", amounts: Array(n).fill(o.priorTax / n) });
  if (n === 4) {
    const first = o.secondPriorTax / 4;
    res.options.push({ name: "Two years back, then last year", amounts: [first, ...Array(3).fill(pos(o.priorTax - first) / 3)] });
  } else {
    const first = o.secondPriorTax / 12;
    res.options.push({ name: "Two years back, then last year", amounts: [first, first, ...Array(10).fill(pos(o.priorTax - 2 * first) / 10)] });
  }
  res.options.forEach(op => op.total = op.amounts.reduce((a, b) => a + b, 0));
  return res;
}

function rateOn(iso) { let r = P.overdue[0][1]; for (const [d, rate] of P.overdue) if (iso >= d) r = rate; return r; }
function overdueInterest(balance, fromIso, toIso) {
  let amt = balance;
  const to = new Date(toIso + "T00:00:00Z");
  for (let d = new Date(fromIso + "T00:00:00Z"); d < to; d.setUTCDate(d.getUTCDate() + 1)) amt *= 1 + rateOn(d.toISOString().slice(0, 10)) / 365;
  return amt - balance;
}
/* fullMonths = complete months late; filedLate = true if filed after the due date at all (base % applies) */
function lateFilingPenalty(balance, fullMonths, repeat, filedLate) {
  if (balance <= 0 || !(filedLate || fullMonths > 0)) return 0;
  const monthsLate = Math.max(0, fullMonths);
  return repeat ? balance * (0.10 + 0.02 * Math.min(20, monthsLate)) : balance * (0.05 + 0.01 * Math.min(12, monthsLate));
}

function mileageAllowance(km, territory) {
  const a = P.auto, add = territory ? a.territoryAdd : 0;
  return Math.min(km, 5000) * (a.kmFirst + add) + pos(km - 5000) * (a.kmAfter + add);
}
function carBenefit(o) {
  const months = o.months || 12;
  let standby = o.owned ? 0.02 * o.cost * months : (2 / 3) * (o.leaseMonthly || 0) * months;
  const businessPct = o.totalKm > 0 ? 1 - o.personalKm / o.totalKm : 0;
  const limit = 1667 * months;
  let reduction = 1;
  if (businessPct > 0.5 && o.personalKm < limit) reduction = o.personalKm / limit;
  standby *= reduction;
  let operating = 0, method = "Not applicable (employee pays operating costs)";
  if (o.employerPaysOperating) {
    if (businessPct > 0.5 && o.electHalf) { operating = standby / 2; method = "Half of the standby charge (election)"; }
    else { operating = o.personalKm * P.auto.opBenefit; method = "34¢ per personal kilometre"; }
  }
  return { standby, operating, method, reduction, businessPct, total: pos(standby + operating - (o.reimbursed || 0)) };
}

function quickRates(provCode) {
  const pv = P.prov[provCode];
  if (pv.sales === "gst") return P.quick.gst;
  if (provCode === "ON") return P.quick.ON;
  if (provCode === "NS") return P.quick.NS;
  return P.quick.hst15;
}
function quickMethod(provCode, salesInclTax, goodsResale, opITCs, capitalITCs) {
  const pv = P.prov[provCode], [svc, goods] = quickRates(provCode), rate = goodsResale ? goods : svc;
  const credit = Math.min(salesInclTax, P.quick.creditCap) * P.quick.creditRate;
  const quick = pos(salesInclTax * rate - credit) - (capitalITCs || 0);
  const collected = salesInclTax - salesInclTax / (1 + pv.gst);
  const regular = collected - (opITCs || 0) - (capitalITCs || 0);
  return { rate, collected, quick, regular, credit, savings: regular - quick, eligible: salesInclTax / (1 + pv.gst) <= P.quick.maxSales };
}

const API = { P, PARAM_SOURCES, bracketTax, cppEmployee, cppSelfEmployed, eiEmployee, eiEmployer, personalTax, marginalRate,
  ontarioHealthPremium, ccb, corpRates, corpTax, payMix, allSalary, optimizeMix, retainedForTarget, optimizeTarget,
  payPeriod, employeeCost, t4, t5, soleProp, instalments, overdueInterest, lateFilingPenalty, rateOn, mileageAllowance,
  carBenefit, quickRates, quickMethod };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.TaxEngine = API;
})(typeof window !== "undefined" ? window : globalThis);

/* MuiaBP Tax Tools — UI. Original work for Muia Business Partners. */
(function () {
"use strict";
const E = window.TaxEngine, P = E.P;
const BOOK = "https://www.muiabp.com/appointment/3";
const $ = s => document.querySelector(s);
const money = (x, d) => (x < 0 ? "−" : "") + "$" + Math.abs(x).toLocaleString("en-CA", { minimumFractionDigits: d ?? 0, maximumFractionDigits: d ?? 0 });
const cents = x => money(x, 2);
const pct = (x, d) => (x * 100).toFixed(d ?? 1) + "%";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PROVS = Object.entries(P.prov).map(([k, v]) => [k, v.name]);
const provField = { id: "prov", label: "Province or territory", type: "select", options: PROVS, def: "ON" };

function table(head, rows) {
  return `<table class="t"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    rows.map(r => `<tr class="${r.cls || ""}">${r.cells.map((c, i) => `<td${i ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
const row = (cells, cls) => ({ cells, cls });
function kpis(items) { return `<div class="kpis">${items.map(([l, v, s]) => `<div class="kpi"><div class="kl">${l}</div><div class="kv">${v}</div>${s ? `<div class="ks">${s}</div>` : ""}</div>`).join("")}</div>`; }
const note = (t, cls) => `<p class="note ${cls || ""}">${t}</p>`;
function sparkline(points, markX, label) {
  if (points.length < 2) return "";
  const W = 560, H = 160, pad = 28;
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const sx = x => pad + (x - x0) / ((x1 - x0) || 1) * (W - 2 * pad), sy = y => H - pad - (y - y0) / ((y1 - y0) || 1) * (H - 2 * pad);
  const d = points.map((p, i) => (i ? "L" : "M") + sx(p[0]).toFixed(1) + " " + sy(p[1]).toFixed(1)).join(" ");
  const mk = markX != null ? points.reduce((a, b) => Math.abs(b[0] - markX) < Math.abs(a[0] - markX) ? b : a) : null;
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
    <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" class="ax"/>
    <path d="${d}" class="ln"/>
    ${mk ? `<circle cx="${sx(mk[0])}" cy="${sy(mk[1])}" r="5" class="dot"/>` : ""}
    <text x="${pad}" y="${H - 8}" class="lb">${money(x0)}</text><text x="${W - pad}" y="${H - 8}" class="lb" text-anchor="end">${money(x1)}</text>
    <text x="${pad}" y="14" class="lb">${money(y1)}</text><text x="${W - pad}" y="${sy(y0) - 6}" class="lb" text-anchor="end">low: ${money(y0)}</text>
  </svg><figcaption>${esc(label)}</figcaption></figure>`;
}

/* ------------------------------------------------------------------ */
const TOOLS = [
/* 1 */ {
  id: "salary-vs-dividends", group: "Owner pay", title: "Salary or dividends?",
  blurb: "Find the pay mix that leaves your household the most money, or the company the most cash.",
  fields: [
    { id: "mode", label: "What are you trying to do?", type: "select", def: "payout", options: [["payout", "Take out everything the company earns"], ["target", "Take out a fixed amount, keep the rest in the company"]] },
    { id: "profit", label: "Company profit before paying yourself", type: "money", def: 150000 },
    { id: "target", label: "After-tax cash you need this year", type: "money", def: 90000, show: v => v.mode === "target" },
    provField,
    { id: "other", label: "Your other income (outside the company)", type: "money", def: 0 },
    { id: "spouse", label: "Spouse or partner with little or no income", type: "check", def: false },
    { id: "under6", label: "Children under 6", type: "number", def: 0, min: 0, max: 8 },
    { id: "age6to17", label: "Children 6 to 17", type: "number", def: 0, min: 0, max: 8 },
    { id: "mine", label: "Your own salary idea (optional)", type: "money", def: "", optional: true },
  ],
  run(v) {
    const o = { prov: v.prov, profit: v.profit, other: v.other, spouse: v.spouse, under6: v.under6, age6to17: v.age6to17 };
    const cr = E.corpRates(v.prov);
    if (v.mode === "target") return salaryTarget(o, v, cr);
    const opt = E.optimizeMix(o), best = opt.best;
    const allS = E.payMix(o, E.allSalary(v.profit)), allD = E.payMix(o, 0);
    const opts = [["All salary", allS], ["All dividends", allD], ["Best mix", best]];
    if (v.mine !== "" && v.mine != null) opts.push(["Your idea", E.payMix(o, Math.min(+v.mine, E.allSalary(v.profit)))]);
    const simple = [opts[0], opts[1]].concat(opts[3] ? [opts[3]] : []).filter(([, r]) => best.keeps - r.keeps <= 300);
    const pick = simple.length ? simple.sort((a, b) => b[1].keeps - a[1].keeps)[0] : ["Best mix", best];
    const lines = [
      ["Salary", r => money(r.salary)], ["Eligible dividends", r => money(r.divElig)], ["Non-eligible dividends", r => money(r.divNon)],
      ["CPP (you + company)", r => money(r.totalCpp)], ["Corporate tax", r => money(r.corpTax)], ["Personal tax", r => money(r.personalTax)],
      ["Canada Child Benefit", r => money(r.ccb)], ["Household keeps", r => `<b>${money(r.keeps)}</b>`], ["New RRSP room", r => money(r.rrspRoom)],
    ];
    const why = [];
    if (best.salary < 5000) why.push(`At a combined small business rate of ${pct(cr.small)} in ${P.prov[v.prov].name}, paying corporate tax first and then dividends costs less than salary plus CPP on both sides.`);
    else why.push(`Salary up to about ${money(best.salary)} is cheaper than dividends here: it uses your low personal brackets and credits, and it is deductible to the company.`);
    if (allS.totalCpp > 0) why.push(`All salary means ${money(allS.totalCpp)} of CPP. That buys a future pension and creates ${money(allS.rrspRoom)} of RRSP room, which the table does not count as cash.`);
    if (v.under6 + v.age6to17 > 0) why.push(`The Canada Child Benefit is included. It falls as family net income rises, and grossed-up dividends count toward that income.`);
    return kpis([["Recommended", pick[0], `${money(pick[1].keeps)} to the household`], ["Best possible", money(best.keeps), `salary ${money(best.salary)}`], ["Difference vs all salary", money(best.keeps - allS.keeps)]])
      + table(["", ...opts.map(o => o[0])], lines.map(([l, f]) => row([l, ...opts.map(o => f(o[1]))], l === "Household keeps" ? "hl" : "")))
      + sparkline(opt.curve.map(r => [r.salary, r.keeps]), best.salary, "Household keeps (vertical) by salary paid (horizontal); the dot marks the best mix")
      + `<ul class="why">${why.map(w => `<li>${w}</li>`).join("")}</ul>`
      + note(`When a simpler option comes within $300 of the best mix, we recommend the simpler one. ${cr.note ? "Ontario corporate rate: " + cr.note + "." : ""} Owner-managers with more than 40% of the shares pay no EI.`);
  },
},
/* 2 */ {
  id: "should-i-incorporate", group: "Owner pay", title: "Should I incorporate?",
  blurb: "Compare staying a sole proprietor with running the business through a corporation.",
  fields: [
    { id: "profit", label: "Business profit per year", type: "money", def: 180000 },
    { id: "need", label: "Cash you need to live on (after tax)", type: "money", def: 90000 },
    provField,
    { id: "other", label: "Other personal income", type: "money", def: 0 },
    { id: "spouse", label: "Spouse or partner with little or no income", type: "check", def: false },
    { id: "annual", label: "Extra yearly cost of a corporation (accounting, filings)", type: "money", def: 3000 },
    { id: "setup", label: "One-time cost to incorporate", type: "money", def: 1500 },
  ],
  run(v) {
    const sp = E.soleProp(v.prov, v.profit, { other: v.other, spouse: v.spouse });
    const o = { prov: v.prov, profit: v.profit - v.annual, other: v.other, spouse: v.spouse };
    const tgt = E.optimizeTarget(o, v.need);
    const full = E.optimizeMix(o).best;
    const soleLeft = sp.cash - v.need;
    if (!tgt) return note("The corporation cannot pay out that much cash from this profit. Lower the cash you need or raise the profit.", "warn");
    const deferral = tgt.retained - soleLeft;
    const fullDiff = full.keeps - sp.cash;
    const be = deferral > 0 ? v.setup / deferral : Infinity;
    return kpis([["Extra cash kept working each year", money(deferral), "money left in the company vs left in your pocket"], ["If you took out everything", money(fullDiff), fullDiff >= 0 ? "a permanent saving" : "a permanent cost"], ["Setup cost paid back in", isFinite(be) ? (be < 1 ? "under a year" : be.toFixed(1) + " years") : "never"]])
      + table(["", "Sole proprietor", "Corporation"], [
        row(["Profit", money(v.profit), money(v.profit)]),
        row(["Extra corporate costs", "—", money(v.annual)]),
        row(["CPP (both halves)", money(sp.cpp), money(tgt.totalCpp)]),
        row(["Income tax this year", money(sp.tax), money(tgt.corpTax + tgt.personalTax) + ` <span class="mut">(${money(tgt.corpTax)} corp. + ${money(tgt.personalTax)} pers.)</span>`]),
        row(["Cash to you", money(v.need), money(tgt.cash)]),
        row(["Left over", money(soleLeft) + ' <span class="mut">personal, already taxed</span>', money(tgt.retained) + ' <span class="mut">in the company, personal tax still to pay</span>'], "hl"),
      ])
      + note(`Most of the benefit is a <b>deferral</b>: money left in the company has paid only corporate tax, and personal tax comes due when you take it out. The "take out everything" figure shows the permanent difference. The corporation pays you ${money(tgt.salary)} salary plus ${money(tgt.dividends)} in dividends, the mix that keeps the most in the company.`)
      + note("Not modelled: the lifetime capital gains exemption on a sale of shares, liability protection, and the passive-income limit on the small business rate.");
  },
},
/* 3 */ {
  id: "employee-cost", group: "Payroll", title: "True cost of an employee",
  blurb: "Wages are only the start. See what a hire costs the business once the employer's share is added.",
  fields: [
    { id: "wage", label: "Annual wage", type: "money", def: 60000 }, provField,
    { id: "vac", label: "Vacation pay (% of wage)", type: "number", def: 4, step: 0.5 },
    { id: "wsib", label: "Workers' compensation rate (per $100 of payroll)", type: "number", def: 1.3, step: 0.01, help: "Look up your industry rate with WSIB or your provincial board." },
    { id: "eht", label: "Ontario EHT applies (payroll over the $1M exemption)", type: "check", def: false, show: v => v.prov === "ON" },
    { id: "benefits", label: "Health and dental benefits per year", type: "money", def: 2400 },
    { id: "other", label: "Other costs (equipment, software, training)", type: "money", def: 1500 },
  ],
  run(v) {
    const c = E.employeeCost(v.prov, v.wage, { vacationPct: v.vac, wsibRate: v.wsib, ehtApplies: v.eht, benefits: v.benefits, other: v.other });
    return kpis([["Total yearly cost", money(c.total)], ["On top of the wage", pct(c.loadPct)], ["Per hour (2,080 h)", cents(c.total / 2080)]])
      + table(["Item", "Per year", "Per month"], [
        ["Wage", c.wage], ["Vacation pay", c.vac], ["Employer CPP and CPP2", c.erCpp], ["Employer EI (1.4×)", c.erEi],
        ["Workers' compensation", c.wsib], ["Ontario EHT (1.95%)", c.eht], ["Benefits", c.benefits], ["Other", c.other],
      ].filter(([, a]) => a > 0).map(([l, a]) => row([l, money(a), money(a / 12)])).concat([row(["Total", `<b>${money(c.total)}</b>`, money(c.total / 12)], "hl")]))
      + note("Employer CPP matches the employee's contribution. Employer EI is 1.4 times the employee premium, up to $68,900 of insurable earnings in 2026.");
  },
},
/* 4 */ {
  id: "payroll", group: "Payroll", title: "Paycheque calculator",
  blurb: "Turn a gross paycheque into net pay, with CPP, EI and income tax, and print a pay statement.",
  fields: [
    { id: "gross", label: "Gross pay this period", type: "money", def: 3000 },
    { id: "freq", label: "Pay frequency", type: "select", def: "26", options: [["52", "Weekly"], ["26", "Every two weeks"], ["24", "Twice a month"], ["12", "Monthly"]] },
    provField,
    { id: "rrsp", label: "RRSP deduction at source this period", type: "money", def: 0 },
    { id: "emp", label: "Employee name (for the statement)", type: "text", def: "" },
    { id: "co", label: "Employer name (for the statement)", type: "text", def: "" },
  ],
  run(v) {
    const p = E.payPeriod(v.prov, v.gross, +v.freq, { rrspPerPeriod: v.rrsp });
    return `<div class="stub"><div class="stubh"><div><b>${esc(v.co || "Employer")}</b><br><span class="mut">Pay statement · ${esc(v.emp || "Employee")}</span></div><div class="mut">${({ 52: "Weekly", 26: "Bi-weekly", 24: "Semi-monthly", 12: "Monthly" })[v.freq]} · ${P.year} rates</div></div>`
      + table(["", "This period", "Year (if steady)"], [
        row(["Gross pay", cents(p.gross), money(p.annual)]),
        row(["CPP and CPP2", "−" + cents(p.cpp), "−" + money(p.cpp * v.freq)]),
        row(["EI", "−" + cents(p.ei), "−" + money(p.ei * v.freq)]),
        row(["Federal income tax", "−" + cents(p.fed), "−" + money(p.fed * v.freq)]),
        row([`${P.prov[v.prov].name} income tax`, "−" + cents(p.prov), "−" + money(p.prov * v.freq)]),
        ...(p.rrsp ? [row(["RRSP", "−" + cents(p.rrsp), "−" + money(p.rrsp * v.freq)])] : []),
        row(["Net pay", `<b>${cents(p.net)}</b>`, money(p.net * v.freq)], "hl"),
      ]) + `<p class="mut sm">Employer cost on top: CPP ${cents(p.erCpp)}, EI ${cents(p.erEi)}</p></div>`
      + note("Tax is estimated by annualizing this paycheque with basic TD1 claims only. Real payroll caps CPP and EI using year-to-date totals, so late-year paycheques of high earners will differ. Check against CRA's PDOC before relying on it.");
  },
},
/* 5 */ {
  id: "t4", group: "Payroll", title: "T4 slip builder",
  blurb: "Work out every main T4 box for a year's salary and print a summary for your records.",
  fields: [
    { id: "salary", label: "Salary and wages for 2026", type: "money", def: 74600 }, provField,
    { id: "benefits", label: "Taxable benefits (car, insurance, etc.)", type: "money", def: 0 },
    { id: "rpp", label: "Registered pension plan contributions", type: "money", def: 0 },
    { id: "dues", label: "Union dues", type: "money", def: 0 },
    { id: "eiex", label: "Owner with more than 40% of shares (EI exempt)", type: "check", def: false },
    { id: "emp", label: "Employee name", type: "text", def: "" }, { id: "co", label: "Employer name", type: "text", def: "" },
  ],
  run(v) {
    const t = E.t4(v.prov, v.salary, { taxableBenefits: v.benefits, rpp: v.rpp, unionDues: v.dues, eiExempt: v.eiex });
    const box = (n, l, val) => `<div class="box"><div class="bn">${n}</div><div class="bl">${l}</div><div class="bv">${val}</div></div>`;
    return `<div class="slip"><div class="sliph"><b>T4 ${P.year}</b> · ${esc(v.co || "Employer")} → ${esc(v.emp || "Employee")} · Province of employment: ${v.prov}</div><div class="boxes">`
      + box("14", "Employment income", cents(t.box14)) + box("16", "Employee CPP", cents(t.box16)) + box("16A", "Employee CPP2", cents(t.box16A))
      + box("18", "Employee EI", cents(t.box18)) + box("20", "RPP contributions", cents(t.box20)) + box("22", "Income tax deducted", cents(t.box22))
      + box("24", "EI insurable earnings", cents(t.box24)) + box("26", "CPP pensionable earnings", cents(t.box26)) + box("28", "Exempt", t.box28 || "—")
      + box("44", "Union dues", cents(t.box44)) + `</div></div>`
      + kpis([["Employer CPP to remit", cents(t.employerCpp)], ["Employer EI to remit", cents(t.employerEi)], ["Total remittance for the year", cents(t.box16 + t.box16A + t.box18 + t.box22 + t.employerCpp + t.employerEi)]])
      + note("Box 22 assumes the right tax was withheld across the year with basic claims. File the real slip through CRA's T4 web forms or your payroll software. This page is a working paper, not a slip.");
  },
},
/* 6 */ {
  id: "t5", group: "Payroll", title: "T5 dividend slip builder",
  blurb: "Gross-up and dividend tax credit for the dividends your corporation pays its shareholders.",
  fields: [
    { id: "elig", label: "Eligible dividends paid", type: "money", def: 0 },
    { id: "non", label: "Other than eligible (non-eligible) dividends paid", type: "money", def: 40000 },
    provField, { id: "rec", label: "Recipient", type: "text", def: "" }, { id: "co", label: "Payer corporation", type: "text", def: "" },
  ],
  run(v) {
    const t = E.t5(v.prov, v.elig, v.non);
    const box = (n, l, val) => `<div class="box"><div class="bn">${n}</div><div class="bl">${l}</div><div class="bv">${val}</div></div>`;
    return `<div class="slip"><div class="sliph"><b>T5 ${P.year}</b> · ${esc(v.co || "Payer")} → ${esc(v.rec || "Recipient")}</div><div class="boxes">`
      + box("10", "Actual non-eligible dividends", cents(t.box10)) + box("11", "Taxable non-eligible (×1.15)", cents(t.box11)) + box("12", "Federal DTC, non-eligible", cents(t.box12))
      + box("24", "Actual eligible dividends", cents(t.box24)) + box("25", "Taxable eligible (×1.38)", cents(t.box25)) + box("26", "Federal DTC, eligible", cents(t.box26)) + `</div></div>`
      + kpis([[`${P.prov[v.prov].name} dividend tax credit (on the return, not the slip)`, cents(t.provDtc)]])
      + note(`File T5 slips and the T5 summary by the last day of February ${P.year + 1}. Eligible dividends need a balance in the company's GRIP, and they must be designated when paid.`);
  },
},
/* 7 */ {
  id: "personal-tax", group: "Personal", title: "Personal tax: compare two scenarios",
  blurb: "Estimate 2026 income tax for a mix of income types, and see what a change does to the bill.",
  fields: [provField,
    { id: "h", label: "Scenario A", type: "heading" },
    { id: "a_emp", label: "Employment income", type: "money", def: 90000 }, { id: "a_se", label: "Self-employment profit", type: "money", def: 0 },
    { id: "a_oth", label: "Interest, rent, pension, other", type: "money", def: 0 }, { id: "a_ed", label: "Eligible dividends (actual)", type: "money", def: 0 },
    { id: "a_nd", label: "Non-eligible dividends (actual)", type: "money", def: 0 }, { id: "a_cg", label: "Capital gains", type: "money", def: 0 }, { id: "a_rrsp", label: "RRSP deduction", type: "money", def: 0 },
    { id: "h2", label: "Scenario B", type: "heading" },
    { id: "b_emp", label: "Employment income", type: "money", def: 90000 }, { id: "b_se", label: "Self-employment profit", type: "money", def: 0 },
    { id: "b_oth", label: "Interest, rent, pension, other", type: "money", def: 0 }, { id: "b_ed", label: "Eligible dividends (actual)", type: "money", def: 0 },
    { id: "b_nd", label: "Non-eligible dividends (actual)", type: "money", def: 0 }, { id: "b_cg", label: "Capital gains", type: "money", def: 0 }, { id: "b_rrsp", label: "RRSP deduction", type: "money", def: 10000 },
  ],
  run(v) {
    const calc = p => {
      const emp = v[p + "_emp"], se = v[p + "_se"], cpp = E.cppEmployee(emp), sec = E.cppSelfEmployed(se);
      const inc = { employment: emp, selfEmployment: se, other: v[p + "_oth"], eligDiv: v[p + "_ed"], nonEligDiv: v[p + "_nd"], capGains: v[p + "_cg"], rrsp: v[p + "_rrsp"],
        cppBaseCredit: cpp.base + (se ? sec.credit : 0), cppDeductible: cpp.deductible + (se ? sec.deductible : 0), eiPaid: E.eiEmployee(emp) };
      const t = E.personalTax(v.prov, inc), cash = emp + se + v[p + "_oth"] + v[p + "_ed"] + v[p + "_nd"] + v[p + "_cg"];
      const payroll = cpp.total + E.eiEmployee(emp) + (se ? sec.total : 0);
      return { t, cash, payroll, after: cash - t.total - payroll - v[p + "_rrsp"], mr: E.marginalRate(v.prov, inc, se && !emp ? "selfEmployment" : "employment") };
    };
    const A = calc("a"), B = calc("b");
    const R = (l, show, num, cls) => row([l, show(A), show(B), num ? money(num(B) - num(A)) : ""], cls);
    return kpis([["Tax difference (B − A)", money(B.t.total - A.t.total)], ["After-tax difference", money(B.after - A.after)]])
      + table(["", "Scenario A", "Scenario B", "Change"], [
        R("Total income for tax", x => money(x.t.totalIncome), x => x.t.totalIncome),
        R("Taxable income", x => money(x.t.taxable), x => x.t.taxable),
        R("Federal tax", x => money(x.t.fedTax), x => x.t.fedTax),
        R("Provincial tax" + (v.prov === "ON" ? " (incl. Health Premium)" : ""), x => money(x.t.provTax), x => x.t.provTax),
        R("Total income tax", x => `<b>${money(x.t.total)}</b>`, x => x.t.total, "hl"),
        R("CPP and EI", x => money(x.payroll), x => x.payroll),
        R("Average tax rate", x => pct(x.cash ? x.t.total / x.cash : 0)),
        R("Marginal rate on the next $100 earned", x => pct(x.mr)),
        R("Left after tax, CPP, EI and RRSP", x => money(x.after), x => x.after),
      ]) + note("Includes basic personal, Canada employment, CPP, EI and dividend credits. Excludes other credits (medical, donations, tuition), the OAS clawback and AMT.");
  },
},
/* 8 */ {
  id: "mileage", group: "Vehicles & home", title: "Tax-free mileage allowance",
  blurb: "How much the company can pay you for business driving in your own car without it being taxable.",
  fields: [
    { id: "km", label: "Business kilometres this year", type: "number", def: 12000, step: 100 },
    { id: "terr", label: "Driving in Yukon, NWT or Nunavut", type: "check", def: false },
    { id: "paid", label: "Rate you plan to pay (¢ per km, optional)", type: "number", def: "", optional: true, step: 1 },
  ],
  run(v) {
    const max = E.mileageAllowance(v.km, v.terr), a = P.auto, add = v.terr ? a.territoryAdd : 0;
    let extra = "";
    if (v.paid !== "" && v.paid != null) {
      const planned = v.km * v.paid / 100;
      extra = planned > max * 1.0001 ? note(`Your plan pays ${money(planned)}, which is ${money(planned - max)} above CRA's reasonable rate. An allowance at an unreasonable rate can become <b>fully</b> taxable, not just the excess. Stay at or under ${money(max)}.`, "warn") : note(`Your plan pays ${money(planned)}, within the reasonable limit.`, "ok");
    }
    return kpis([["Maximum tax-free allowance", money(max)], ["First 5,000 km", `${Math.round((a.kmFirst + add) * 100)}¢/km`], ["After 5,000 km", `${Math.round((a.kmAfter + add) * 100)}¢/km`]])
      + extra + note("Keep a logbook: date, destination, purpose and kilometres for every business trip. The company deducts the allowance, and you report nothing. Paying a flat monthly amount instead of a per-km rate makes it taxable.");
  },
},
/* 9 */ {
  id: "company-car-benefit", group: "Vehicles & home", title: "Company car taxable benefit",
  blurb: "Standby charge and operating cost benefit for a car the company owns or leases and you drive.",
  fields: [
    { id: "owned", label: "The company owns the car (uncheck if leased)", type: "check", def: true },
    { id: "cost", label: "Original cost including GST/HST and PST", type: "money", def: 56500, show: v => v.owned },
    { id: "lease", label: "Monthly lease payment including tax (excl. insurance)", type: "money", def: 900, show: v => !v.owned },
    { id: "months", label: "Months the car was available to you", type: "number", def: 12, min: 1, max: 12 },
    { id: "total", label: "Total kilometres in the year", type: "number", def: 30000, step: 100 },
    { id: "personal", label: "Personal kilometres (commuting is personal)", type: "number", def: 8000, step: 100 },
    { id: "op", label: "The company pays operating costs (gas, insurance, repairs)", type: "check", def: true },
    { id: "half", label: "Use the 50%-of-standby option for operating costs", type: "check", def: false, show: v => v.op },
    { id: "reimb", label: "Amount you paid back to the company in the year", type: "money", def: 0 },
    { id: "mr", label: "Your marginal tax rate (%)", type: "number", def: 43.4, step: 0.1 },
  ],
  run(v) {
    const b = E.carBenefit({ owned: v.owned, cost: v.cost, leaseMonthly: v.lease, months: v.months, totalKm: v.total, personalKm: v.personal, employerPaysOperating: v.op, electHalf: v.half, reimbursed: v.reimb });
    const warn = v.personal > v.total ? note("Personal kilometres cannot be more than total kilometres.", "warn") : "";
    return warn + kpis([["Taxable benefit on your T4", money(b.total)], ["Estimated tax on it", money(b.total * v.mr / 100)], ["Business use", pct(b.businessPct, 0)]])
      + table(["Part", "Amount"], [
        row(["Standby charge" + (b.reduction < 1 ? ` (reduced to ${pct(b.reduction, 0)})` : ""), money(b.standby)]),
        row(["Operating cost benefit: " + b.method, money(b.operating)]),
        row(["Less: what you paid back", "−" + money(v.reimb)]),
        row(["Total benefit", `<b>${money(b.total)}</b>`], "hl"),
      ]) + note("The standby charge drops only if business use is above 50% and personal driving is under 1,667 km per month available. The 50% option is available only when business use is above 50%, and you must tell the employer in writing by December 31.");
  },
},
/* 10 */ {
  id: "company-vs-personal-vehicle", group: "Vehicles & home", title: "Company car or personal car?",
  blurb: "Compare the company owning the car with you owning it and charging the company a mileage allowance.",
  fields: [
    { id: "price", label: "Purchase price including tax", type: "money", def: 56500 },
    { id: "years", label: "Years you will keep it", type: "number", def: 5, min: 1, max: 10 },
    { id: "resid", label: "Value at the end (% of price)", type: "number", def: 35, step: 1 },
    { id: "km", label: "Kilometres per year", type: "number", def: 25000, step: 500 },
    { id: "biz", label: "Business share of driving (%)", type: "number", def: 60, step: 1 },
    { id: "opc", label: "Operating costs per year (gas, insurance, repairs)", type: "money", def: 7000 },
    provField,
    { id: "mr", label: "Your marginal personal tax rate on salary (%)", type: "number", def: 43.4, step: 0.1 },
  ],
  run(v) {
    const cr = E.corpRates(v.prov).small, n = v.years, km = v.km, bizKm = km * v.biz / 100, persKm = km - bizKm, m = v.mr / 100;
    const capCap = P.auto.cca101 * (1 + P.prov[v.prov].gst);
    const resid = v.price * v.resid / 100, depBase = Math.min(v.price, capCap);
    const ccaTotal = Math.max(0, depBase - Math.min(resid, depBase));
    const coBenefitYr = E.carBenefit({ owned: true, cost: v.price, months: 12, totalKm: km, personalKm: persKm, employerPaysOperating: true }).total;
    // Company owns: net corporate cost after deductions, plus deductible salary needed to fund the tax on the benefit
    const coNet = (v.price - resid + v.opc * n) - (ccaTotal + v.opc * n) * cr;
    const benTax = coBenefitYr * n * m;
    const companyTotal = coNet + benTax / (1 - m) * (1 - cr);
    // You own: company pays a deductible tax-free allowance; you fund the rest from deductible salary
    const allowYr = E.mileageAllowance(bizKm);
    const personalOutlay = v.price - resid + v.opc * n - allowYr * n;
    const personalTotal = allowYr * n * (1 - cr) + (personalOutlay > 0 ? personalOutlay / (1 - m) * (1 - cr) : personalOutlay * (1 - cr));
    const better = companyTotal < personalTotal ? "Company owns it" : "You own it";
    return kpis([["Cheaper overall", better, `by about ${money(Math.abs(companyTotal - personalTotal))} over ${n} years`], ["Taxable benefit if company-owned", money(coBenefitYr) + "/yr"], ["Tax-free allowance if you own it", money(allowYr) + "/yr"]])
      + table(["Over " + n + " years", "Company owns", "You own"], [
        row(["Car cost after resale", money(v.price - resid), money(v.price - resid)]),
        row(["Operating costs", money(v.opc * n), money(v.opc * n)]),
        row(["Mileage allowance paid to you", "—", money(allowYr * n)]),
        row(["Taxable benefit to you", money(coBenefitYr * n), "—"]),
        row(["Total cost in company pre-tax dollars", `<b>${money(companyTotal)}</b>`, `<b>${money(personalTotal)}</b>`], "hl"),
      ])
      + note(`Everything is converted into company pre-tax dollars. Money spent personally includes the salary needed to fund it (at your ${v.mr}% rate), and every company cost is net of its ${pct(cr)} deduction. Capital cost allowance is capped at the Class 10.1 limit of ${money(P.auto.cca101)} plus tax. Interest, financing, timing of deductions and leasing are left out, so read this as a direction, not a final number.`);
  },
},
/* 11 */ {
  id: "home-office", group: "Vehicles & home", title: "Home office reimbursement",
  blurb: "What your corporation can reimburse for the part of your home you use as an office, with the journal entry.",
  fields: [
    { id: "office", label: "Office area (sq ft)", type: "number", def: 150 }, { id: "home", label: "Total home area (sq ft)", type: "number", def: 1800 },
    { id: "rent", label: "Rent per year (if renting)", type: "money", def: 0 }, { id: "mint", label: "Mortgage interest per year (not principal)", type: "money", def: 14000 },
    { id: "ptax", label: "Property tax per year", type: "money", def: 5200 }, { id: "ins", label: "Home insurance per year", type: "money", def: 1500 },
    { id: "util", label: "Hydro, heat and water per year", type: "money", def: 3600 }, { id: "maint", label: "Maintenance and repairs per year", type: "money", def: 1200 },
    { id: "net", label: "Internet per year", type: "money", def: 1200 }, { id: "netbiz", label: "Business share of internet (%)", type: "number", def: 50 },
    provField, { id: "reg", label: "The corporation is registered for GST/HST", type: "check", def: true },
  ],
  run(v) {
    const share = v.home > 0 ? Math.min(1, v.office / v.home) : 0, rate = P.prov[v.prov].gst;
    const exempt = (v.rent + v.mint + v.ptax + v.ins) * share;
    const ut = (v.util + v.maint) * share, nt = v.net * v.netbiz / 100;
    const taxIn = x => v.reg ? x - x / (1 + rate) : 0;
    const itc = taxIn(ut) + taxIn(nt), total = exempt + ut + nt;
    return kpis([["Reimbursable per year", money(total)], ["Office share of home", pct(share)], ["GST/HST input tax credit", money(itc)]])
      + table(["Cost", "Business part", "GST/HST in it"], [
        row(["Rent, mortgage interest, property tax, insurance", money(exempt), "none (exempt or no tax)"]),
        row(["Utilities and maintenance", money(ut), v.reg ? money(taxIn(ut)) : "—"]),
        row(["Internet (business share)", money(nt), v.reg ? money(taxIn(nt)) : "—"]),
        row(["Total", `<b>${money(total)}</b>`, money(itc)], "hl"),
      ])
      + `<h4>Journal entry</h4>` + table(["Account", "Debit", "Credit"], [
        row(["Home office expense", money(total - itc), ""]), ...(itc ? [row(["GST/HST receivable (ITC)", money(itc), ""])] : []),
        row(["Due to shareholder (or Cash)", "", money(total)]),
      ])
      + note("A reimbursement of actual, documented costs for an office used mainly for work is not a taxable benefit. Keep the bills and a floor plan. Don't also claim the same costs on your personal return, and avoid capital cost allowance on the home, because it can affect the principal residence exemption.");
  },
},
/* 12 */ {
  id: "corporate-tax-instalments", group: "Corporate & CRA", title: "Corporate tax and instalments",
  blurb: "Estimate the year's corporate tax and the instalments CRA expects, with due dates.",
  fields: [
    { id: "ti", label: "Taxable income this year (active business)", type: "money", def: 220000 }, provField,
    { id: "prior", label: "Last year's corporate tax", type: "money", def: 22000 },
    { id: "prior2", label: "Corporate tax two years ago", type: "money", def: 18000 },
    { id: "ye", label: "Year-end", type: "date", def: "2026-12-31" },
    { id: "small", label: "CCPC with taxable income ≤ $500,000 (incl. associated) and a clean filing record", type: "check", def: true },
  ],
  run(v) {
    const c = E.corpTax(v.prov, v.ti), cr = E.corpRates(v.prov);
    const ins = E.instalments({ currentTax: c.total, priorTax: v.prior, secondPriorTax: v.prior2, qualifiesSmallCCPC: v.small });
    const ye = new Date(v.ye + "T00:00:00Z");
    const endOfMonthAfter = (d, m) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m + 1, 0)).toISOString().slice(0, 10);
    const balDue = endOfMonthAfter(ye, v.small ? 3 : 2), fileDue = endOfMonthAfter(ye, 6);
    let sched;
    if (ins.required) {
      const n = ins.frequency === "quarterly" ? 4 : 12, step = 12 / n;
      const start = new Date(Date.UTC(ye.getUTCFullYear() - 1, ye.getUTCMonth(), 1));
      const dates = Array.from({ length: n }, (_, i) => endOfMonthAfter(start, step * (i + 1)));
      const bestIdx = ins.options.reduce((bi, o, i, a) => o.total < a[bi].total ? i : bi, 0);
      sched = `<h4>${ins.frequency === "quarterly" ? "Quarterly" : "Monthly"} instalments: three ways to pay</h4>`
        + table(["Due", ...ins.options.map((o, i) => o.name + (i === bestIdx ? " ★" : ""))], dates.map((d, i) => row([d, ...ins.options.map(o => money(o.amounts[i]))])).concat([row(["Total", ...ins.options.map(o => `<b>${money(o.total)}</b>`)], "hl")]))
        + note("★ marks the option with the lowest total, which leaves the most cash in the business during the year. CRA charges no instalment interest if you follow any of the three. Any balance is due by the balance-due date.");
    } else sched = note("No instalments needed: this year's or last year's tax is $3,000 or less.", "ok");
    return kpis([["Estimated corporate tax", money(c.total)], ["Effective rate", pct(v.ti ? c.total / v.ti : 0)], ["Balance due", balDue], ["T2 filing deadline", fileDue]])
      + table(["", "Federal", "Provincial", "Total"], [row(["Corporate tax", money(c.fed), money(c.prov), `<b>${money(c.total)}</b>`])])
      + sched + note(`Small business rate ${pct(cr.small)}, general rate ${pct(cr.general)}.${cr.note ? " " + cr.note + "." : ""} Investment income, the passive-income limit and refundable taxes are not modelled.`);
  },
},
/* 13 */ {
  id: "cra-penalty-interest", group: "Corporate & CRA", title: "CRA late penalty and interest",
  blurb: "What filing or paying late costs: the late-filing penalty plus daily compounded interest.",
  fields: [
    { id: "bal", label: "Balance owing", type: "money", def: 10000 },
    { id: "due", label: "Filing and payment due date", type: "date", def: "2026-04-30", min: P.overdueValidFrom, max: P.overdueValidTo },
    { id: "filed", label: "Date you filed (or will file)", type: "date", def: "2026-07-15", min: P.overdueValidFrom, max: P.overdueValidTo },
    { id: "paid", label: "Date you paid (or will pay)", type: "date", def: "2026-08-31", min: P.overdueValidFrom, max: P.overdueValidTo },
    { id: "repeat", label: "Also late in one of the last three years and CRA sent a demand to file", type: "check", def: false },
  ],
  run(v) {
    if (!(v.due && v.filed && v.paid)) return note("Enter all three dates.", "warn");
    if (v.due < P.overdueValidFrom || v.paid > P.overdueValidTo || v.filed > P.overdueValidTo) return note(`This version has CRA rates from ${P.overdueValidFrom} to ${P.overdueValidTo}. Pick dates in that range.`, "warn");
    const d = new Date(v.due + "T00:00:00Z"), f = new Date(v.filed + "T00:00:00Z");
    let months = (f.getUTCFullYear() - d.getUTCFullYear()) * 12 + (f.getUTCMonth() - d.getUTCMonth()) - (f.getUTCDate() < d.getUTCDate() ? 1 : 0);
    months = Math.max(0, months);
    const lateAtAll = v.filed > v.due;
    const penFixed = lateAtAll ? E.lateFilingPenalty(v.bal, months, v.repeat, true) : 0;
    const interestTax = v.paid > v.due ? E.overdueInterest(v.bal, v.due, v.paid) : 0;
    const interestPen = penFixed && v.paid > v.filed ? E.overdueInterest(penFixed, v.filed, v.paid) : 0;
    const total = penFixed + interestTax + interestPen;
    return kpis([["Total extra cost", money(total), `${pct(v.bal ? total / v.bal : 0)} of the balance`], ["Late-filing penalty", money(penFixed), lateAtAll ? `${months} full month(s) late` : "filed on time"], ["Interest", money(interestTax + interestPen)]])
      + table(["Part", "Amount"], [
        row([v.repeat ? "Repeat penalty: 10% + 2% per full month (max 20 months)" : "Penalty: 5% + 1% per full month late (max 12)", money(penFixed)]),
        row([`Interest on the balance, ${v.due} to ${v.paid}`, money(interestTax)]),
        row(["Interest on the penalty, from filing to payment", money(interestPen)]),
        row(["Total", `<b>${money(total)}</b>`], "hl"),
      ])
      + note(`Interest compounds daily at CRA's prescribed rate for overdue tax (${pct(E.rateOn(v.paid), 0)} at the payment date). Filing on time stops the penalty even if you can't pay. With a nil balance there is no late-filing penalty. CRA may waive penalties and interest under taxpayer relief when the delay was beyond your control.`);
  },
},
/* 14 */ {
  id: "gst-hst-quick-method", group: "Corporate & CRA", title: "GST/HST Quick Method",
  blurb: "Would the Quick Method leave the business more money than the regular method?",
  fields: [
    { id: "sales", label: "Annual taxable sales including GST/HST", type: "money", def: 113000 }, provField,
    { id: "goods", label: "Mostly reselling goods (cost of goods ≥ 40% of sales)", type: "check", def: false },
    { id: "itc", label: "GST/HST paid on operating expenses (regular method ITCs)", type: "money", def: 2500 },
    { id: "cap", label: "GST/HST paid on capital purchases", type: "money", def: 0 },
  ],
  run(v) {
    const q = E.quickMethod(v.prov, v.sales, v.goods, v.itc, v.cap);
    const win = q.savings > 0 ? "Quick Method" : "Regular method";
    return (q.eligible ? "" : note("Sales above $400,000 (before tax): the Quick Method is not available.", "warn"))
      + kpis([["Better choice", win, `${money(Math.abs(q.savings))} a year`], ["Quick Method rate", pct(q.rate)], ["Tax you collect", money(q.collected)]])
      + table(["", "Regular method", "Quick Method"], [
        row(["GST/HST collected", money(q.collected), money(q.collected)]),
        row(["Remittance before credits", money(q.collected), money(v.sales * q.rate)]),
        row(["1% credit on first $30,000", "—", "−" + money(q.credit)]),
        row(["Input tax credits", "−" + money(v.itc + v.cap), v.cap ? "−" + money(v.cap) + " (capital only)" : "—"]),
        row(["Net to remit", `<b>${money(q.regular)}</b>`, `<b>${money(q.quick)}</b>`], "hl"),
      ])
      + note("The Quick Method suits businesses with low taxable expenses. You elect on Form GST74 and stay in it for at least a year. It is not open to accounting, bookkeeping, legal, financial consulting or tax-preparation businesses. Rates assume the business and its customers are in the same province.");
  },
},
];

/* target mode for salary vs dividends */
function salaryTarget(o, v, cr) {
  const best = E.optimizeTarget(o, v.target);
  if (!best) return note("The company can't produce that much after-tax cash from this profit. Lower the amount or raise the profit.", "warn");
  const allD = E.retainedForTarget(o, 0, v.target);
  let lo = 0, hi = E.allSalary(v.profit), allS = null;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, r = E.retainedForTarget(o, m, v.target); if (r && r.dividends <= 0.01) { hi = m; allS = r; } else lo = m; }
  const opts = [["All salary", allS], ["All dividends", allD], ["Best mix", best]];
  if (v.mine !== "" && v.mine != null) opts.push(["Your idea", E.retainedForTarget(o, +v.mine, v.target)]);
  const ok = opts.filter(x => x[1]);
  const f = (r, k) => r ? money(r[k]) : "n/a";
  return kpis([["Most left in the company", money(best.retained), `salary ${money(best.salary)} + dividends ${money(best.dividends)}`], ["Your cash", money(v.target)]])
    + table(["", ...ok.map(x => x[0])], [
      row(["Salary", ...ok.map(x => f(x[1], "salary"))]), row(["Dividends", ...ok.map(x => f(x[1], "dividends"))]),
      row(["CPP (you + company)", ...ok.map(x => f(x[1], "totalCpp"))]), row(["Corporate tax", ...ok.map(x => f(x[1], "corpTax"))]),
      row(["Personal tax", ...ok.map(x => f(x[1], "personalTax"))]), row(["Left in the company", ...ok.map(x => `<b>${f(x[1], "retained")}</b>`)], "hl"),
    ]) + note(`Money left in the company has paid only corporate tax (${pct(cr.small)} small business rate). Personal tax comes later, when it is paid out.`);
}

/* ------------------------------------------------------------------ */
function readForm(tool) {
  const v = {};
  for (const f of tool.fields) {
    if (f.type === "heading") continue;
    const el = document.getElementById("f_" + f.id);
    if (!el) { v[f.id] = f.def; continue; }
    if (f.type === "check") v[f.id] = el.checked;
    else if (f.type === "money" || f.type === "number") v[f.id] = el.value === "" ? (f.optional ? "" : 0) : +el.value;
    else v[f.id] = el.value;
  }
  return v;
}
function fieldHtml(f) {
  if (f.type === "heading") return `<h3 class="fh">${f.label}</h3>`;
  const id = "f_" + f.id;
  if (f.type === "check") return `<label class="chk" data-f="${f.id}"><input type="checkbox" id="${id}" ${f.def ? "checked" : ""}> <span>${f.label}</span></label>`;
  let input;
  if (f.type === "select") input = `<select id="${id}">${f.options.map(([k, l]) => `<option value="${k}" ${k === f.def ? "selected" : ""}>${l}</option>`).join("")}</select>`;
  else if (f.type === "date") input = `<input type="date" id="${id}" value="${f.def}" ${f.min ? `min="${f.min}"` : ""} ${f.max ? `max="${f.max}"` : ""}>`;
  else if (f.type === "text") input = `<input type="text" id="${id}" value="${esc(f.def)}">`;
  else input = `<div class="${f.type === "money" ? "pre" : ""}"><input type="number" inputmode="decimal" id="${id}" value="${f.def}" step="${f.step || (f.type === "money" ? 100 : 1)}" ${f.min != null ? `min="${f.min}"` : ""} ${f.max != null ? `max="${f.max}"` : ""} ${f.optional ? 'placeholder="leave blank to skip"' : ""}></div>`;
  return `<label class="fld" data-f="${f.id}"><span>${f.label}</span>${input}${f.help ? `<small>${f.help}</small>` : ""}</label>`;
}
function renderTool(tool, host, embedded) {
  host = host || $("#app");
  if (!embedded) document.title = tool.title + " | Muia Business Partners";
  const q = s => host.querySelector(s);
  host.innerHTML = (embedded ? "" : `<nav class="crumb"><a href="#">All tools</a> <span>›</span> ${tool.group}</nav>
    <header class="th"><h1>${tool.title}</h1><p>${tool.blurb}</p></header>`)
    + `<div class="grid"><form class="form" onsubmit="return false">${tool.fields.map(fieldHtml).join("")}</form>
    <section class="res"><div class="out" aria-live="polite"></div>
      <div class="acts"><button type="button" class="btn btn-outline-secondary js-copy">Copy results</button>${window.self === window.top ? '<button type="button" class="btn btn-outline-secondary" onclick="window.print()">Print or save as PDF</button>' : ""}
      <a class="btn btn-primary lp-cta" data-lp-cta="tool" data-lp-page="${tool.id}" href="${BOOK}" ${embedded ? "" : 'target="_blank" rel="noopener"'}>Book a free 15-minute call</a></div>
      <p class="disc">A planning estimate using ${P.year} rates, not tax, legal or accounting advice. Your own facts can change the answer, so talk to an accountant before acting on it.</p></section></div>`;
  const out = q(".out"), form = q("form"), copy = q(".js-copy");
  const update = () => {
    const v = readForm(tool);
    for (const f of tool.fields) if (f.show) { const el = q(`[data-f="${f.id}"]`); if (el) el.style.display = f.show(v) ? "" : "none"; }
    try { out.innerHTML = tool.run(v); } catch (e) { out.innerHTML = note("Something in the inputs doesn't add up. Check the numbers. (" + esc(e.message) + ")", "warn"); }
  };
  copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(tool.title + "\n\n" + out.innerText + "\n\nEstimate by Muia Business Partners, " + P.year + " rates. muiabp.com"); copy.textContent = "Copied"; } catch (e) { copy.textContent = "Copy not allowed here"; } setTimeout(() => copy.textContent = "Copy results", 2000); });
  form.addEventListener("input", update); form.addEventListener("change", update); update();
  if (!embedded) window.scrollTo(0, 0);
}
function renderHome() {
  document.title = "Free Canadian tax calculators for business owners | Muia Business Partners";
  const groups = [...new Set(TOOLS.map(t => t.group))];
  $("#app").innerHTML = `<header class="hero"><p class="eyebrow">Free tools · ${P.year} rates · every province and territory except Quebec</p>
    <h1>Tax calculators for owner-managed businesses</h1>
    <p>Fourteen calculators for the questions owner-managers ask us most. No sign-up, and nothing you type leaves your browser.</p></header>`
    + groups.map(g => `<section class="grp"><h2>${g}</h2><div class="cards">${TOOLS.filter(t => t.group === g).map(t => `<a class="card" href="#${t.id}"><h3>${t.title}</h3><p>${t.blurb}</p><span class="go">Open →</span></a>`).join("")}</div></section>`).join("")
    + `<section class="cta"><div><h2>Want a second pair of eyes on the result?</h2><p>A 15-minute call with our team tells you whether the numbers fit your situation and what it would take to act on them.</p></div><a class="btn btn-primary" href="${BOOK}" target="_blank" rel="noopener">Book a free 15-minute call</a></section>`
    + `<details class="src"><summary>Rates and sources used (${P.year})</summary><ul>${E.PARAM_SOURCES.map(s => `<li>${esc(s)}</li>`).join("")}</ul></details>`;
}
function route() {
  const id = location.hash.replace(/^#\/?/, "");
  const tool = TOOLS.find(t => t.id === id);
  tool ? renderTool(tool) : renderHome();
}
window.MuiaTools = { TOOLS, route, renderTool };
const mountEl = document.getElementById("mbp-tools");
if (mountEl) {
  const t = TOOLS.find(x => x.id === mountEl.dataset.tool);
  if (t) renderTool(t, mountEl, true);
} else if (document.getElementById("app")) {
  window.addEventListener("hashchange", route);
  route();
}
})();
