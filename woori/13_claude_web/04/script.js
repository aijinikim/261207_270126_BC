// 화면: 입력을 읽어 calc.js의 payslip()으로 계산하고 명세서를 채운다.
const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('ko-KR');
const signed = (n) => (n > 0 ? '+' : '−') + fmt(Math.abs(n)) + '원';
const checked = (name) => document.querySelector(`input[name="${name}"]:checked`).value;

const ROWS = ['taxable', 'gross', 'pension', 'health', 'care', 'employment', 'tax', 'localTax', 'total'];

function readInputs() {
  const number = (id) => {
    const text = $(id).value.replace(/,/g, '').trim();
    return /^\d+$/.test(text) ? Number(text) : NaN;
  };
  const basis = checked('basis');
  const amount = number('amount');
  const exempt = number('exempt');
  const family = number('family');
  const children = number('children');
  const fail = (id, message) => ({ id, message });

  if (!(amount > 0 && amount <= 1e11)) return fail('amount', '급여 금액을 1원 이상 1,000억 원 이하로 입력해 주세요.');
  const gross = basis === 'annual' ? Math.floor(amount / 12) : amount;
  if (Number.isNaN(exempt)) return fail('exempt', '비과세액을 숫자로 입력해 주세요. 없으면 0입니다.');
  if (exempt > gross) return fail('exempt', `비과세액을 월급 ${fmt(gross)}원 이하로 낮춰 주세요.`);
  if (!(family >= 1 && family <= 30)) return fail('family', '부양가족 수를 1~30명으로 입력해 주세요. 본인도 1명입니다.');
  if (Number.isNaN(children)) return fail('children', '8~20세 자녀 수를 입력해 주세요. 없으면 0입니다.');
  if (children > family - 1) return fail('children', `자녀는 본인을 뺀 ${family - 1}명까지입니다. 부양가족 수를 먼저 늘려 주세요.`);
  return { values: { gross, exempt, family, children } };
}

// 2027년 화면에서 달라진 금액은 2026년 값을 두 줄로 긋고 옆에 새 값을 적는다.
function fill(cell, value, previous) {
  cell.textContent = '';
  if (previous !== undefined && previous !== value) {
    const old = document.createElement('del');
    old.textContent = fmt(previous);
    old.title = '2026년 금액';
    cell.append(old, ' ');
  }
  cell.append(fmt(value));
}

function render() {
  const { values, id, message } = readInputs();
  const year = checked('year');

  $('planned').hidden = year !== '2027';
  $('yearNote').textContent = year === '2027'
    ? '2027년은 국민연금 5%, 장기요양 소득 대비 0.9994%, 고용보험 1.0%(시행령 공포 전 예정)를 적용합니다. 간이세액표는 2027년 개정 전 기준이며, 국민연금 상·하한은 2027년 6월까지의 값(41만~659만 원)입니다. 7월 이후 값은 아직 정해지지 않았습니다.'
    : '2026년은 국민연금 4.75%, 건강보험 3.595%, 장기요양 소득 대비 0.9448%, 고용보험 0.9%(근로자 부담분)를 적용합니다. 국민연금 기준소득월액 상·하한은 2026년 7월 이후 값(41만~659만 원)입니다.';

  $('error').textContent = message || '';
  document.querySelectorAll('.inputs input').forEach((el) => el.removeAttribute('aria-invalid'));
  $('slip').classList.toggle('stale', !values);
  if (!values) {
    $(id).setAttribute('aria-invalid', 'true');
    [...ROWS, 'exemptOut', 'net'].forEach((key) => { $(key).textContent = '—'; });
    $('diff').textContent = '입력란을 고치면 다시 계산합니다.';
    return;
  }

  const now = payslip(values, 2026);
  const next = payslip(values, 2027);
  const shown = year === '2027' ? next : now;
  const previous = year === '2027' ? now : undefined;

  ROWS.forEach((key) => fill($(key), shown[key], previous?.[key]));
  fill($('exemptOut'), shown.exempt);
  fill($('net'), shown.net, previous?.net);
  $('net').append('원');

  const d = next.net - now.net;
  const lead = year === '2027' ? '2026년보다' : '2027년에는';
  $('diff').textContent = d === 0
    ? `${lead} 실수령액이 같습니다.`
    : `${lead} 월 ${signed(d)}, 연 ${signed(d * 12)}`;
  $('diff').classList.toggle('down', d < 0);

}

// 천 단위 콤마를 넣으면서 커서 위치를 유지한다.
function formatMoney(input) {
  const digitsBefore = input.value.slice(0, input.selectionStart).replace(/\D/g, '').length;
  const raw = input.value.replace(/,/g, '');
  if (!/^\d+$/.test(raw)) return; // 잘못된 값은 그대로 두고 안내 문구를 띄운다
  input.value = Number(raw).toLocaleString('ko-KR');
  let pos = 0;
  for (let seen = 0; pos < input.value.length && seen < digitsBefore; pos++) {
    if (/\d/.test(input.value[pos])) seen++;
  }
  input.setSelectionRange(pos, pos);
}

// 연봉/월급을 바꾸면 같은 급여가 되도록 금액을 환산한다.
document.querySelectorAll('input[name="basis"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    const amount = Number($('amount').value.replace(/,/g, ''));
    if (amount > 0) {
      const converted = radio.value === 'annual' ? amount * 12 : Math.floor(amount / 12);
      $('amount').value = converted.toLocaleString('ko-KR');
    }
    render();
  });
});

document.addEventListener('input', (event) => {
  if (event.target.matches('[data-money]')) formatMoney(event.target);
  if (event.target.name !== 'basis') render();
});
$('form').addEventListener('submit', (event) => event.preventDefault());
render();
