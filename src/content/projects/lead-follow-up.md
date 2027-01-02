---
title: Every new lead answered
tagline: No enquiry waits until Monday
summary: Picks up website enquiries, sorts them by need and prepares a personal reply with open meeting times.
points:
  - Collects leads from every form
  - Suggests times from the real calendar
  - Reminds the team when nobody has replied
kind: AI automation
role: Workflow design and build
client: A group of clinics
order: 4
color: '#f7a8c4'
placeholder: board
tools: [n8n, Claude API, PostgreSQL]
sample: true
---

## The problem

Enquiries arrive through three website forms and wait until someone has time. By then, some people have already booked elsewhere.

## What I built

A workflow that gathers every enquiry in one place, works out what the person needs and drafts a reply with open times. Staff approve it, and the system follows up if there is no answer.

## Key decisions

- **Times come from the calendar, never from the AI.** A made-up appointment would be worse than a slow reply.
- **Follow-ups stop as soon as someone answers.** Nobody gets a reminder about a conversation they are already having.

## The result

Add your measured result here, such as reply time before and after.
