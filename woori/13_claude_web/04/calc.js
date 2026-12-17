// 급여 계산: DOM과 분리한 순수 함수.
// tax-table.js를 먼저 불러와야 한다(브라우저). Node에서는 require로 가져온다.
const TABLE = typeof require === 'function'
  ? require('./tax-table.js')
  : { TAX_TABLE, TAX_AT_10M };

const RATES = {
  2026: { pension: 0.0475, health: 0.03595, care: 0.9448 / 7.19, employment: 0.009 },
  // 고용보험 1.0%는 시행령 공포 전 예정값
  2027: { pension: 0.05, health: 0.03595, care: 0.9994 / 7.19, employment: 0.01 },
};

// 국민연금 기준소득월액 (2026.7 ~ 2027.6)
const PENSION_MIN = 410000;
const PENSION_MAX = 6590000;

// 10원 미만 버림 (부동소수점 오차 보정)
const floor10 = (n) => Math.floor((n + 1e-6) / 10) * 10;

// 1,000만원 초과 구간: [이 금액 초과, 더하는 금액, 98%를 곱하는지, 세율], 높은 구간부터
const HIGH_BRACKETS = [
  [87000000, 31034600, false, 0.45],
  [45000000, 13394600, false, 0.42],
  [30000000, 7394600, false, 0.40],
  [28000000, 6610600, true, 0.40],
  [14000000, 1397000, true, 0.38],
  [10000000, 25000, true, 0.35],
];

// 가족 수 11명까지의 세액 배열에서 값을 꺼낸다. 11명 초과는 별표 2 제4호를 따른다.
function byFamily(row, family) {
  if (family <= 11) return row[family - 1];
  return Math.max(row[10] - (row[9] - row[10]) * (family - 11), 0);
}

function childDeduction(children) {
  if (children <= 0) return 0;
  if (children === 1) return 20830;
  return 45830 + (children - 2) * 33330;
}

// 간이세액표에 따른 월 소득세 (원천징수 100%)
function incomeTax(taxable, family, children) {
  let tax = 0;
  if (taxable > 10000000) {
    const [over, add, reduced, rate] = HIGH_BRACKETS.find((b) => taxable > b[0]);
    tax = byFamily(TABLE.TAX_AT_10M, family) + add + (taxable - over) * (reduced ? 0.98 : 1) * rate;
  } else if (taxable === 10000000) {
    tax = byFamily(TABLE.TAX_AT_10M, family);
  } else {
    const thousand = taxable / 1000;
    const row = TABLE.TAX_TABLE.find(([lo, hi]) => thousand >= lo && thousand < hi);
    if (row) tax = byFamily(row.slice(2), family);
  }
  return floor10(Math.max(tax - childDeduction(children), 0));
}

// gross: 월급(원), exempt: 비과세액(원)
function payslip({ gross, exempt, family, children }, year) {
  const r = RATES[year];
  const taxable = gross - exempt;
  const pensionBase = taxable > 0
    ? Math.min(Math.max(Math.floor(taxable / 1000) * 1000, PENSION_MIN), PENSION_MAX)
    : 0;

  const pension = floor10(pensionBase * r.pension);
  const health = floor10(taxable * r.health);
  const care = floor10(health * r.care);
  const employment = floor10(taxable * r.employment);
  const tax = incomeTax(taxable, family, children);
  const localTax = floor10(tax * 0.1);
  const deductions = { pension, health, care, employment, tax, localTax };
  const total = Object.values(deductions).reduce((a, b) => a + b, 0);

  return { gross, exempt, taxable, ...deductions, total, net: gross - total };
}

if (typeof module !== 'undefined') module.exports = { RATES, incomeTax, payslip };
