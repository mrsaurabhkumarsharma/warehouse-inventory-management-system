# Warehouse Inventory Management System

A multi-warehouse stock system built for **Abhaya International**. Staff log purchases, sales, returns and transfers through a web entry form, and every movement updates live stock by warehouse, SKU and batch automatically. Version 23.6 is in daily use.

> The source code is not public. This repository documents how the system works. A live walkthrough is available on request.

## The problem

Stock across several warehouses was tracked in separate spreadsheets. Counts drifted, transfers between warehouses went missing in transit, and nobody had a current view of stock.

## What I built

| Module | What it does |
|---|---|
| Live master stock | Tracks every item by warehouse, SKU and batch, so stock is always current without manual counts |
| Purchase and sales logs | Every inbound and outbound entry, including returns, freight and invoice details, is recorded from the web form |
| Damage tracking | One entry moves items from fresh to damaged stock and updates the totals |
| Inter-warehouse transfers | A transfer stays pending until the receiving warehouse confirms it, so nothing goes missing in transit |
| Admin dashboard | Web dashboard with zone-based access for each warehouse |
| Help tickets | Built-in form for staff to raise issues |

## How it works

```
Web entry form  ->  Google Apps Script  ->  Ledger (every movement)
                                         ->  Master stock (warehouse x SKU x batch)
                                         ->  Transfers (pending until confirmed)
                                         ->  Dashboard (stock, low stock, recent activity)
```

## Tech stack

Google Apps Script, Google Sheets, HTML, CSS, JavaScript, Apps Script web app with role-based access

## My role

I designed the data model, built the entry form, the stock logic and the dashboards, and rolled it out to warehouse staff.

## Author

**Saurabh Kumar Sharma**, Automation Specialist  
[Portfolio](https://mrsaurabhkumarsharma.github.io) · [LinkedIn](https://www.linkedin.com/in/saurabh-sharma-7aa432416) · mrsaurabhkumarsharma@gmail.com
