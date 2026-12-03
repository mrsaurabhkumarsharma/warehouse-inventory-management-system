# Warehouse Inventory Management System

Multi-warehouse stock on Google Apps Script and Sheets: live quantity by warehouse, SKU and batch, built from a simple movements log.

> **Demo project.** Written from scratch with made-up warehouses, SKUs and quantities (`sample_movements.csv`). It shows the design and is not a copy of any production system.

## How it works
- Every stock in or out is one row in the `Movements` sheet (positive = in, negative = out).
- `refreshStock()` recomputes the `Stock` sheet from all movements and rejects negative stock.
- `lowStock()` returns rows below a minimum quantity, ready to feed an alert.

## Setup
1. New Google Sheet with tabs `Movements` (header: date, warehouse, sku, batch, qty) and `Stock`.
2. Paste `Code.gs` into Extensions > Apps Script, reload the sheet, use the Inventory > Refresh stock menu.

## Test
```
node tests/test.js
```
