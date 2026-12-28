---
title: Invoices entered without typing
summary: Pulls the supplier, dates and totals out of PDF invoices and checks them before they reach accounting.
kind: AI automation
order: 2
visual: invoice
tools: [Python, Claude API, FastAPI, Docker]
sample: true
---

## The problem

Supplier invoices arrive as PDFs in different layouts. Someone retypes each one into the accounting system, and small mistakes only surface at the end of the month.

## What I built

A service that watches a shared mailbox, extracts the important fields from each invoice and compares them with the purchase order. Matching invoices are queued for payment approval. The rest go to a review screen with the difference highlighted.

## Key decisions

- **Totals are checked with ordinary code.** The AI reads the document, and plain arithmetic confirms the numbers add up.
- **Mismatches stop the process.** An invoice that differs from its purchase order always goes to a person.
- **Duplicates are caught early.** Supplier and invoice number are compared before anything is saved.

## The result

Add your measured result here, such as minutes per invoice before and after, or the number of errors caught.
