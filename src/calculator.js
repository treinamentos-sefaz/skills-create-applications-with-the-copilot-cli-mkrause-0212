#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - add       (adição)        a + b
 *   - subtract  (subtração)     a - b
 *   - multiply  (multiplicação) a * b
 *   - divide    (divisão)       a / b (erro em divisão por zero)
 *   - mod       (módulo)        a % b (erro em divisão por zero)
 *   - pow       (potenciação)   a ** b
 *   - sqrt      (raiz quadrada) √a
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

// Módulo (lança erro se o divisor for zero)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Erro: módulo por zero não é permitido.');
  }
  return a % b;
}

// Potenciação
function exponentiation(a, b) {
  const result = a ** b;
  if (!Number.isFinite(result)) {
    throw new Error('Erro: a potenciação deve produzir um número real finito.');
  }
  return result;
}

// Raiz quadrada
function squareRoot(a) {
  if (a < 0) {
    throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(a);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
  mod: modulo,
  pow: exponentiation,
  sqrt: squareRoot,
};

function main(args) {
  const [operation, rawA, rawB] = args;

  if (!Object.hasOwn(operations, operation) || args.length !== (operation === 'sqrt' ? 2 : 3)) {
    console.error(
      'Uso: node src/calculator.js <add|subtract|multiply|divide|mod|pow> <número1> <número2>\n' +
      '     node src/calculator.js sqrt <número>'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = operation === 'sqrt' ? undefined : Number(rawB);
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

module.exports = { addition, subtraction, multiplication, division, modulo, exponentiation, squareRoot };
