/**
 * Multi-warehouse inventory on Google Sheets - DEMO.
 * Sheet "Movements": date, warehouse, sku, batch, qty (positive = in, negative = out).
 * Sheet "Stock" is rebuilt from the movements: live stock by warehouse, SKU and batch.
 * Warehouse and SKU names in the sample data are made up.
 */
function computeStock(movements) {
  var stock = {};
  movements.forEach(function (m) {
    var key = [m.warehouse, m.sku, m.batch].join('|');
    stock[key] = (stock[key] || 0) + Number(m.qty);
    if (stock[key] < 0) {
      throw new Error('Negative stock for ' + key);
    }
  });
  return Object.keys(stock).sort().map(function (k) {
    var p = k.split('|');
    return { warehouse: p[0], sku: p[1], batch: p[2], qty: stock[k] };
  });
}

function lowStock(stockRows, minQty) {
  return stockRows.filter(function (r) { return r.qty < minQty; });
}

function refreshStock() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = ss.getSheetByName('Movements').getDataRange().getValues().slice(1);
  var movements = data.map(function (r) {
    return { warehouse: r[1], sku: r[2], batch: r[3], qty: r[4] };
  });
  var rows = computeStock(movements);
  var out = ss.getSheetByName('Stock');
  out.clearContents();
  out.appendRow(['warehouse', 'sku', 'batch', 'qty']);
  rows.forEach(function (r) { out.appendRow([r.warehouse, r.sku, r.batch, r.qty]); });
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Inventory').addItem('Refresh stock', 'refreshStock').addToUi();
}

if (typeof module !== 'undefined') { module.exports = { computeStock: computeStock, lowStock: lowStock }; }
