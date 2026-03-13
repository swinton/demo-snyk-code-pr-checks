const { Parser } = require('expr-eval-fork');

const expression = process.argv.slice(2).join(' ').trim();
if (!expression) {
  console.error('Usage: node cli.js <math expression>');
  process.exit(1);
}

try {
  const parser = new Parser();
  const result = parser.evaluate(expression);
  console.log(result);
} catch (err) {
  console.error(`Error: Unable to evaluate "${expression}". ${err.message}`);
  process.exit(1);
}
