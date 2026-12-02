const path = require('path');
const { spawnSync } = require('child_process');
const {
  addition: add,
  subtraction: subtract,
  multiplication: multiply,
  division: divide,
  modulo,
  power,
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

describe('modulo', () => {
  test('10 % 3 = 1', () => expect(modulo(10, 3)).toBe(1));
  test('divisão exata resulta em zero', () => expect(modulo(9, 3)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo mantém o sinal do dividendo', () => expect(modulo(-7, 3)).toBe(-1));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('divisão por zero');
  });
});

describe('power', () => {
  test('2 ^ 10 = 1024', () => expect(power(2, 10)).toBe(1024));
  test('expoente zero = 1', () => expect(power(7, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('base negativa com expoente par', () => expect(power(-3, 2)).toBe(9));
  test('base negativa com expoente ímpar', () => expect(power(-2, 3)).toBe(-8));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBeCloseTo(3));
});

describe('squareRoot', () => {
  test('raiz de 16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('raiz de zero = 0', () => expect(squareRoot(0)).toBe(0));
  test('raiz de decimal', () => expect(squareRoot(0.25)).toBeCloseTo(0.5));
  test('raiz de número negativo lança erro', () => {
    expect(() => squareRoot(-4)).toThrow('número negativo');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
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

  test('operando inválido retorna erro', () => {
    const r = run('add', '1', 'abc');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/números válidos/);
  });

  test('operando vazio retorna erro', () => {
    expect(run('add', '1', '').status).toBe(1);
  });

  test('operação desconhecida retorna uso', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toMatch(/Uso:/);
  });

  test('argumentos faltando retorna uso', () => {
    expect(run('add', '1').status).toBe(1);
  });
});
