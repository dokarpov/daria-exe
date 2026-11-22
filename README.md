# DARIA.EXE v3.8 — Incident-first browser release

[![Browser validation](https://github.com/dokarpov/daria-exe/actions/workflows/browser-validation.yml/badge.svg)](https://github.com/dokarpov/daria-exe/actions/workflows/browser-validation.yml)

**A consumer reasoning game about making decisions under uncertainty.**

[Play it live →](https://dokarpov.github.io/daria-exe/)

DARIA.EXE turns decision quality into a playable interaction. The player investigates an incident, spends a limited number of moves on clues and makes the final call without the interface hinting at the right answer.

## Product loop

### Quick Play

Quick Play runs on a case board:

- four plausible actions;
- a budget of three moves;
- every action reveals a clue and changes the situation;
- no hints about answer quality before a choice;
- each action can be used once;
- the player can decide early or keep investigating;
- the debrief judges the final call.

### Investigation

The deeper mode keeps the five-move hypothesis and evidence loop, swipe or tap classification, contradictions and the option to call the case early.

## Technology

- **Browser release:** the main track, tested in CI on Chromium, WebKit, iPhone, Android and iPad, and deployed to GitHub Pages.
- **Unity WebGL:** a separate track for richer animation and interaction.

## Why it belongs in the portfolio

It shows a different product muscle from the agentic and control-plane work: consumer interaction design, stateful game mechanics, information pacing and designing uncertainty without leaking the “right” answer through the UI.

---

Built by **Daria Karpova** · Product Systems · AI · 0→1 · [dokarpov](https://github.com/dokarpov)
