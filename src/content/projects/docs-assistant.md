---
title: Answers from your own documents
tagline: Ask the handbook anything
summary: A chat assistant that answers questions from a set of documents and shows where each answer came from.
points:
  - Links every answer to its source
  - Says when it doesn’t know
  - Updates when a document changes
kind: Web app
role: Solo project
order: 6
color: '#c9bcf2'
placeholder: chat
tools: [TypeScript, React, Claude API, PostgreSQL]
sample: true
---

## The problem

The answer is in the handbook, but nobody can find it, so the same questions keep going to the same person.

## What I built

A web app where people ask in their own words. It finds the relevant passages, answers from those alone and links to the page.

## Key decisions

- **No source, no answer.** When nothing relevant turns up, the assistant says so.
- **Access follows the document.** People only get answers from files they are allowed to open.

## The result

Add your measured result here, such as the share of questions answered without help.
