// 계산: DOM과 분리한 순수 함수. 연도별 결과 배열을 돌려준다.
// rate, inflation, taxRate는 소수 (7% → 0.07)
function simulate({ initial, monthly, rate, years, taxRate, inflation }) {
  const rows = [];
  let balance = initial;
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + rate / 12) + monthly; // 적립금은 매월 말 납입
    if (month % 12 !== 0) continue;

    const year = month / 12;
    const principal = initial + monthly * month;
    const profit = balance - principal;
    const tax = Math.max(profit, 0) * taxRate;
    const net = balance - tax;
    rows.push({ year, principal, profit, tax, balance, net, real: net / (1 + inflation) ** year });
  }
  return rows;
}

if (typeof module !== 'undefined') module.exports = { simulate };

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원';

  // 입력값 규칙: [id, 이름, 최소, 최대, 정수만]
  const RULES = [
    ['initial', '초기 투자금', 0, 1e12, true],
    ['monthly', '월 적립금', 0, 1e10, true],
    ['rate', '연 수익률', 0, 30, false],
    ['years', '투자 기간', 1, 50, true],
    ['inflation', '물가상승률', 0, 30, false],
  ];

  function readInputs() {
    const values = {};
    for (const [id, name, min, max, integer] of RULES) {
      const text = $(id).value.replace(/,/g, '').trim();
      const n = Number(text);
      if (text === '' || !Number.isFinite(n) || n < min || n > max || (integer && !Number.isInteger(n))) {
        const range = `${min.toLocaleString('ko-KR')}~${max.toLocaleString('ko-KR')}`;
        return { error: `${name}: ${range} 사이의 ${integer ? '정수' : '숫자'}를 입력해 주세요.` };
      }
      values[id] = n;
    }
    return {
      ...values,
      rate: values.rate / 100,
      inflation: values.inflation / 100,
      taxRate: Number($('tax').value),
    };
  }

  // 천 단위 콤마를 넣으면서 커서 위치를 유지한다.
  function formatMoney(input) {
    const before = input.value.slice(0, input.selectionStart).replace(/[^\d-]/g, '').length;
    const raw = input.value.replace(/,/g, '');
    if (!/^\d+$/.test(raw)) return; // 잘못된 값은 그대로 두고 안내 문구를 띄운다
    input.value = Number(raw).toLocaleString('ko-KR');
    let pos = 0;
    for (let seen = 0; pos < input.value.length && seen < before; pos++) {
      if (input.value[pos] !== ',') seen++;
    }
    input.setSelectionRange(pos, pos);
  }

  function renderSummary(last, showReal) {
    $('sumNet').textContent = won(last.net);
    $('sumPrincipal').textContent = won(last.principal);
    $('sumProfit').textContent = won(last.profit);
    $('sumTax').textContent = won(last.tax);
    $('sumReal').textContent = won(last.real);
    $('realCard').hidden = !showReal;
  }

  function renderTable(rows, showReal) {
    $('rows').innerHTML = rows.map((r) => `<tr>
      <td>${r.year}년</td>
      <td>${won(r.principal)}</td>
      <td>${won(r.profit)}</td>
      <td>${won(r.balance)}</td>
      <td>${won(r.net)}</td>
      <td>${showReal ? won(r.real) : '-'}</td>
    </tr>`).join('');
  }

  // 그래프 축 라벨: 1.5억, 3,000만 처럼 짧게
  function shortWon(n) {
    const fmt = (v) => v.toLocaleString('ko-KR', { maximumFractionDigits: 1 });
    if (n >= 1e12) return fmt(n / 1e12) + '조';
    if (n >= 1e8) return fmt(n / 1e8) + '억';
    if (n >= 1e4) return fmt(n / 1e4) + '만';
    return fmt(n);
  }

  // 최댓값을 4칸으로 나누기 좋은 눈금으로 올림
  function niceMax(value) {
    if (value <= 0) return 4;
    const step = value / 4;
    const unit = 10 ** Math.floor(Math.log10(step));
    return [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((m) => m * unit >= step) * unit * 4;
  }

  function renderChart(rows) {
    const W = $('chart').clientWidth || 640; // 실제 폭에 맞춰 그려 글자 크기를 유지
    const H = 300, LEFT = 60, TOP = 10, BOTTOM = 26;
    $('chart').setAttribute('viewBox', `0 0 ${W} ${H}`);
    const plotH = H - TOP - BOTTOM;
    const max = niceMax(Math.max(...rows.map((r) => r.net)));
    const slot = (W - LEFT) / rows.length;
    const barW = Math.min(slot * 0.7, 48);
    const y = (v) => TOP + plotH * (1 - v / max);
    const labelEvery = Math.ceil(rows.length / Math.floor((W - LEFT) / 44));
    let svg = '';

    for (let i = 0; i <= 4; i++) {
      const v = (max / 4) * i;
      svg += `<line class="grid" x1="${LEFT}" x2="${W}" y1="${y(v)}" y2="${y(v)}"/>`
        + `<text x="${LEFT - 8}" y="${y(v) + 4}" text-anchor="end">${shortWon(v)}</text>`;
    }

    rows.forEach((r, i) => {
      const x = LEFT + slot * i + (slot - barW) / 2;
      svg += `<rect class="bar-principal" x="${x}" y="${y(r.principal)}" width="${barW}" height="${y(0) - y(r.principal)}"/>`
        + `<rect class="bar-gain" x="${x}" y="${y(r.net)}" width="${barW}" height="${Math.max(y(r.principal) - y(r.net), 0)}"/>`;
      if (r.year % labelEvery === 0) {
        svg += `<text x="${x + barW / 2}" y="${H - 6}" text-anchor="middle">${r.year}년</text>`;
      }
      // 막대 전체 칸을 마우스/키보드 선택 영역으로 사용
      svg += `<rect class="hit" tabindex="0" data-i="${i}" x="${LEFT + slot * i}" y="${TOP}" width="${slot}" height="${plotH}"
        aria-label="${r.year}년차 원금 ${won(r.principal)}, 세후 수익 ${won(r.net - r.principal)}"/>`;
    });

    $('chart').innerHTML = svg;
  }

  let currentRows = [];

  function showTooltip(e) {
    const i = e.target.dataset.i;
    if (i === undefined) return;
    const r = currentRows[i];
    const tip = $('tooltip');
    tip.innerHTML = `<b>${r.year}년차</b><br>원금 ${won(r.principal)}<br>`
      + `세후 수익 ${won(r.net - r.principal)}<br>합계 ${won(r.net)}`;
    tip.hidden = false;

    // 그래프 밖으로 넘치지 않게 가로 위치를 제한
    const wrap = tip.parentElement.getBoundingClientRect();
    const bar = e.target.getBoundingClientRect();
    const half = tip.offsetWidth / 2;
    const center = bar.left + bar.width / 2 - wrap.left;
    tip.style.left = Math.min(Math.max(center, half), wrap.width - half) + 'px';
  }

  const hideTooltip = () => { $('tooltip').hidden = true; };

  function update() {
    const inputs = readInputs();
    $('error').hidden = !inputs.error;
    $('error').textContent = inputs.error || '';
    // 오류일 때는 계산하지 않고 이전 결과를 흐리게 표시
    $('results').classList.toggle('stale', Boolean(inputs.error));
    if (inputs.error) return;

    currentRows = simulate(inputs);
    const showReal = inputs.inflation > 0;
    hideTooltip();
    renderSummary(currentRows[currentRows.length - 1], showReal);
    renderChart(currentRows);
    renderTable(currentRows, showReal);
  }

  $('form').addEventListener('input', (e) => {
    if ('money' in e.target.dataset) formatMoney(e.target);
    update();
  });
  $('form').addEventListener('submit', (e) => e.preventDefault());
  $('chart').addEventListener('pointerover', showTooltip);
  $('chart').addEventListener('focusin', showTooltip);
  $('chart').addEventListener('pointerleave', hideTooltip);
  $('chart').addEventListener('focusout', hideTooltip);

  window.addEventListener('resize', () => { hideTooltip(); renderChart(currentRows); });

  update();
}
