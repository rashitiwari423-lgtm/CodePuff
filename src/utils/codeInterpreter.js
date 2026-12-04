/**
 * Safe, controlled command parser & beginner logic interpreter for CodePuff.
 * Zero arbitrary JavaScript execution (never uses eval or new Function).
 */

const MAX_EXEC_STEPS = 500;
const DIR_ORDER = ['N', 'E', 'S', 'W'];
const DIR_DELTA = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

function stripLineComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    const prev = line[i - 1];
    if (ch === "'" && !inDouble && prev !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && prev !== '\\') inDouble = !inDouble;
    else if (!inSingle && !inDouble) {
      if (ch === '#') return line.slice(0, i).replace(/\s+$/, '');
      if (ch === '/' && line[i + 1] === '/') return line.slice(0, i).replace(/\s+$/, '');
    }
  }
  return line.replace(/\s+$/, '');
}

function getPreprocessedLines(rawCode) {
  return (rawCode || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(stripLineComment)
    .filter((line) => line.trim().length > 0);
}

// ============================================================================
// PART 1: CONTROLLED EXPRESSION EVALUATOR (for Worlds 4–5 + conditions/loops)
// ============================================================================

function tokenizeExpr(expr) {
  const tokens = [];
  let i = 0;
  const s = expr.trim();

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const quote = ch;
      i += 1;
      let val = '';
      while (i < s.length && s[i] !== quote) {
        if (s[i] === '\\' && i + 1 < s.length) {
          val += s[i + 1];
          i += 2;
        } else {
          val += s[i];
          i += 1;
        }
      }
      if (i >= s.length) throw new Error('SYNTAX_ERROR: Unclosed string');
      i += 1;
      tokens.push({ type: 'string', value: val });
      continue;
    }

    if (/\d/.test(ch) || (ch === '.' && /\d/.test(s[i + 1] || ''))) {
      let numStr = '';
      while (i < s.length && /[\d.]/.test(s[i])) {
        numStr += s[i];
        i += 1;
      }
      tokens.push({ type: 'number', value: Number(numStr) });
      continue;
    }

    const two = s.slice(i, i + 2);
    if (['==', '!=', '>=', '<=', '&&', '||'].includes(two)) {
      tokens.push({ type: 'op', value: two });
      i += 2;
      continue;
    }

    if ('+-*/%<>!()[].,:{}'.includes(ch)) {
      tokens.push({ type: 'punct', value: ch });
      i += 1;
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let ident = '';
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
        ident += s[i];
        i += 1;
      }
      if (ident === 'true' || ident === 'True') tokens.push({ type: 'bool', value: true });
      else if (ident === 'false' || ident === 'False') tokens.push({ type: 'bool', value: false });
      else if (ident === 'null' || ident === 'None') tokens.push({ type: 'null', value: null });
      else if (ident === 'and') tokens.push({ type: 'op', value: '&&' });
      else if (ident === 'or') tokens.push({ type: 'op', value: '||' });
      else if (ident === 'not') tokens.push({ type: 'punct', value: '!' });
      else tokens.push({ type: 'ident', value: ident });
      continue;
    }

    throw new Error(`SYNTAX_ERROR: Unexpected token "${ch}"`);
  }

  return tokens;
}

function evalExpression(expr, env, callFn) {
  const tokens = tokenizeExpr(expr);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseOr() {
    let left = parseAnd();
    while (peek()?.type === 'op' && peek().value === '||') {
      consume();
      const right = parseAnd();
      left = Boolean(left) || Boolean(right);
    }
    return left;
  }

  function parseAnd() {
    let left = parseCompare();
    while (peek()?.type === 'op' && peek().value === '&&') {
      consume();
      const right = parseCompare();
      left = Boolean(left) && Boolean(right);
    }
    return left;
  }

  function parseCompare() {
    let left = parseAddSub();
    while (
      (peek()?.type === 'op' && ['==', '!=', '>=', '<='].includes(peek().value)) ||
      (peek()?.type === 'punct' && ['<', '>'].includes(peek().value))
    ) {
      const op = consume().value;
      const right = parseAddSub();
      if (op === '==') left = left === right;
      else if (op === '!=') left = left !== right;
      else if (op === '<') left = left < right;
      else if (op === '>') left = left > right;
      else if (op === '<=') left = left <= right;
      else if (op === '>=') left = left >= right;
    }
    return left;
  }

  function parseAddSub() {
    let left = parseMulDiv();
    while (peek()?.type === 'punct' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv() {
    let left = parseUnary();
    while (peek()?.type === 'punct' && ['*', '/', '%'].includes(peek().value)) {
      const op = consume().value;
      const right = parseUnary();
      if (op === '*') left = left * right;
      else if (op === '/') left = right === 0 ? 0 : left / right;
      else left = left % right;
    }
    return left;
  }

  function parseUnary() {
    if (peek()?.type === 'punct' && (peek().value === '-' || peek().value === '!')) {
      const op = consume().value;
      const val = parseUnary();
      return op === '-' ? -val : !val;
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let value = parsePrimary();

    while (peek()) {
      if (peek().type === 'punct' && peek().value === '[') {
        consume();
        const index = parseOr();
        if (peek()?.value !== ']') throw new Error('SYNTAX_ERROR: Missing "]"');
        consume();
        value = Array.isArray(value) || typeof value === 'string' ? value[index] : undefined;
      } else if (peek().type === 'punct' && peek().value === '.') {
        consume();
        const prop = consume();
        if (!prop || prop.type !== 'ident') throw new Error('SYNTAX_ERROR: Invalid property');
        if (peek()?.value === '(') {
          consume();
          const args = [];
          while (peek() && peek().value !== ')') {
            args.push(parseOr());
            if (peek()?.value === ',') consume();
          }
          if (peek()?.value !== ')') throw new Error('SYNTAX_ERROR: Missing closing bracket ")"!');
          consume();
          if (prop.value === 'sort' && Array.isArray(value)) {
            value.sort((a, b) => a - b);
            value = value;
          } else if (prop.value === 'push' && Array.isArray(value)) {
            value.push(...args);
            value = value.length;
          } else if (prop.value === 'log') {
            value = callFn('print', args);
          } else {
            throw new Error(`SYNTAX_ERROR: Unsupported method .${prop.value}()`);
          }
        } else if (prop.value === 'length') {
          value = value?.length ?? 0;
        } else {
          throw new Error(`SYNTAX_ERROR: Unknown property .${prop.value}`);
        }
      } else {
        break;
      }
    }
    return value;
  }

  function parsePrimary() {
    const t = peek();
    if (!t) throw new Error('SYNTAX_ERROR: Unexpected end of expression');

    if (t.type === 'number' || t.type === 'string' || t.type === 'bool' || t.type === 'null') {
      consume();
      return t.value;
    }

    if (t.type === 'punct' && t.value === '[') {
      consume();
      const arr = [];
      while (peek() && peek().value !== ']') {
        arr.push(parseOr());
        if (peek()?.value === ',') consume();
      }
      if (peek()?.value !== ']') throw new Error('SYNTAX_ERROR: Missing closing "]"');
      consume();
      return arr;
    }

    if (t.type === 'punct' && t.value === '(') {
      consume();
      const val = parseOr();
      if (peek()?.value !== ')') throw new Error('SYNTAX_ERROR: Missing closing bracket ")"!');
      consume();
      return val;
    }

    if (t.type === 'ident') {
      consume();
      if (peek()?.type === 'punct' && peek().value === '(') {
        consume();
        const args = [];
        while (peek() && peek().value !== ')') {
          args.push(parseOr());
          if (peek()?.value === ',') consume();
        }
        if (peek()?.value !== ')') throw new Error('SYNTAX_ERROR: Missing closing bracket ")"!');
        consume();
        return callFn(t.value, args);
      }
      if (Object.prototype.hasOwnProperty.call(env, t.value)) {
        return env[t.value];
      }
      throw new Error(`NAME_ERROR: Unknown variable "${t.value}"`);
    }

    throw new Error(`SYNTAX_ERROR: Unexpected "${t.value}"`);
  }

  const res = parseOr();
  if (pos < tokens.length) {
    throw new Error(`SYNTAX_ERROR: Unexpected token "${tokens[pos].value}"`);
  }
  return res;
}

// ============================================================================
// PART 2: STRUCTURED BLOCK PARSER (handles Python-indent AND {}-brace blocks)
// ============================================================================

function parseStatements(rawCode) {
  const lines = getPreprocessedLines(rawCode);
  if (lines.length === 0) {
    return { ok: false, error: 'Add code instructions before running!', ast: [] };
  }

  const sourceJoined = lines.join('\n');
  const openParens = (sourceJoined.match(/\(/g) || []).length;
  const closeParens = (sourceJoined.match(/\)/g) || []).length;
  if (openParens !== closeParens) {
    return { ok: false, error: 'Missing closing bracket ")"!', ast: [] };
  }

  const root = [];
  const stack = [{ block: root, mode: 'root', indent: -1 }];

  for (let i = 0; i < lines.length; i += 1) {
    const rawLine = lines[i];
    const indent = rawLine.match(/^(\s*)/)[1].length;
    let stmt = rawLine.trim().replace(/;$/, '').trim();

    if (stmt === '}') {
      while (stack.length > 1 && stack[stack.length - 1].mode !== 'brace') {
        stack.pop();
      }
      if (stack.length <= 1) {
        return { ok: false, error: 'Extra closing "}" brace found!', ast: [] };
      }
      stack.pop();
      continue;
    }

    while (
      stack.length > 1 &&
      stack[stack.length - 1].mode === 'indent' &&
      indent <= stack[stack.length - 1].indent
    ) {
      stack.pop();
    }

    const currentBlock = stack[stack.length - 1].block;

    // Handle '} else {' or 'elif ...:' / 'else:'
    if (/^(\}\s*)?else\s+if\b/.test(stmt) || /^elif\b/.test(stmt)) {
      if (stmt.startsWith('}')) {
        while (stack.length > 1 && stack[stack.length - 1].mode !== 'brace') stack.pop();
        if (stack.length > 1) stack.pop();
        stmt = stmt.replace(/^\}\s*/, '');
      }
      const prev = stack[stack.length - 1].block[stack[stack.length - 1].block.length - 1];
      if (!prev || prev.type !== 'if') {
        return { ok: false, error: 'elif/else without matching if!', ast: [] };
      }
      const hasBrace = stmt.endsWith('{');
      const cond = stmt
        .replace(/^(elif|else\s+if)\s*/, '')
        .replace(/[:{]\s*$/, '')
        .trim();
      const branch = { cond, body: [] };
      prev.branches.push(branch);
      stack.push({
        block: branch.body,
        mode: hasBrace ? 'brace' : 'indent',
        indent,
      });
      continue;
    }

    if (/^(\}\s*)?else\s*[:{]$/.test(stmt)) {
      if (stmt.startsWith('}')) {
        while (stack.length > 1 && stack[stack.length - 1].mode !== 'brace') stack.pop();
        if (stack.length > 1) stack.pop();
      }
      const prev = stack[stack.length - 1].block[stack[stack.length - 1].block.length - 1];
      if (!prev || prev.type !== 'if') {
        return { ok: false, error: 'else without matching if!', ast: [] };
      }
      const hasBrace = stmt.endsWith('{');
      const branch = { cond: null, body: [] };
      prev.branches.push(branch);
      stack.push({
        block: branch.body,
        mode: hasBrace ? 'brace' : 'indent',
        indent,
      });
      continue;
    }

    // repeat(N) { ... } or repeat N { ... } or repeat(N):
    const repeatMatch = stmt.match(/^repeat\s*\(?\s*([^):{]+?)\s*\)?\s*[:{]$/);
    if (repeatMatch) {
      const hasBrace = stmt.endsWith('{');
      const node = { type: 'repeat', countExpr: repeatMatch[1].trim(), body: [] };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: hasBrace ? 'brace' : 'indent', indent });
      continue;
    }

    // Python def fn(): or JS function fn() { or Java typed fn: int power(int n) {
    const defMatch = stmt.match(
      /^(?:def|function|int|double|float|String|boolean|void)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*[:{]$/
    );
    if (defMatch) {
      const hasBrace = stmt.endsWith('{');
      const params = defMatch[2]
        .split(',')
        .map((p) => p.trim().split(/\s+/).pop())
        .filter(Boolean);
      const node = { type: 'func_def', name: defMatch[1], params, body: [] };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: hasBrace ? 'brace' : 'indent', indent });
      continue;
    }

    // for x in range(N): or for(let i = 0; i < N; i++) {
    const pyRangeMatch = stmt.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\(([^)]+)\)\s*[:{]$/);
    if (pyRangeMatch) {
      const hasBrace = stmt.endsWith('{');
      const node = {
        type: 'for_range',
        varName: pyRangeMatch[1],
        countExpr: pyRangeMatch[2].trim(),
        body: [],
      };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: hasBrace ? 'brace' : 'indent', indent });
      continue;
    }

    const jsForMatch = stmt.match(
      /^for\s*\(\s*(?:let|var|const|int)?\s*([a-zA-Z_]\w*)\s*=\s*(\d+)\s*;\s*\1\s*<\s*([^;]+)\s*;\s*\1\+\+\s*\)\s*\{$/
    );
    if (jsForMatch) {
      const node = {
        type: 'for_range',
        varName: jsForMatch[1],
        startExpr: jsForMatch[2],
        countExpr: jsForMatch[3].trim(),
        body: [],
      };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: 'brace', indent });
      continue;
    }

    // for x in items:
    const forEachMatch = stmt.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+?)\s*[:{]$/);
    if (forEachMatch) {
      const hasBrace = stmt.endsWith('{');
      const node = {
        type: 'for_each',
        varName: forEachMatch[1],
        iterExpr: forEachMatch[2].trim(),
        body: [],
      };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: hasBrace ? 'brace' : 'indent', indent });
      continue;
    }

    // if cond: or if (cond) {
    const ifMatch = stmt.match(/^if\s+(.+?)\s*[:{]$/);
    if (ifMatch) {
      const hasBrace = stmt.endsWith('{');
      const node = {
        type: 'if',
        branches: [{ cond: ifMatch[1].trim(), body: [] }],
      };
      currentBlock.push(node);
      stack.push({
        block: node.branches[0].body,
        mode: hasBrace ? 'brace' : 'indent',
        indent,
      });
      continue;
    }

    // while cond: or while (cond) {
    const whileMatch = stmt.match(/^while\s+(.+?)\s*[:{]$/);
    if (whileMatch) {
      const hasBrace = stmt.endsWith('{');
      const node = { type: 'while', cond: whileMatch[1].trim(), body: [] };
      currentBlock.push(node);
      stack.push({ block: node.body, mode: hasBrace ? 'brace' : 'indent', indent });
      continue;
    }

    // Handle inline brace like `repeat(3) { move_forward() }` on a single line
    const inlineRepeat = stmt.match(/^repeat\s*\(?\s*([^)]+?)\s*\)?\s*\{\s*([^}]+?)\s*\}$/);
    if (inlineRepeat) {
      const inner = parseStatements(inlineRepeat[2]);
      if (!inner.ok) return inner;
      currentBlock.push({
        type: 'repeat',
        countExpr: inlineRepeat[1].trim(),
        body: inner.ast,
      });
      continue;
    }

    // return expr
    if (stmt === 'return' || stmt.startsWith('return ')) {
      currentBlock.push({
        type: 'return',
        expr: stmt.replace(/^return\s*/, '').trim(),
      });
      continue;
    }

    // Compound assignment: x += 1, x -= 1, x++
    const compoundMatch = stmt.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
    if (compoundMatch) {
      currentBlock.push({
        type: 'compound',
        varName: compoundMatch[1],
        op: compoundMatch[2],
        expr: compoundMatch[3].trim(),
      });
      continue;
    }

    const incMatch = stmt.match(/^([a-zA-Z_]\w*)(\+\+|--)$/);
    if (incMatch) {
      currentBlock.push({
        type: 'compound',
        varName: incMatch[1],
        op: incMatch[2] === '++' ? '+=' : '-=',
        expr: '1',
      });
      continue;
    }

    // Map Java System.out.println / System.out.print to print() safely
    stmt = stmt.replace(/\bSystem\.out\.println\s*\(/g, 'print(').replace(/\bSystem\.out\.print\s*\(/g, 'print(');

    // Simple assignment: let/const/var/int/String x = ... or x = ...
    const assignMatch = stmt.match(/^(?:(?:let|const|var|int|double|float|String|boolean)\s+)?([a-zA-Z_]\w*)\s*=\s*([^=].*)$/);
    if (assignMatch) {
      currentBlock.push({
        type: 'assign',
        varName: assignMatch[1],
        expr: assignMatch[2].trim(),
      });
      continue;
    }

    // Expression / function call statement
    currentBlock.push({ type: 'expr', expr: stmt });
  }

  return { ok: true, ast: root };
}

// ============================================================================
// PART 3: SAFE LOGIC PROGRAM INTERPRETER (for Worlds 4–5)
// ============================================================================

export function runBeginnerProgram(rawCode, presetVars = {}, extraFunctions = {}) {
  if (/\b(window|document|fetch|eval|Function|globalThis|localStorage)\b/.test(rawCode || '')) {
    return {
      ok: false,
      error: 'Keep your code simple with variables, loops, functions, and print().',
      outputs: [],
    };
  }

  const parsed = parseStatements(rawCode);
  if (!parsed.ok) {
    return { ok: false, error: parsed.error, outputs: [] };
  }

  const env = {};
  const presetApplied = new Set();
  for (const [k, v] of Object.entries(presetVars)) {
    env[k] = Array.isArray(v) ? [...v] : v;
  }

  const funcs = {};
  const outputs = [];
  let steps = 0;

  const bump = () => {
    steps += 1;
    if (steps > MAX_EXEC_STEPS) {
      throw new Error('INFINITE_LOOP');
    }
  };

  function callFn(name, args) {
    if (name === 'print' || name === 'log') {
      outputs.push(args.map((a) => (Array.isArray(a) ? JSON.stringify(a) : String(a))).join(' '));
      return null;
    }
    if (name === 'len') {
      return args[0]?.length ?? 0;
    }
    if (name === 'sorted' && Array.isArray(args[0])) {
      return [...args[0]].sort((a, b) => a - b);
    }
    if (name === 'min' && Array.isArray(args[0])) {
      return Math.min(...args[0]);
    }
    if (name === 'max' && Array.isArray(args[0])) {
      return Math.max(...args[0]);
    }
    if (Object.prototype.hasOwnProperty.call(extraFunctions, name)) {
      return extraFunctions[name](...args);
    }
    if (Object.prototype.hasOwnProperty.call(funcs, name)) {
      const fn = funcs[name];
      const saved = {};
      fn.params.forEach((p, idx) => {
        if (Object.prototype.hasOwnProperty.call(env, p)) saved[p] = env[p];
        env[p] = args[idx];
      });
      const result = execBlock(fn.body);
      fn.params.forEach((p) => {
        if (Object.prototype.hasOwnProperty.call(saved, p)) env[p] = saved[p];
        else delete env[p];
      });
      return result?.returned ? result.value : null;
    }
    throw new Error(`NAME_ERROR: Unknown function "${name}()"`);
  }

  function execBlock(stmts) {
    for (const node of stmts) {
      bump();
      if (node.type === 'func_def') {
        funcs[node.name] = node;
      } else if (node.type === 'assign') {
        if (
          Object.prototype.hasOwnProperty.call(presetVars, node.varName) &&
          stmts === parsed.ast &&
          !presetApplied.has(node.varName)
        ) {
          presetApplied.add(node.varName);
          env[node.varName] = Array.isArray(presetVars[node.varName])
            ? [...presetVars[node.varName]]
            : presetVars[node.varName];
        } else {
          env[node.varName] = evalExpression(node.expr, env, callFn);
        }
      } else if (node.type === 'compound') {
        const cur = env[node.varName] ?? 0;
        const rhs = evalExpression(node.expr, env, callFn);
        if (node.op === '+=') env[node.varName] = cur + rhs;
        else if (node.op === '-=') env[node.varName] = cur - rhs;
        else if (node.op === '*=') env[node.varName] = cur * rhs;
      } else if (node.type === 'expr') {
        evalExpression(node.expr, env, callFn);
      } else if (node.type === 'return') {
        const value = node.expr ? evalExpression(node.expr, env, callFn) : null;
        return { returned: true, value };
      } else if (node.type === 'if') {
        for (const branch of node.branches) {
          if (branch.cond === null || evalExpression(branch.cond, env, callFn)) {
            const r = execBlock(branch.body);
            if (r?.returned) return r;
            break;
          }
        }
      } else if (node.type === 'repeat') {
        const n = Number(evalExpression(node.countExpr, env, callFn));
        if (Number.isNaN(n) || n < 0 || n > 100) {
          throw new Error('SYNTAX_ERROR: repeat count must be between 0 and 100');
        }
        for (let k = 0; k < n; k += 1) {
          bump();
          const r = execBlock(node.body);
          if (r?.returned) return r;
        }
      } else if (node.type === 'for_range') {
        const start = node.startExpr ? Number(evalExpression(node.startExpr, env, callFn)) : 0;
        const end = Number(evalExpression(node.countExpr, env, callFn));
        for (let k = start; k < end; k += 1) {
          bump();
          env[node.varName] = k;
          const r = execBlock(node.body);
          if (r?.returned) return r;
        }
      } else if (node.type === 'for_each') {
        const list = evalExpression(node.iterExpr, env, callFn);
        if (!Array.isArray(list)) {
          throw new Error(`TYPE_ERROR: "${node.iterExpr}" is not a list`);
        }
        for (const item of list) {
          bump();
          env[node.varName] = item;
          const r = execBlock(node.body);
          if (r?.returned) return r;
        }
      } else if (node.type === 'while') {
        while (evalExpression(node.cond, env, callFn)) {
          bump();
          const r = execBlock(node.body);
          if (r?.returned) return r;
        }
      }
    }
    return null;
  }

  try {
    execBlock(parsed.ast);
    return { ok: true, outputs, env };
  } catch (err) {
    const msg = String(err?.message || '');
    if (msg.includes('INFINITE_LOOP')) {
      return { ok: false, error: 'Oops! That loop never stops! Check your condition.', outputs: [] };
    }
    if (msg.startsWith('NAME_ERROR:')) {
      return { ok: false, error: msg.replace('NAME_ERROR: ', ''), outputs: [] };
    }
    if (msg.startsWith('SYNTAX_ERROR:')) {
      return { ok: false, error: msg.replace('SYNTAX_ERROR: ', ''), outputs: [] };
    }
    return { ok: false, error: 'Check your syntax, variable names, and brackets!', outputs: [] };
  }
}

// ============================================================================
// PART 4: PIP 2D BOARD COMMAND SIMULATOR (Worlds 1–3 & interactive steps)
// ============================================================================

const PIP_COMMAND_ALIASES = {
  move_forward: 'move_forward',
  moveForward: 'move_forward',
  forward: 'move_forward',
  move_backward: 'move_backward',
  moveBackward: 'move_backward',
  turn_left: 'turn_left',
  turnLeft: 'turn_left',
  turn_right: 'turn_right',
  turnRight: 'turn_right',
  jump: 'jump',
  collect: 'collect',
  collect_star: 'collect',
  collect_flower: 'collect',
  collect_gem: 'collect',
};

/**
 * Safely simulates user code against a Pip 2D grid level and captures every
 * movement/action frame in `trace` so Pip animates faithfully even on failure.
 */
export function simulatePipChallenge(rawCode, level) {
  const board = level?.board;
  if (!board) {
    return { ok: false, passed: false, trace: [], feedback: 'Level board missing!' };
  }

  const parsed = parseStatements(rawCode);
  if (!parsed.ok) {
    return {
      ok: false,
      passed: false,
      trace: [
        {
          r: board.start.r,
          c: board.start.c,
          dir: board.start.dir,
          action: 'idle',
          collected: [],
          bonked: false,
        },
      ],
      feedback: parsed.error,
    };
  }

  const obstacleSet = new Set((board.obstacles || []).map((o) => `${o.r},${o.c}`));
  const collectibleMap = new Map(
    (board.collectibles || []).map((item) => [`${item.r},${item.c}`, item])
  );
  const pathTileSet = board.tiles
    ? new Set(board.tiles.map(([r, c]) => `${r},${c}`))
    : null;

  let r = board.start.r;
  let c = board.start.c;
  let dir = board.start.dir || 'E';
  const collected = new Set();
  let bonked = false;
  let failReason = '';
  const commandsRun = [];
  let usedLoop = false;
  let definedFunctions = 0;
  let functionCalls = 0;

  const trace = [
    {
      r,
      c,
      dir,
      action: 'start',
      collected: [],
      bonked: false,
    },
  ];

  const isBlocked = (nr, nc) => {
    if (nr < 0 || nr >= board.rows || nc < 0 || nc >= board.cols) return true;
    if (obstacleSet.has(`${nr},${nc}`)) return true;
    if (pathTileSet && !pathTileSet.has(`${nr},${nc}`)) return true;
    return false;
  };

  const pushFrame = (action, extra = {}) => {
    trace.push({
      r,
      c,
      dir,
      action,
      collected: [...collected],
      bonked,
      ...extra,
    });
  };

  const atGoal = () => r === board.goal.r && c === board.goal.c;

  const env = {};
  const userFuncs = {
    // Helpful predefined helper if level provides preset functions or for beginners
    step_twice: {
      params: [],
      body: [
        { type: 'expr', expr: 'move_forward()' },
        { type: 'expr', expr: 'move_forward()' },
      ],
    },
  };
  let ops = 0;

  function performCommand(cmd) {
    if (bonked) return;
    ops += 1;
    if (ops > 120) {
      throw new Error('INFINITE_LOOP');
    }
    commandsRun.push(cmd);

    if (cmd === 'turn_left') {
      const idx = DIR_ORDER.indexOf(dir);
      dir = DIR_ORDER[(idx + 3) % 4];
      pushFrame('turn_left');
      return;
    }

    if (cmd === 'turn_right') {
      const idx = DIR_ORDER.indexOf(dir);
      dir = DIR_ORDER[(idx + 1) % 4];
      pushFrame('turn_right');
      return;
    }

    if (cmd === 'collect') {
      const key = `${r},${c}`;
      if (collectibleMap.has(key) && !collected.has(key)) {
        collected.add(key);
        pushFrame('collect');
      } else {
        pushFrame('collect_empty');
      }
      return;
    }

    if (cmd === 'jump') {
      // Jump leaps cleanly 1 tile ahead over puddles/rocks or 1 tile forward onto safe tile
      const delta = DIR_DELTA[dir];
      const oneR = r + delta.dr;
      const oneC = c + delta.dc;
      const twoR = r + delta.dr * 2;
      const twoC = c + delta.dc * 2;

      if (obstacleSet.has(`${oneR},${oneC}`) && !isBlocked(twoR, twoC)) {
        r = twoR;
        c = twoC;
        pushFrame('jump', { jumped: true });
      } else if (!isBlocked(oneR, oneC)) {
        r = oneR;
        c = oneC;
        pushFrame('jump', { jumped: true });
      } else {
        bonked = true;
        failReason = 'Oops! Pip cannot jump outside the safe path!';
        pushFrame('bonk');
      }
      return;
    }

    if (cmd === 'move_forward' || cmd === 'move_backward') {
      const sign = cmd === 'move_forward' ? 1 : -1;
      const delta = DIR_DELTA[dir];
      const nr = r + delta.dr * sign;
      const nc = c + delta.dc * sign;

      if (isBlocked(nr, nc)) {
        bonked = true;
        failReason = obstacleSet.has(`${nr},${nc}`)
          ? 'Careful! There is an obstacle in front of Pip — try turning or jumping!'
          : 'Careful! Pip stepped off the path!';
        pushFrame('bonk');
        return;
      }

      r = nr;
      c = nc;
      pushFrame(cmd);
    }
  }

  function callPipFn(name, args) {
    if (name === 'at_goal') return atGoal();
    if (name === 'path_ahead') {
      const delta = DIR_DELTA[dir];
      return !isBlocked(r + delta.dr, c + delta.dc);
    }
    if (Object.prototype.hasOwnProperty.call(PIP_COMMAND_ALIASES, name)) {
      performCommand(PIP_COMMAND_ALIASES[name]);
      return null;
    }
    if (Object.prototype.hasOwnProperty.call(userFuncs, name)) {
      functionCalls += 1;
      const fn = userFuncs[name];
      runAstBlock(fn.body);
      return null;
    }
    throw new Error(`NAME_ERROR: Unknown command "${name}()"`);
  }

  function runAstBlock(stmts) {
    for (const node of stmts) {
      if (bonked) break;
      ops += 1;
      if (ops > 150) throw new Error('INFINITE_LOOP');

      if (node.type === 'func_def') {
        definedFunctions += 1;
        userFuncs[node.name] = node;
      } else if (node.type === 'assign') {
        env[node.varName] = evalExpression(node.expr, env, callPipFn);
      } else if (node.type === 'compound') {
        const cur = env[node.varName] ?? 0;
        const rhs = evalExpression(node.expr, env, callPipFn);
        env[node.varName] = node.op === '+=' ? cur + rhs : cur - rhs;
      } else if (node.type === 'expr') {
        evalExpression(node.expr, env, callPipFn);
      } else if (node.type === 'if') {
        for (const branch of node.branches) {
          if (branch.cond === null || evalExpression(branch.cond, env, callPipFn)) {
            runAstBlock(branch.body);
            break;
          }
        }
      } else if (node.type === 'repeat') {
        usedLoop = true;
        const count = Number(evalExpression(node.countExpr, env, callFnProxy));
        if (Number.isNaN(count) || count < 0 || count > 40) {
          throw new Error('SYNTAX_ERROR: repeat count should be 1 to 40');
        }
        for (let k = 0; k < count; k += 1) {
          if (bonked) break;
          runAstBlock(node.body);
        }
      } else if (node.type === 'for_range') {
        usedLoop = true;
        const start = node.startExpr ? Number(evalExpression(node.startExpr, env, callFnProxy)) : 0;
        const end = Number(evalExpression(node.countExpr, env, callFnProxy));
        if (Number.isNaN(end) || end - start > 40) {
          throw new Error('SYNTAX_ERROR: Loop range is too large');
        }
        for (let k = start; k < end; k += 1) {
          if (bonked) break;
          env[node.varName] = k;
          runAstBlock(node.body);
        }
      } else if (node.type === 'while') {
        usedLoop = true;
        let guard = 0;
        while (!bonked && evalExpression(node.cond, env, callPipFn)) {
          guard += 1;
          if (guard > 40) throw new Error('INFINITE_LOOP');
          runAstBlock(node.body);
        }
      }
    }
  }

  const callFnProxy = (name, args) => callPipFn(name, args);

  try {
    runAstBlock(parsed.ast);
  } catch (err) {
    const msg = String(err?.message || '');
    return {
      ok: false,
      passed: false,
      trace,
      commandsRun,
      feedback: msg.includes('INFINITE_LOOP')
        ? 'Oops! That loop kept running forever!'
        : msg.replace(/^(NAME_ERROR|SYNTAX_ERROR):\s*/, ''),
    };
  }

  const reachedGoal = atGoal();
  const requiredCollectCount = board.collectibles?.length || 0;
  const collectedAll = collected.size >= requiredCollectCount;

  if (!bonked && !reachedGoal) {
    failReason = 'Pip did not reach the goal flag yet — add or adjust your steps!';
  } else if (!bonked && !collectedAll) {
    failReason =
      requiredCollectCount > 1
        ? `Collect all ${requiredCollectCount} glowing stars with collect() on the way!`
        : 'Remember to use collect() when Pip stands on the star!';
  } else if (!bonked && level.requireLoop && !usedLoop) {
    failReason = 'Great path! Now solve it cleanly using a loop (for or repeat)! 🔄';
  } else if (!bonked && level.requireFunction && (definedFunctions === 0 || functionCalls === 0)) {
    failReason = 'Nice moves! Define your own function with def and call it to pass! ✨';
  } else if (!bonked && level.expectedMinCalls && functionCalls < level.expectedMinCalls) {
    failReason = `Call your reusable function at least ${level.expectedMinCalls} times! ✨`;
  }

  const passed =
    !bonked &&
    reachedGoal &&
    collectedAll &&
    (!level.requireLoop || usedLoop) &&
    (!level.requireFunction || (definedFunctions > 0 && functionCalls > 0)) &&
    (!level.expectedMinCalls || functionCalls >= level.expectedMinCalls);

  return {
    ok: true,
    passed,
    trace,
    commandsRun,
    finalState: { r, c, dir, collectedCount: collected.size, totalCollectibles: requiredCollectCount },
    feedback: passed ? 'Pip reached the goal!' : failReason,
  };
}
