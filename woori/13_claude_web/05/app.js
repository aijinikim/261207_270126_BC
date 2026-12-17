// 단리 적금, 매월 초 납입. 입력 범위 안에서는 모든 곱셈이 안전 정수를 넘지 않는다.
function calculateSavings(monthly, months, rate) {
  const rateHundredths = Math.round(rate * 100);
  const rows = [];
  let previous = 0;

  for (let k = 1; k <= months; k++) {
    // 1~k회차 납입분이 만기까지 예치되는 개월 수의 합
    const monthSum = k * months - (k * (k - 1)) / 2;
    // 누적값을 버림한 뒤 차이를 구해야 표의 합이 세전 이자와 같다
    const cumulative = Math.floor((monthly * rateHundredths * monthSum) / 120000);
    rows.push({ round: k, paid: monthly, principal: monthly * k, interest: cumulative - previous });
    previous = cumulative;
  }

  const principal = monthly * months;
  const interest = previous;
  const tax = Math.floor((interest * 154) / 1000);
  return { principal, interest, tax, net: interest - tax, total: principal + interest - tax, rows };
}

if (typeof module !== 'undefined') module.exports = { calculateSavings };

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const won = (value) => value.toLocaleString('ko-KR') + '원';

  const fields = {
    monthly: {
      pattern: /^\d+$/, min: 1, max: 100000000,
      message: '1원부터 1억 원까지 숫자로 입력해 주십시오.',
    },
    months: {
      pattern: /^\d+$/, min: 1, max: 120,
      message: '1부터 120까지 정수로 입력해 주십시오.',
    },
    rate: {
      pattern: /^(\d+(\.\d{0,2})?|\.\d{1,2})$/, min: 0, max: 100,
      message: '0부터 100까지, 소수 둘째 자리까지 입력해 주십시오.',
    },
  };

  function readField(name) {
    const { pattern, min, max, message } = fields[name];
    const input = $(name);
    const text = input.value.replace(/,/g, '').trim();
    const value = Number(text);
    const valid = pattern.test(text) && value >= min && value <= max;
    input.setAttribute('aria-invalid', String(!valid));
    $(name + '-error').textContent = valid ? '' : message;
    return valid ? value : null;
  }

  function render(result, months, rate) {
    $('total').textContent = won(result.total);
    $('basis').textContent = `${months}개월, 연 ${rate}% 기준 (세후)`;
    $('principal').textContent = won(result.principal);
    $('interest').textContent = won(result.interest);
    $('tax').textContent = (result.tax ? '-' : '') + won(result.tax);
    $('net').textContent = won(result.net);
    $('sum-paid').textContent = won(result.principal);
    $('sum-interest').textContent = won(result.interest);

    $('rows').replaceChildren(...result.rows.map((row) => {
      const tr = document.createElement('tr');
      const head = document.createElement('th');
      head.scope = 'row';
      head.textContent = row.round;
      tr.append(head);
      for (const value of [row.paid, row.principal, row.interest]) {
        const td = document.createElement('td');
        td.textContent = won(value);
        tr.append(td);
      }
      return tr;
    }));
  }

  function submit(event) {
    if (event) event.preventDefault();
    const monthly = readField('monthly');
    const months = readField('months');
    const rate = readField('rate');

    // 잘못된 값이 있으면 이전 결과를 그대로 둔다
    if (monthly === null || months === null || rate === null) {
      if (event) $('form').querySelector('[aria-invalid="true"]').focus();
      return;
    }
    render(calculateSavings(monthly, months, rate), months, rate);
  }

  // 천 단위 쉼표를 넣으면서 커서 위치를 유지한다
  $('monthly').addEventListener('input', (event) => {
    const input = event.target;
    if (!/^[\d,]*$/.test(input.value)) return;
    const digitsBefore = input.value.slice(0, input.selectionStart).replace(/,/g, '').length;
    const formatted = input.value.replace(/,/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    input.value = formatted;
    let caret = 0;
    for (let seen = 0; caret < formatted.length && seen < digitsBefore; caret++) {
      if (formatted[caret] !== ',') seen++;
    }
    input.setSelectionRange(caret, caret);
  });

  $('form').addEventListener('submit', submit);
  submit();
}
