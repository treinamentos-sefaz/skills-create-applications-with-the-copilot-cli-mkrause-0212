#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (adição)        a + b
 *   - subtract  (subtração)     a - b
 *   - multiply  (multiplicação) a * b
 *   - divide    (divisão)       a / b (erro em divisão por zero)
 *   - modulo    (resto)        a % b (erro em divisão por zero)
 *   - power     (potência)     a elevado a b
 *   - sqrt      (raiz quadrada) raiz quadrada de a
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 *      node src/calculator.js sqrt <número>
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

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Erro: divisão por zero não é permitida.');
  }
  return a % b;
}

function power(base, exponent) {
  if (base === 0 && exponent < 0) {
    throw new Error('Erro: zero não pode ser elevado a um expoente negativo.');
  }
  const result = Math.pow(base, exponent);
  if (Number.isNaN(result)) {
    throw new Error('Erro: potência não definida para estes operandos.');
  }
  return result;
}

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
  modulo,
  power,
  sqrt: squareRoot,
};

function main(args) {
  const [operation, rawA, rawB] = args;

  if (!Object.prototype.hasOwnProperty.call(operations, operation) ||
      args.length !== (operation === 'sqrt' ? 2 : 3)) {
    console.error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <número1> <número2>\n' +
      '     node src/calculator.js sqrt <número>'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || Number.isNaN(a) ||
      (operation !== 'sqrt' && (rawB.trim() === '' || Number.isNaN(b)))) {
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
