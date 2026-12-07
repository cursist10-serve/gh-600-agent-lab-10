# Doel

Declaraties waarvan het uiteindelijke uit te keren bedrag hoger is dan €250 laten goedkeuren door een manager; alle overige declaraties door een teamleider.

# Analyse

`berekenVergoeding` in `src/vergoeding/bereken.js` berekent per categorie het uit te keren bedrag en neemt de categorie, ingediend bedrag, maximum en eventuele aftopping op in `opbouw`. De maximale bedragen staan in `src/vergoeding/tarieven.js`. De vergoedingsinstructies schrijven voor dat regels die afhangen van het uit te keren bedrag pas na de categorielimiet worden toegepast, dat er op grenswaarden wordt getest en dat iedere stap in `opbouw` zichtbaar is.

# Stappen

1. Voeg in `src/vergoeding/tarieven.js` de constante `GOEDKEURING_DREMPEL` toe met de waarde €250.
2. Bepaal in `berekenVergoeding` na de berekening en afronding van het uit te keren bedrag het goedkeuringsniveau: `manager` boven de drempel, anders `teamleider`.
3. Voeg `goedkeuring` toe aan `opbouw` voor zowel kilometer- als overige declaraties.
4. Voeg unit tests toe voor precies €250 (`teamleider`), €250,01 (`manager`), een hotelnota van €300 die tot €250 wordt afgetopt (`teamleider`), een opleiding van €1.000 (`manager`) en een declaratie van 200 kilometer (`teamleider`).

# Tests

Voer de relevante vergoedingstests uit met `node --test test/vergoeding.test.js` en daarna de volledige controle met `npm run check` (lint en alle tests).

# Buiten scope

Wijzigingen aan workflows, `package.json`, dependencies, andere declaratiefunctionaliteit of goedkeuringsprocessen buiten de vergoedingsberekening.

# Risico's en open vragen

Geen open vragen. De drempel moet worden toegepast op het afgeronde uit te keren bedrag ná eventuele categorielimiet; toets dus niet het ingediende bedrag.
