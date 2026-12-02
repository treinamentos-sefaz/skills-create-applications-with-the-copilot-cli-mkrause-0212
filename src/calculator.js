#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (adição)        a + b
 *   - subtract  (subtração)     a - b
 *   - multiply  (multiplicação) a * b
 *   - divide    (divisão)       a / b (erro em divisão por zero)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3  -> 5
 */

// Adição
function addition(a, b) {
  return a + b;
}

// Subtração
function subtraction(a, b) {
  return a - b;
}

// Multiplicação
function multiplication(a, b) {
  return a * b;
}

// Divisão (lança erro se o divisor for zero)
function division(a, b) {
  if (b === 0) {
    throw new Error('Erro: divisão por zero não é permitida.');
  }
  return a / b;
}

// Resto da divisão (lança erro se o divisor for zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Erro: divisão por zero não é permitida.');
  }
  return a % b;
}

// Potência: base elevada a exponent
function power(base, exponent) {
  return base ** exponent;
}

// Raiz quadrada (lança erro para números negativos)
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
};

function main(args) {
  const [operation, rawA, rawB] = args;

  if (args.length !== 3 || !operations[operation]) {
    console.error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    process.exit(1);
  }

  try {
    console.log(operations[operation](a, b));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
