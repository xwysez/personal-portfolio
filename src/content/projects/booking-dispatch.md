---
title: One schedule for the whole field team
tagline: One schedule, zero double bookings
summary: A booking and dispatch app that replaces a shared spreadsheet and a busy group chat.
points:
  - Drag and drop weekly planning
  - Customers only see open slots
  - Phone view made for the field
kind: Web app
role: Full-stack development
client: A home services company
order: 3
color: '#a8d3f0'
placeholder: schedule
tools: [React, TypeScript, Node.js, PostgreSQL]
sample: true
---

## The problem

A home services company plans its jobs in a spreadsheet and confirms them in a group chat. Two people can book the same slot, and technicians are often unsure which version is current.

## What I built

A web app with a shared weekly schedule. Office staff drag jobs onto a technician, customers choose from the slots that are really open, and technicians see their day on a phone.

## Key decisions

- **The database prevents double booking.** The rule holds even when two people save at the same moment.
- **The phone view came first.** Technicians use it outdoors and one-handed, so it shows only the next job and its address.
- **The old spreadsheet could be imported.** The team switched over without retyping its history.

## The result

Add your measured result here, such as double bookings per month before and after, or time spent planning each week.
