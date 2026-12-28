---
titulo: "Automating invoice entry"
resumen: "A custom invoice entry tool that reconciles invoices against ARCA (Argentina’s tax authority), checks each document before saving it and stops at any difference."
caminos: [tecnico, logistica]
orden: 1
estado: publicado
resultadoCorto: "In daily use: more than 2,000 documents per month."
regla: "It stops at any difference, however small. Nothing is saved without human approval."
uso: "Daily, more than 2,000 documents per month"
contexto: "Private security company in San Juan, Argentina"
rol: "Design, development and verification"
lineaObra: "In daily use: more than 2,000 documents per month, at a private security company in San Juan, Argentina."
resultado:
  cifra: "40 → 300+"
  unidad: "invoices per processing day"
  medicion: "Averages per processing day, October 2026; not every day has invoices to enter. The 300+ days also include payment orders."
demo: lector-facturas
destacado: true
autoria:
  yo: "I analyzed the problem with management and the accounting department, designed the workflow (reconciliation, proposal, approval, entry and control) and I defined the control rules: what is checked, when to stop and what a person always decides. Because automating another program’s screen is fragile, I decided the program re-reads the screen after every entry, compares each field with the invoice and stops on any difference, and that every session starts with a test entry that is discarded."
  verificacion: "The program compares every piece of entered data with the document, including the total against ARCA to the cent, and stops at any difference. When it finishes, it searches again for each invoice to confirm it was saved exactly once. Nothing is entered without human approval. I defined the control criteria as I saw the results. During the first weeks I manually compared every entered document against the originals."
---

## Problem

Purchase invoices were entered by hand into the management system (ERP), one by one, and the team was far behind. There were wrong dates and amounts, documents entered twice and others that had never been entered. Nobody could say with certainty what was missing.

## What was built

A Python program that runs on an office server and works alongside the ERP without modifying it:

- **Daily reconciliation.** It matches the documents published by ARCA against what is entered in the ERP and shows what is missing, with its amount.
- **Proposal from history.** It proposes the expense, the cost center and the taxes based on how that supplier has always been entered. If there is any doubt, the invoice goes to review with an explanation.
- **Local AI as a second opinion.** When the proposal is doubtful, an AI that runs in the office with Ollama, without sending data out, reads the document and makes a suggestion. It never approves or saves.
- **Automatic entry in the ERP.** It types each approved invoice into the ERP screen by simulating the keyboard and mouse.

Other expenses and payment orders were added later, with double-payment control.

## How it is controlled

There is a single design rule: **the program never saves anything that does not match.**

- Every session starts with a test entry that is discarded.
- Before entering an invoice, it checks whether it already exists, including under another supplier's name.
- After entering it, it re-reads the screen and compares every field, including the total against ARCA, to the cent. At any difference it stops.
- When it finishes, it confirms that each invoice was saved exactly once.
- Nothing is entered without human approval, and a log that cannot be erased records who did what and when.

## Catching up on invoicing

I also brought purchase invoicing up to date from January to October 2026, in about a month. The AI flagged the differences and I reviewed each one. Each month's totals match, to the cent, the received documents published by ARCA.

## Result

The program has been in daily use since August 2026 and enters more than 2,000 documents per month, with their payment orders. The average of 300 is per processing day; the monthly total depends on what arrives. The administration team uses it every day, even when I am away.
