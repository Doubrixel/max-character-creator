import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import {
  PASSIVE_ATTRIBUTE_STATS,
  PASSIVE_DERIVED_STATS,
  passiveStatFieldLabel,
  readPassiveBonusConfig,
  recalculateStats,
} from '@mcc/shared';
import type { StepDeltas } from '@mcc/shared';

test('INT-000021: Bonus-Felder der Bibliothek tragen ausschließlich die etablierten Kürzel', () => {
  // INT-000087: 10-Attribute-Schema mit FIN statt FF (Reihenfolge wie im Formular).
  const expectedKeys = [
    'MUT', 'KLU', 'INT', 'CHA', 'MYS', 'HIN', 'FIN', 'GEW', 'KON', 'KRA',
    'LP', 'FK', 'SP', 'VTD', 'KW', 'GW', 'SS', 'INI', 'GK', 'GES',
  ];
  const stats = [...PASSIVE_ATTRIBUTE_STATS, ...PASSIVE_DERIVED_STATS];

  // Reihenfolge und Zuordnung Kürzel → Feld bleiben unverändert.
  assert.deepEqual(stats.map((stat) => stat.key), expectedKeys);
  assert.deepEqual(stats.map(passiveStatFieldLabel), expectedKeys);

  // Die angezeigte Beschriftung ist immer das Kürzel, niemals ein Langname.
  for (const stat of stats) {
    assert.equal(passiveStatFieldLabel(stat), stat.key);
    assert.ok(
      !/\s/.test(passiveStatFieldLabel(stat)),
      `Langname als Feldbezeichnung: ${stat.label}`,
    );
  }
});

test('INT-000087: passive Boni unter dem Altkürzel FF werden beim Lesen auf FIN normiert', () => {
  const cfg = readPassiveBonusConfig({
    passive_bonus_aktiv: 'true',
    passive_bonus: { FF: 2 },
  });
  assert.deepEqual(cfg.werte, { FIN: 2 }, 'Altkürzel FF wird auf FIN abgebildet');
});

test('INT-000087: recalculateStats bildet ein FF-Delta auf FIN ab', () => {
  const deltas = {
    attribute: { attribute: { FF: 12 }, rolls: [12], slotAssignments: {} },
  } as unknown as StepDeltas;
  const state = recalculateStats(deltas);
  assert.equal(state.attribute?.FIN, 12, 'FF-Delta wirkt auf FIN');
  assert.ok(state.attribute && !('FF' in state.attribute), 'Altkürzel FF bleibt nicht im Zustand');
});

test('INT-000020: passive Boni werden validiert, in Erstellung und Chronik additiv angewandt', async () => {
  const tempDir = await mkdtemp(join(tmpdir(), 'max-character-creator-bonus-'));
  try {
    const result = spawnSync(process.execPath, ['--import=tsx', 'src/bonus/passive-bonus-test-child.ts'], {
      cwd: process.cwd(),
      env: { ...process.env, DATABASE_URL: pathToFileURL(join(tempDir, 'test.sqlite')).href },
      encoding: 'utf8',
      timeout: 60_000,
    });
    assert.equal(result.error, undefined, result.error?.message);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  } finally {
    await rm(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
