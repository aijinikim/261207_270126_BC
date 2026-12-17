const ERROR = '계산할 수 없음';
const FUNCTIONS = ['sin', 'cos', 'tan', 'log', 'ln', '√'];
const BINARY = ['+', '-', '*', '/', '^'];
const SYMBOL = { '-': '−', '*': '×', '/': '÷', neg: '−' };

// ───────── 계산 (화면과 분리) ─────────

function format(n) {
  if (!Number.isFinite(n)) return ERROR;
  return String(Number(n.toPrecision(12))); // 0.1 + 0.2 같은 부동소수점 오차 정리
}

const isNumber = (t) => /^[0-9.]/.test(t);

// sin(180°)처럼 0이어야 하는 값의 미세한 오차 제거
const snap = (n) => (Math.abs(n) < 1e-12 ? 0 : n);

function apply(name, x, degrees) {
  const rad = degrees ? (x * Math.PI) / 180 : x;
  switch (name) {
    case 'sin': return snap(Math.sin(rad));
    case 'cos': return snap(Math.cos(rad));
    case 'tan': return snap(Math.cos(rad)) === 0 ? NaN : snap(Math.tan(rad));
    case 'log': return Math.log10(x);
    case 'ln': return Math.log(x);
    default: return Math.sqrt(x);
  }
}

// 토큰 예: ['2', 'π', '+', 'sin', '(', '30', ')']  (함수 뒤에는 항상 '('가 온다)
// 우선순위: 괄호·함수 → 거듭제곱(오른쪽부터) → 단항 − → ×÷ → +−
function evaluate(tokens, degrees = true) {
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const startsValue = (t) =>
    t !== undefined && (isNumber(t) || t === 'π' || t === 'e' || t === '(' || FUNCTIONS.includes(t));

  function sum() {
    let value = product();
    while (peek() === '+' || peek() === '-') {
      value = next() === '+' ? value + product() : value - product();
    }
    return value;
  }

  function product() {
    let value = unary();
    for (;;) {
      if (peek() === '*') { next(); value *= unary(); }
      else if (peek() === '/') { next(); value /= unary(); }
      else if (startsValue(peek())) value *= unary(); // 2π, 3(4+1)
      else return value;
    }
  }

  function unary() {
    if (peek() === 'neg' || peek() === '-') { next(); return -unary(); }
    return power();
  }

  function power() {
    const base = postfix();
    if (peek() !== '^') return base;
    next();
    const exponent = unary();
    // Infinity ** 0 === 1 이므로, 앞에서 난 오류가 사라지지 않게 확인
    return Number.isFinite(base) && Number.isFinite(exponent) ? base ** exponent : NaN;
  }

  function postfix() {
    let value = atom();
    while (peek() === '%') { next(); value /= 100; }
    return value;
  }

  function atom() {
    const t = next();
    if (t === undefined) return NaN;
    if (isNumber(t)) return Number(t);
    if (t === 'π') return Math.PI;
    if (t === 'e') return Math.E;
    if (FUNCTIONS.includes(t)) return apply(t, atom(), degrees);
    if (t !== '(') return NaN;
    const value = sum();
    if (peek() === ')') next(); // 닫지 않은 괄호는 자동으로 닫음
    return value;
  }

  const value = sum();
  return pos === tokens.length && Number.isFinite(value) ? value : NaN;
}

// ───────── 입력 ─────────

let tokens = [];
let done = false; // 직전에 = 을 눌렀는지
let answer = 0;   // = 로 얻은 값
let history = ''; // = 를 누른 수식
let degrees = true;

const last = () => tokens[tokens.length - 1];
const openCount = () => tokens.filter((t) => t === '(').length - tokens.filter((t) => t === ')').length;
// 값이 끝난 상태인지 (숫자, 상수, ')', '%')
const endsValue = () => tokens.length > 0 && (isNumber(last()) || ['π', 'e', ')', '%'].includes(last()));

// 결과값을 다음 수식에서 쓸 토큰으로 바꿈
function answerTokens() {
  const text = String(Math.abs(answer));
  const value = answer < 0 ? ['neg', text] : [text];
  return answer < 0 || text.includes('e') ? ['(', ...value, ')'] : value;
}

function press(key) {
  if (key === 'C') {
    tokens = [];
    done = false;
    history = '';
    return;
  }

  if (key === '=') {
    if (done || tokens.length === 0) return;
    const value = evaluate(tokens, degrees);
    history = toText(tokens) + ')'.repeat(Math.max(openCount(), 0)) + ' =';
    answer = Number(format(value)) || 0;
    tokens = Number.isFinite(value) ? answerTokens() : [ERROR];
    done = true;
    return;
  }

  if (done) {
    // 결과에 이어서 계산하는 키는 결과를 남기고, 나머지는 새로 시작
    const keep = last() !== ERROR && (BINARY.includes(key) || ['sq', '%', 'back', 'neg'].includes(key));
    if (!keep) tokens = [];
    done = false;
    history = '';
    if (key === 'back') return;
  }

  if (/^[0-9.]$/.test(key)) {
    if (tokens.length && isNumber(last())) {
      const cur = last();
      if (key === '.' && cur.includes('.')) return;
      if (cur.replace('.', '').length >= 15) return;
      tokens[tokens.length - 1] = cur === '0' && key !== '.' ? key : cur + key;
    } else {
      if (endsValue()) tokens.push('*');
      tokens.push(key === '.' ? '0.' : key);
    }
  } else if (FUNCTIONS.includes(key)) {
    tokens.push(key, '(');
  } else if (key === 'π' || key === 'e' || key === '(') {
    tokens.push(key);
  } else if (key === ')') {
    if (openCount() > 0 && endsValue()) tokens.push(key);
  } else if (key === '%') {
    if (endsValue()) tokens.push(key);
  } else if (key === 'sq') {
    if (endsValue()) tokens.push('^', '2');
  } else if (key === 'neg') {
    toggleSign();
  } else if (BINARY.includes(key)) {
    if (endsValue()) tokens.push(key);
    else if (key === '-' && ['*', '/', '^'].includes(last())) tokens.push('neg'); // 2^-2, 5×-2
    else if (BINARY.includes(last())) {
      // 연산자를 잘못 눌렀으면 교체. 단 '(' 바로 뒤의 '-'는 음수 부호라서 남김
      if (tokens[tokens.length - 2] !== '(') tokens[tokens.length - 1] = key;
    } else if (key === '-') tokens.push('neg'); // 맨 앞이나 '(' 뒤의 음수
  } else if (key === 'back') {
    const removed = tokens.pop();
    if (removed === undefined) return;
    if (removed === '(' && FUNCTIONS.includes(last())) tokens.pop(); // 'sin(' 는 한 번에 삭제
    else if (isNumber(removed) && removed.length > 1) tokens.push(removed.slice(0, -1));
  }
}

// 마지막 숫자(또는 상수, 괄호 묶음) 앞의 음수 부호를 넣거나 뺌
function toggleSign() {
  let start = tokens.length;
  if (endsValue()) {
    while (start > 0 && last() === '%' && tokens[start - 1] === '%') start--;
    start--;
    if (tokens[start] === ')') {
      let depth = 1;
      while (depth > 0 && start > 0) {
        start--;
        if (tokens[start] === ')') depth++;
        else if (tokens[start] === '(') depth--;
      }
      if (FUNCTIONS.includes(tokens[start - 1])) start--;
    }
  }
  if (tokens[start - 1] === 'neg') tokens.splice(start - 1, 1);
  else tokens.splice(start, 0, 'neg');
}

function toText(list) {
  return list
    .map((t) => (BINARY.includes(t) && t !== '^' ? ` ${SYMBOL[t] || t} ` : SYMBOL[t] || t))
    .join('');
}

// ───────── 화면 ─────────

if (typeof document !== 'undefined') {
  const expressionEl = document.getElementById('expression');
  const resultEl = document.getElementById('result');
  const modeButton = document.getElementById('mode');

  const render = () => {
    if (done) {
      expressionEl.textContent = history;
      resultEl.textContent = last() === ERROR ? ERROR : format(answer).replace('-', '−');
      return;
    }
    // 입력 중에는 수식을 보여 주고, 아래에 결과를 미리 계산
    expressionEl.textContent = toText(tokens);
    const value = tokens.length ? evaluate(tokens, degrees) : 0;
    resultEl.textContent = Number.isFinite(value) ? format(value).replace('-', '−') : '…';
  };

  const input = (key) => {
    press(key);
    render();
  };

  document.querySelector('.keys').addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (button) input(button.dataset.key);
  });

  modeButton.addEventListener('click', () => {
    degrees = !degrees;
    modeButton.textContent = degrees ? 'DEG' : 'RAD';
    render();
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const map = { Enter: '=', Backspace: 'back', Escape: 'C', Delete: 'C' };
    const key = map[e.key] || e.key;
    if (/^[0-9.+\-*/^()%=e]$/.test(key) || key === 'back' || key === 'C') {
      e.preventDefault(); // Enter가 포커스된 버튼을 다시 누르지 않도록
      input(key);
    }
  });
}

// Node에서 테스트할 때 사용
if (typeof module !== 'undefined') {
  module.exports = {
    evaluate, format, press, ERROR,
    state: () => ({ tokens: [...tokens], done, answer }),
    text: () => toText(tokens),
  };
}
