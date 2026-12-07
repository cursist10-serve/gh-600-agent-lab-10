import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

test('149 gereden kilometers worden allemaal vergoed', () => {
  const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers: 149 });
  assert.equal(resultaat.opbouw.vergoedeKilometers, 149);
  assert.equal(resultaat.uitTeKeren, 34.27);
});

test('150 gereden kilometers worden allemaal vergoed', () => {
  const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers: 150 });
  assert.equal(resultaat.opbouw.vergoedeKilometers, 150);
  assert.equal(resultaat.uitTeKeren, 34.5);
});

test('151 gereden kilometers worden beperkt tot 150 vergoede kilometers', () => {
  const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers: 151 });
  assert.equal(resultaat.opbouw.vergoedeKilometers, 150);
  assert.equal(resultaat.uitTeKeren, 34.5);
});

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('goedkeuring volgt het afgeronde uit te keren bedrag', () => {
  for (const [bedrag, uitTeKeren, goedkeuring] of [
    [250, 250, 'teamleider'],
    [250.01, 250.01, 'manager'],
    [250.004, 250, 'teamleider'],
    [250.006, 250.01, 'manager'],
  ]) {
    const resultaat = berekenVergoeding({ categorie: 'ov', bedrag });
    assert.equal(resultaat.uitTeKeren, uitTeKeren);
    assert.equal(resultaat.opbouw.goedkeuring, goedkeuring);
  }
});

test('goedkeuring van een afgetopte hotelnota volgt de vergoeding', () => {
  const resultaat = berekenVergoeding({ categorie: 'hotel', bedrag: 300 });
  assert.equal(resultaat.uitTeKeren, 250);
  assert.equal(resultaat.opbouw.afgetopt, true);
  assert.equal(resultaat.opbouw.goedkeuring, 'teamleider');
});

test('opleiding van 1000 euro vereist goedkeuring door een manager', () => {
  const resultaat = berekenVergoeding({ categorie: 'opleiding', bedrag: 1000 });
  assert.equal(resultaat.uitTeKeren, 1000);
  assert.equal(resultaat.opbouw.goedkeuring, 'manager');
});

test('kilometervergoeding bevat het goedkeuringsniveau', () => {
  const resultaat = berekenVergoeding({ categorie: 'kilometers', kilometers: 200 });
  assert.equal(resultaat.uitTeKeren, 34.5);
  assert.equal(resultaat.opbouw.goedkeuring, 'teamleider');
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});
