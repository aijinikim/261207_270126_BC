const display = document.getElementById('display');
const historyEl = document.getElementById('history');

const OPS = ['+', '-', '*', '/'];
const SYMBOL = { '+': '+', '-': '−', '*': '×', '/': '÷' };
const ERROR = '계산할 수 없음';

// tokens: 숫자는 문자열, 연산자는 OPS 중 하나
let tokens = ['0'];
let done = false; // 직전에 = 을 눌렀는지

const isOp = (t) => OPS.includes(t);
const last = () => tokens[tokens.length - 1];
const setLast = (v) => { tokens[tokens.length - 1] = v; };

function format(n) {
  if (!Number.isFinite(n)) return ERROR;
  return String(Number(n.toPrecision(12))); // 0.1 + 0.2 같은 부동소수점 오차 정리
}

// 곱셈/나눗셈을 먼저, 덧셈/뺄셈을 나중에 계산
function evaluate(list) {
  const terms = [Number(list[0])];
  for (let i = 1; i < list.length; i += 2) {
    const op = list[i];
    const n = Number(list[i + 1]);
    if (op === '*') terms.push(terms.pop() * n);
    else if (op === '/') terms.push(terms.pop() / n);
    else terms.push(op === '-' ? -n : n);
  }
  return terms.reduce((a, b) => a + b, 0);
}

function press(key) {
  if (key === 'C' || (last() === ERROR)) {
    tokens = ['0'];
    done = false;
    historyEl.textContent = '';
    if (key === 'C' || isOp(key)) return render();
  }

  if (/^[0-9.]$/.test(key)) {
    if (done) { tokens = ['0']; historyEl.textContent = ''; }
    if (isOp(last())) tokens.push('0');
    const cur = last();
    if (key === '.') {
      if (!cur.includes('.') && !cur.includes('e')) setLast(cur + '.');
    } else if (cur.replace(/[-.]/g, '').length < 15) {
      setLast(cur === '0' ? key : cur === '-0' ? '-' + key : cur + key);
    }
    done = false;
  } else if (isOp(key)) {
    if (isOp(last())) setLast(key);
    else tokens.push(key);
    done = false;
  } else if (key === '=') {
    if (isOp(last())) tokens.pop();
    historyEl.textContent = toText(tokens) + ' =';
    tokens = [format(evaluate(tokens))];
    done = true;
  } else if (key === 'back') {
    if (done) historyEl.textContent = '';
    else if (isOp(last())) tokens.pop();
    else {
      const cut = last().slice(0, -1);
      if (cut !== '' && cut !== '-') setLast(cut);
      else if (tokens.length > 1) tokens.pop();
      else tokens = ['0'];
    }
  } else if (key === '%' && !isOp(last())) {
    // 100 + 10% → 10은 100의 10%, 그 외에는 n / 100
    const n = Number(last());
    const op = tokens[tokens.length - 2];
    const base = (op === '+' || op === '-') ? evaluate(tokens.slice(0, -2)) : 1;
    setLast(format(base * n / 100));
    done = false;
  } else if (key === 'sign' && !isOp(last())) {
    const cur = last();
    setLast(cur.startsWith('-') ? cur.slice(1) : '-' + cur);
  }

  render();
}

function toText(list) {
  return list.map((t) => (isOp(t) ? SYMBOL[t] : t.replace('-', '−'))).join(' ');
}

function render() {
  display.textContent = toText(tokens);
}

document.querySelector('.keys').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (button) press(button.dataset.key);
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const map = { Enter: '=', Backspace: 'back', Escape: 'C', Delete: 'C' };
  const key = map[e.key] || e.key;
  if (/^[0-9.+\-*/%=]$/.test(key) || key === 'back' || key === 'C') {
    e.preventDefault(); // Enter가 포커스된 버튼을 다시 누르지 않도록
    press(key);
  }
});
