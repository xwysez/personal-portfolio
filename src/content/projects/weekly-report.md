---
title: The report that writes itself
tagline: Monday numbers, ready before coffee
summary: Gathers figures from several tools every week and turns them into a short report with a chart.
points:
  - Runs on a schedule
  - Explains what changed since last week
  - Flags missing data instead of guessing
kind: AI automation
role: Solo project
order: 5
color: '#a9dcc3'
placeholder: chart
tools: [Python, Claude API, Docker]
sample: true
---

## The problem

Putting together a weekly report means opening four tools, copying numbers and writing the same summary again.

## What I built

A scheduled job that collects the figures, calculates the changes and asks the AI to describe them in plain language. The finished report arrives by email.

## Key decisions

- **Code does the maths.** The AI only describes numbers that were already calculated.
- **Gaps are shown.** If a source is down, the report says so.

## The result

Add your measured result here, such as time saved each week.
