# Copilot-instructies

## Stack en structuur
- Gebruik Node.js 22 of hoger, JavaScript met ES-modules en uitsluitend ingebouwde Node.js-modules.
- Voeg geen dependencies toe.
- De HTTP-API staat in `src/server.js`; declaraties en vergoedingen staan in `src/declaraties/` en `src/vergoeding/`.
- Unit- en API-tests staan in `test/` en gebruiken `node:test` en `node:assert/strict`.

## Werkwijze
- Begin iedere bugfix met een test die de bug reproduceert en vóór de fix faalt; laat die test daarna slagen.
- Voer `npm run check` uit: dit draait de lintcontrole en alle tests.
- Bewaar plannen in `docs/plannen/<issuenummer>-plan.md`.
- Vermeld in de PR-beschrijving het gekoppelde issue, de wijziging en de reden, uitgevoerde tests met resultaten en eventuele risico's of aandachtspunten voor de reviewer.

## Grenzen
- Wijzig `.github/workflows/`, `.github/hooks/`, `.github/agents/` of `package.json` alleen als de taak daar expliciet om vraagt.
- Push nooit naar `main`.
- Log nooit een IBAN, ook niet als onderdeel van een object of foutmelding.
