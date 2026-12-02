const path = require('path');
const { spawnSync } = require('child_process');
const {
  addition: add,
  subtraction: subtract,
  multiplication: multiply,
  division: divide,
  modulo,
  exponentiation,
  squareRoot,
} = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('positivo + negativo', () => expect(add(5, -8)).toBe(-3));
  test('zero é elemento neutro', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('0.1 + 0.2 aproximado', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('subtrair negativo', () => expect(subtract(5, -3)).toBe(8));
  test('subtrair zero', () => expect(subtract(9, 0)).toBe(9));
  test('decimais', () => expect(subtract(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('negativo * negativo = positivo', () => expect(multiply(-3, -4)).toBe(12));
  test('positivo * negativo = negativo', () => expect(multiply(3, -4)).toBe(-12));
  test('multiplicar por zero', () => expect(multiply(123, 0)).toBe(0));
  test('multiplicar por um', () => expect(multiply(8, 1)).toBe(8));
  test('decimais', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBe(0.25));
  test('negativos', () => expect(divide(-10, 2)).toBe(-5));
  test('negativo / negativo = positivo', () => expect(divide(-10, -2)).toBe(5));
  test('zero dividido por número', () => expect(divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => divide(5, 0)).toThrow('divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => divide(0, 0)).toThrow('divisão por zero');
  });
});

describe('mod', () => {
  test('resto da divisão', () => expect(modulo(10, 3)).toBe(1));
  test('resto negativo', () => expect(modulo(-10, 3)).toBe(-1));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(10, 0)).toThrow('módulo por zero');
    expect(() => modulo(0, -0)).toThrow('módulo por zero');
  });
});

describe('pow', () => {
  test('potência inteira', () => expect(exponentiation(2, 3)).toBe(8));
  test('expoente negativo', () => expect(exponentiation(2, -2)).toBe(0.25));
  test('base negativa e expoente fracionário lança erro', () => {
    expect(() => exponentiation(-1, 0.5)).toThrow('número real finito');
  });
  test('resultado infinito lança erro', () => {
    expect(() => exponentiation(0, -1)).toThrow('número real finito');
    expect(() => exponentiation(10, 1000)).toThrow('número real finito');
  });
});

describe('sqrt', () => {
  test('raiz quadrada', () => expect(squareRoot(9)).toBe(3));
  test('raiz de zero', () => expect(squareRoot(0)).toBe(0));
  test('raiz de número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('raiz quadrada de número negativo');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['mod', '10', '3'], '1'],
    [['pow', '2', '3'], '8'],
    [['sqrt', '9'], '3'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/divisão por zero/);
  });

  test.each([
    [['mod', '1', '0'], /módulo por zero/],
    [['pow', '-1', '0.5'], /número real finito/],
    [['pow', '0', '-1'], /número real finito/],
    [['sqrt', '-1'], /raiz quadrada de número negativo/],
  ])('%j retorna erro', (args, message) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(message);
  });

  test('operando inválido retorna erro', () => {
    const r = run('add', '1', 'abc');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/números válidos/);
  });

  test('operando vazio retorna erro', () => {
    expect(run('add', '1', '').status).toBe(1);
  });

  test('operação desconhecida retorna uso', () => {
    const r = run('unknown', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Uso:/);
    expect(run('toString', '2', '3').status).toBe(1);
  });

  test('argumentos faltando retorna uso', () => {
    expect(run('add', '1').status).toBe(1);
    expect(run('sqrt').status).toBe(1);
    expect(run('sqrt', '9', '2').status).toBe(1);
  });

  test('operando inválido da raiz retorna erro', () => {
    expect(run('sqrt', 'abc').status).toBe(1);
    expect(run('sqrt', '').status).toBe(1);
  });
});
