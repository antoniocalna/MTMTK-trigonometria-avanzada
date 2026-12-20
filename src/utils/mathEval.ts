/**
 * Safe mathematical expression evaluator and exact trigonometric formatter.
 * Supports Spanish trig notation (sen, tg, cotg, sec, cosec) as well as standard notation.
 */

export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;

export function normalizeAngle360(deg: number): number {
  const m = ((deg % 360) + 360) % 360;
  return Math.abs(m - 360) < 1e-9 ? 0 : m;
}

export function formatDecimal(val: number, digits = 4): string {
  if (!Number.isFinite(val) || Math.abs(val) > 1e6) return '∞';
  const rounded = Math.abs(val) < 1e-9 ? 0 : val;
  return rounded.toFixed(digits).replace('.', ',');
}

export function formatRadiansTex(deg: number): string {
  const rounded = Math.round(deg * 2) / 2;
  const num2 = Math.round(rounded * 2); // denominator is 360
  if (num2 === 0) return '0';
  const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  const g = gcd(num2, 360);
  const n = num2 / g;
  const d = 360 / g;
  const sign = n < 0 ? '-' : '';
  const absN = Math.abs(n);
  if (d === 1) {
    return absN === 1 ? `${sign}\\pi` : `${sign}${absN}\\pi`;
  }
  const numStr = absN === 1 ? '\\pi' : `${absN}\\pi`;
  return `${sign}\\dfrac{${numStr}}{${d}}`;
}

/**
 * Returns exact LaTeX for notable angles (multiples of 15° and 22.5°), or null if non-notable.
 */
export function exactTrigTex(
  fn: 'sin' | 'cos' | 'tan',
  deg: number
): string | null {
  const norm = normalizeAngle360(deg);
  const roundedHalf = Math.round(norm * 2) / 2;
  if (Math.abs(norm - roundedHalf) > 1e-4) return null;

  const key = roundedHalf;

  // Multiples of 15° in [0, 90]
  const sinFirstQuad: Record<number, string> = {
    0: '0',
    15: '\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}',
    22.5: '\\dfrac{\\sqrt{2-\\sqrt{2}}}{2}',
    30: '\\dfrac{1}{2}',
    45: '\\dfrac{\\sqrt{2}}{2}',
    60: '\\dfrac{\\sqrt{3}}{2}',
    67.5: '\\dfrac{\\sqrt{2+\\sqrt{2}}}{2}',
    75: '\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}',
    90: '1',
  };

  const tanFirstQuad: Record<number, string> = {
    0: '0',
    15: '2-\\sqrt{3}',
    22.5: '\\sqrt{2}-1',
    30: '\\dfrac{\\sqrt{3}}{3}',
    45: '1',
    60: '\\sqrt{3}',
    67.5: '\\sqrt{2}+1',
    75: '2+\\sqrt{3}',
    90: '\\nexists',
  };

  const mapToFirst = (angle: number): { ref: number; quad: 1 | 2 | 3 | 4 } => {
    if (angle <= 90) return { ref: angle, quad: 1 };
    if (angle <= 180) return { ref: 180 - angle, quad: 2 };
    if (angle <= 270) return { ref: angle - 180, quad: 3 };
    return { ref: 360 - angle, quad: 4 };
  };

  const { ref, quad } = mapToFirst(key);

  const applySign = (expr: string, negative: boolean): string => {
    if (expr === '0' || expr === '\\nexists') return expr;
    if (!negative) return expr;
    if (expr.includes('+') || (expr.includes('-') && !expr.startsWith('\\dfrac'))) {
      return `-(${expr})`;
    }
    return `-${expr}`;
  };

  if (fn === 'sin') {
    const base = sinFirstQuad[ref];
    if (!base) return null;
    const neg = quad === 3 || quad === 4;
    return applySign(base, neg);
  }

  if (fn === 'cos') {
    const base = sinFirstQuad[90 - ref];
    if (!base) return null;
    const neg = quad === 2 || quad === 3;
    return applySign(base, neg);
  }

  // tan
  const base = tanFirstQuad[ref];
  if (!base) return null;
  const neg = quad === 2 || quad === 4;
  return applySign(base, neg);
}

// --- Safe Recursive Descent Math Expression Parser ---

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' };

function preprocessMathInput(raw: string): string {
  let s = raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/−|–|—/g, '-')
    .replace(/×|·/g, '*')
    .replace(/÷/g, '/')
    .replace(/°/g, '')
    .replace(/\\sqrt/g, 'sqrt')
    .replace(/\\pi/g, 'pi')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '(($1)/($2))')
    .replace(/π/g, 'pi');

  // Convert √number or √(expr) into sqrt(...)
  s = s.replace(/√\(/g, 'sqrt(');
  s = s.replace(/√([0-9]+(?:\.[0-9]+)?|[a-z]+)/g, 'sqrt($1)');

  // Normalize trig power shorthand like sen^2(x) -> (sen(x))^2, sen^2x -> (sen(x))^2
  s = s.replace(
    /(arcsen|arcsin|arccos|arctg|arctan|cosec|cotg|cot|sec|csc|sen|sin|cos|tg|tan)\^(\d+)\(([^)]+)\)/g,
    '($1($3))^$2'
  );
  s = s.replace(
    /(arcsen|arcsin|arccos|arctg|arctan|cosec|cotg|cot|sec|csc|sen|sin|cos|tg|tan)\^(\d+)([a-z])/g,
    '($1($3))^$2'
  );

  // Normalize function without parens like senx or cos2x
  s = s.replace(
    /(arcsen|arcsin|arccos|arctg|arctan|cosec|cotg|cot|sec|csc|sen|sin|cos|tg|tan)(2x|3x|x)(?![a-z(])/g,
    '$1($2)'
  );

  return s;
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      while (i < input.length && /[0-9.]/.test(input[i])) {
        numStr += input[i++];
      }
      const val = Number(numStr);
      if (Number.isNaN(val)) throw new Error('Número no válido');
      tokens.push({ type: 'num', value: val });
      continue;
    }

    if (/[a-z]/.test(ch)) {
      let ident = '';
      while (i < input.length && /[a-z]/.test(input[i])) {
        ident += input[i++];
      }
      tokens.push({ type: 'ident', value: ident });
      continue;
    }

    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }

    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    throw new Error(`Carácter no reconocido: ${ch}`);
  }

  // Insert implicit multiplication tokens (e.g., 2sqrt(3), 2x, 2(x+1), )x, pi(2))
  const withImplicit: Token[] = [];
  const fnNames = new Set([
    'sqrt',
    'sin',
    'sen',
    'cos',
    'tan',
    'tg',
    'cot',
    'cotg',
    'sec',
    'csc',
    'cosec',
    'arcsin',
    'arcsen',
    'arccos',
    'arctan',
    'arctg',
    'abs',
  ]);

  for (let idx = 0; idx < tokens.length; idx++) {
    const prev = withImplicit[withImplicit.length - 1];
    const curr = tokens[idx];
    if (prev) {
      const prevIsValue =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'ident' && !fnNames.has(prev.value));
      const currStartsValue =
        curr.type === 'num' || curr.type === 'ident' || curr.type === 'lparen';
      if (prevIsValue && currStartsValue) {
        withImplicit.push({ type: 'op', value: '*' });
      }
    }
    withImplicit.push(curr);
  }

  return withImplicit;
}

export function evaluateMathExpression(
  raw: string,
  variables: Record<string, number> = {}
): number | null {
  try {
    const clean = preprocessMathInput(raw);
    if (!clean) return null;
    const tokens = tokenize(clean);
    let pos = 0;

    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parseExpr = (): number => {
      let left = parseTerm();
      while (peek()?.type === 'op' && (peek() as { value: string }).value.match(/^[+-]$/)) {
        const op = (consume() as { value: string }).value;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };

    const parseTerm = (): number => {
      let left = parsePower();
      while (peek()?.type === 'op' && (peek() as { value: string }).value.match(/^[*/]$/)) {
        const op = (consume() as { value: string }).value;
        const right = parsePower();
        if (op === '/' && Math.abs(right) < 1e-12) return NaN;
        left = op === '*' ? left * right : left / right;
      }
      return left;
    };

    const parsePower = (): number => {
      const base = parseUnary();
      if (peek()?.type === 'op' && (peek() as { value: string }).value === '^') {
        consume();
        const exp = parsePower();
        return Math.pow(base, exp);
      }
      return base;
    };

    const parseUnary = (): number => {
      if (peek()?.type === 'op' && (peek() as { value: string }).value === '-') {
        consume();
        return -parseUnary();
      }
      if (peek()?.type === 'op' && (peek() as { value: string }).value === '+') {
        consume();
        return parseUnary();
      }
      return parsePrimary();
    };

    const parsePrimary = (): number => {
      const tok = peek();
      if (!tok) throw new Error('Expresión incompleta');

      if (tok.type === 'num') {
        consume();
        return tok.value;
      }

      if (tok.type === 'lparen') {
        consume();
        const val = parseExpr();
        if (peek()?.type !== 'rparen') throw new Error('Falta paréntesis de cierre');
        consume();
        return val;
      }

      if (tok.type === 'ident') {
        consume();
        const name = tok.value;
        if (name === 'pi') return Math.PI;
        if (name in variables) return variables[name];

        // Function call
        let arg: number;
        if (peek()?.type === 'lparen') {
          consume();
          arg = parseExpr();
          if (peek()?.type !== 'rparen') throw new Error('Falta paréntesis de cierre');
          consume();
        } else {
          arg = parseUnary();
        }

        switch (name) {
          case 'sqrt':
            return arg < -1e-9 ? NaN : Math.sqrt(Math.max(0, arg));
          case 'sin':
          case 'sen':
            return Math.sin(arg);
          case 'cos':
            return Math.cos(arg);
          case 'tan':
          case 'tg':
            return Math.tan(arg);
          case 'cot':
          case 'cotg':
            return 1 / Math.tan(arg);
          case 'sec':
            return 1 / Math.cos(arg);
          case 'csc':
          case 'cosec':
            return 1 / Math.sin(arg);
          case 'arcsin':
          case 'arcsen':
            return Math.asin(arg);
          case 'arccos':
            return Math.acos(arg);
          case 'arctan':
          case 'arctg':
            return Math.atan(arg);
          case 'abs':
            return Math.abs(arg);
          default:
            throw new Error(`Identificador desconocido: ${name}`);
        }
      }

      throw new Error('Token inesperado');
    };

    const result = parseExpr();
    if (pos !== tokens.length) return null;
    if (!Number.isFinite(result)) return null;
    return result;
  } catch {
    return null;
  }
}

export interface CheckResult {
  correct: boolean;
  reason?: string;
}

/**
 * Checks numeric/exact value answers (e.g. "(√6+√2)/4", "-36/85", "2-√3", "0.5").
 */
export function checkNumericAnswer(
  userInput: string,
  expectedValue: number,
  tolerance = 0.008
): CheckResult {
  if (!userInput.trim()) {
    return { correct: false, reason: 'Escribe una respuesta antes de comprobar.' };
  }
  const evaluated = evaluateMathExpression(userInput);
  if (evaluated === null) {
    return {
      correct: false,
      reason:
        'No se ha podido interpretar la expresión. Usa formatos como 3/5, (√6+√2)/4 o 2-√3.',
    };
  }
  const diff = Math.abs(evaluated - expectedValue);
  if (diff <= tolerance) {
    return { correct: true };
  }
  return { correct: false };
}

/**
 * Checks algebraic trigonometric identity simplifications by evaluating both expressions
 * on a suite of non-special test values and verifying the answer is actually simplified.
 */
export function checkTrigExpressionAnswer(
  userInput: string,
  expectedExpr: string,
  forbiddenRawForms: string[] = []
): CheckResult {
  const cleaned = userInput.trim().toLowerCase().replace(/\s+/g, '');
  if (!cleaned) {
    return { correct: false, reason: 'Escribe la expresión simplificada antes de comprobar.' };
  }

  for (const forb of forbiddenRawForms) {
    if (cleaned === forb.toLowerCase().replace(/\s+/g, '')) {
      return {
        correct: false,
        reason: 'Tu expresión es equivalente, pero todavía se puede simplificar más.',
      };
    }
  }

  const testPoints = [0.27, 0.63, 1.11, 1.87, 2.34, 3.71, 5.12];
  let validCount = 0;

  for (const x of testPoints) {
    const userVal = evaluateMathExpression(userInput, { x });
    const expVal = evaluateMathExpression(expectedExpr, { x });
    if (userVal === null) {
      return {
        correct: false,
        reason:
          'No se ha podido interpretar la expresión. Usa x como variable, por ejemplo: sen(x), cos(2x) o tg(x).',
      };
    }
    if (expVal === null) continue;
    validCount++;
    if (Math.abs(userVal - expVal) > 1e-3) {
      return { correct: false };
    }
  }

  if (validCount === 0) return { correct: false };

  // Ensure the student actually simplified (avoid trivially re-typing a long unsimplified fraction)
  if (cleaned.length > expectedExpr.length + 14) {
    return {
      correct: false,
      reason: 'La expresión es equivalente, pero intenta reducirla a su forma más sencilla.',
    };
  }

  return { correct: true };
}

/**
 * Checks a set of angle solutions in [0°, 360°), accepting degrees ("30, 150", "30°; 150°")
 * or radians ("pi/6, 5pi/6") in any order.
 */
export function checkAngleSetAnswer(
  userInput: string,
  expectedDegrees: number[]
): CheckResult {
  if (!userInput.trim()) {
    return {
      correct: false,
      reason: 'Introduce las soluciones en [0°, 360°) separadas por comas (ej. 30°, 150°).',
    };
  }

  const parts = userInput
    .split(/[,;y]+/i)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return { correct: false, reason: 'No se han detectado ángulos válidos.' };
  }

  const parsedAngles: number[] = [];

  for (const part of parts) {
    const hasPi = /pi|π/i.test(part);
    const val = evaluateMathExpression(part);
    if (val === null) {
      return {
        correct: false,
        reason: `No se pudo interpretar "${part}". Escribe ángulos en grados separados por comas, ej.: 30, 150.`,
      };
    }
    const deg = hasPi ? val * RAD_TO_DEG : val;
    const norm = normalizeAngle360(deg);
    if (!parsedAngles.some((a) => Math.abs(a - norm) < 0.6)) {
      parsedAngles.push(norm);
    }
  }

  if (parsedAngles.length !== expectedDegrees.length) {
    return {
      correct: false,
      reason:
        parsedAngles.length < expectedDegrees.length
          ? `Faltan soluciones en [0°, 360°): esta ecuación tiene ${expectedDegrees.length} soluciones.`
          : `Has introducido demasiadas soluciones: esta ecuación tiene ${expectedDegrees.length} soluciones en [0°, 360°).`,
    };
  }

  const sortedUser = [...parsedAngles].sort((a, b) => a - b);
  const sortedExpected = [...expectedDegrees].map(normalizeAngle360).sort((a, b) => a - b);

  for (let i = 0; i < sortedExpected.length; i++) {
    if (Math.abs(sortedUser[i] - sortedExpected[i]) > 0.6) {
      return { correct: false };
    }
  }

  return { correct: true };
}
