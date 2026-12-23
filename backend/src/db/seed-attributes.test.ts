import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';

/**
 * INT-000088 (SF-000027): Verbindliche Attributzuordnung der Nicht-Kampftalente
 * in frisch geseedeten und bestehenden Datenbanken.
 */
test('skill seed and sync apply the binding attribute pairs for non-combat talents', async () => {
  const tempDir = await mkdtemp(join(tmpdir(), 'max-character-creator-seed-attr-'));
  try {
    const result = spawnSync(process.execPath, ['--import=tsx', 'src/db/seed-attributes-test-child.ts'], {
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
