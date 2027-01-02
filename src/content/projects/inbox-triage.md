---
title: Support inbox that sorts itself
tagline: The inbox that sorts itself
summary: Reads each customer email, finds the order it refers to and drafts a reply for a person to approve.
points:
  - Labels every message by topic and urgency
  - Looks up the matching order
  - Drafts a reply for a person to approve
kind: AI automation
role: Design, build and testing
client: An online shop
order: 1
color: '#ff9d73'
placeholder: inbox
tools: [Claude API, n8n, Node.js, PostgreSQL]
sample: true
---

## The problem

A small online shop answers every email by hand. Refunds, delivery questions and sales leads all land in one inbox, and urgent messages wait behind routine ones.

## What I built

A workflow that reads each new message, labels it by topic and urgency, and looks up the matching order. It then writes a draft reply using the shop's own policies. Nothing is sent until someone on the team approves it.

## Key decisions

- **A person approves every reply.** Refunds involve money, so the AI prepares the answer and never sends it alone.
- **Uncertain messages are flagged.** When the system can't match an order, it says so and hands the email over.
- **Every step is logged.** The team can see what the AI read and why it chose a label.

## The result

Add your measured result here, such as response time before and after, or hours saved each week. If you have no numbers yet, describe what changed for the people using it.
