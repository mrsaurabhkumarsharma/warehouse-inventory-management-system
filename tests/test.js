const assert = require('assert');
const { computeStock, lowStock } = require('../Code.gs');
const rows = computeStock([
  { warehouse: 'WH-North', sku: 'SKU-100', batch: 'B001', qty: 500 },
  { warehouse: 'WH-North', sku: 'SKU-100', batch: 'B001', qty: -120 },
  { warehouse: 'WH-South', sku: 'SKU-100', batch: 'B001', qty: 10 },
]);
assert.strictEqual(rows.find(r => r.warehouse === 'WH-North').qty, 380);
assert.strictEqual(lowStock(rows, 50).length, 1);
assert.throws(() => computeStock([{ warehouse: 'W', sku: 'S', batch: 'B', qty: -1 }]));
console.log('ok');
