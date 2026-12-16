/**
 * DA-GOV-01 — every governed fixture against its operator-approved baseline.
 *
 * A failure is not automatically a bug: it means VISUAL REVIEW REQUIRED. Only the
 * operator approves a new baseline (docs/strategy/AUREN_VISUAL_CONTRACT.md §5).
 */
import { expect, test } from '@playwright/test';

import { CONTRACT_FIXTURES } from '../src/ui/contract/fixtures';

for (const f of CONTRACT_FIXTURES) {
  test(`${f.contract} · ${f.id}`, async ({ page }) => {
    await page.goto(`/?fixture=${f.id}`);
    const fixture = page.getByTestId('contract-fixture');
    await expect(fixture).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    // DA-02.6 — a fitted readout measures itself first: capture only once every measurer is gone
    await expect(page.getByTestId('readout-measure')).toHaveCount(0);
    await expect(fixture).toHaveScreenshot(`${f.id}.png`);
  });
}

test('an unknown fixture is said, never rendered as a blank pass', async ({ page }) => {
  await page.goto('/?fixture=does-not-exist');
  await expect(page.getByTestId('contract-unknown')).toBeVisible();
});

// CARNET-I5-VISUAL-BENCH-GO-BUILD-20261216. These controls never approve pixels.
import type { Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { EXPERIENCE_CANDIDATES } from '../src/ui/contract/fixtures';

const CARNET_IDS = [
  'experience-programmes-resume-360', 'experience-programmes-resume-480',
  'experience-entry-ready-360', 'experience-entry-ready-480',
  'experience-entry-editing-360', 'experience-entry-editing-480',
  'experience-entry-local-pending-360', 'experience-entry-ack-unread-360',
  'experience-entry-readback-360', 'experience-entry-refused-360',
  'experience-structure-360', 'experience-journal-360',
  'experience-journal-480', 'experience-next-360',
] as const;
const REJECTED_200 = ['experience-entry-editing-360-200', 'experience-journal-480-200'] as const;
function requireCarnetCoverage(actual: readonly string[], compared: readonly string[] = CARNET_IDS): void {
  const expected = [...CARNET_IDS, ...REJECTED_200];
  if (new Set(actual).size !== actual.length || new Set(compared).size !== compared.length ||
      actual.length !== expected.length || actual.some(id => !expected.includes(id as typeof expected[number])) ||
      compared.length !== CARNET_IDS.length || compared.some(id => !CARNET_IDS.includes(id as typeof CARNET_IDS[number]))) {
    throw new Error('CARNET_COVERAGE: every normal consumer must have exactly one comparison; archived200 stay distinct');
  }
}
const CARNET_RENDERER = 'mcr.microsoft.com/playwright:v1.63.0-noble@sha256:bc6ab0d6d44ff4826e4cb8c1e6d801e185bfc42bb0753f8e2a30efc70db054c7';
const BASELINES = path.join(__dirname, 'baselines');
// Structural consistency only. Human approval remains an independent governance gate.
function requireCarnetBaseline(id: string, manifest: unknown, directory: string): void {
  if (REJECTED_200.includes(id as typeof REJECTED_200[number])) throw new Error('CARNET_REJECTED_200: not native large-font evidence');
  if (!CARNET_IDS.includes(id as typeof CARNET_IDS[number])) throw new Error('CARNET_COVERAGE: unknown normal reference');
  const m = manifest as { renderer?: Record<string, unknown>; baselines?: Record<string, unknown>[] } | null;
  if (!m || !Array.isArray(m.baselines)) throw new Error('CARNET_BASELINE_NOT_ACCEPTED: approval metadata absent');
  if (m.baselines.some(row => REJECTED_200.includes(row?.id as typeof REJECTED_200[number]))) throw new Error('CARNET_REJECTED_200: archived candidate in approval manifest');
  const rows = m.baselines.filter(row => row?.id === id);
  const row = rows[0];
  const approvedDate = typeof row?.approved_on === 'string' ? Date.parse(row.approved_on + 'T00:00:00Z') : NaN;
  if (rows.length !== 1 || typeof row.approved_by !== 'string' || !/^operator(?:\b|\s)/i.test(row.approved_by.trim()) ||
      typeof row.authority !== 'string' || !row.authority.trim() || typeof row.approved_on !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(row.approved_on) || !Number.isFinite(approvedDate) || new Date(approvedDate).toISOString().slice(0, 10) !== row.approved_on) {
    throw new Error('CARNET_BASELINE_NOT_ACCEPTED: unique explicit operator metadata required');
  }
  const renderer = m.renderer;
  if (renderer?.image !== CARNET_RENDERER || renderer.platform !== 'linux/amd64' || renderer.playwright !== '1.63.0' || renderer.screenshot_scale !== 'css') {
    throw new Error('CARNET_RENDERER_NOT_ATTESTED');
  }
  const width = Number(id.slice(-3));
  if (row.file !== `${id}.png` || row.visual_id !== 'CARNET-R2' || row.width !== width || row.height !== 844 || row.pixels !== `${width}x844`) {
    throw new Error('CARNET_REFERENCE_IDENTITY_MISMATCH');
  }
  const filename = path.join(directory, `${id}.png`);
  if (!fs.existsSync(filename)) throw new Error('CARNET_BASELINE_MISSING');
  const bytes = fs.readFileSync(filename);
  if (typeof row.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(row.sha256) || createHash('sha256').update(bytes).digest('hex') !== row.sha256) {
    throw new Error('CARNET_BASELINE_DIGEST_MISMATCH');
  }
  if (bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || bytes.toString('ascii', 12, 16) !== 'IHDR' || bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== 844) {
    throw new Error('CARNET_BASELINE_DIMENSIONS_MISMATCH');
  }
}
async function requireCarnetEditing(page: Page): Promise<void> {
  const load = page.getByTestId('context-load');
  const reps = page.getByTestId('context-edit-reps');
  if (await load.count() !== 1 || await reps.count() !== 1 || await load.inputValue() !== '17,5' ||
      await reps.getAttribute('aria-label') !== 'Répétitions, 9' ||
      !await load.evaluate(element => element === document.activeElement) ||
      !await page.getByTestId('context-load-window').getByText('kg affichés', { exact: true }).isVisible()) {
    throw new Error('CARNET_EDITING_NOT_PREPARED: load17,5 / reps9 / load focus / exact unit required');
  }
}
async function prepareCarnetEditing(page: Page): Promise<void> {
  await page.getByTestId('context-edit-load').click();
  await page.getByTestId('context-load').fill('17,5');
  await page.getByTestId('context-edit-reps').click();
  await page.getByTestId('context-reps').fill('9');
  await page.getByTestId('context-edit-load').click();
  await requireCarnetEditing(page);
}

test('I5 guard rejects an uncovered consumer', () => {
  expect(() => requireCarnetCoverage([...EXPERIENCE_CANDIDATES, 'experience-uncovered-360'])).toThrow(/CARNET_COVERAGE/);
});
test('I5 guard rejects a missing normal comparison', () => {
  expect(() => requireCarnetCoverage(EXPERIENCE_CANDIDATES, CARNET_IDS.slice(1))).toThrow(/CARNET_COVERAGE/);
});
test('I5 guard rejects Editing without actual preparation', async ({ page }) => {
  await page.goto('/?fixture=experience-entry-editing-360');
  await expect(page.getByTestId('contract-experience-candidate')).toBeVisible();
  await expect(requireCarnetEditing(page)).rejects.toThrow(/CARNET_EDITING_NOT_PREPARED/);
});
test('I5 guard rejects an absent or unaccepted baseline', () => {
  expect(() => requireCarnetBaseline('experience-entry-ready-360', { baselines: [] }, '.')).toThrow(/CARNET_BASELINE_NOT_ACCEPTED/);
});
test('I5 guard rejects both archived200 even with claimed approval', () => {
  for (const id of REJECTED_200) {
    expect(() => requireCarnetBaseline(id, { baselines: [{ id, approved_by: 'operator - SYNTHETIC CONTROL ONLY' }] }, '.')).toThrow(/CARNET_REJECTED_200/);
  }
});

test('I5 guard accepts exact coverage and rejects duplicates or renamed consumers', () => {
  expect(() => requireCarnetCoverage(EXPERIENCE_CANDIDATES)).not.toThrow();
  expect(() => requireCarnetCoverage([...EXPERIENCE_CANDIDATES.slice(1), EXPERIENCE_CANDIDATES[1]])).toThrow(/CARNET_COVERAGE/);
  expect(() => requireCarnetCoverage(EXPERIENCE_CANDIDATES, [...CARNET_IDS.slice(1), 'experience-renamed-360'])).toThrow(/CARNET_COVERAGE/);
});

test('I5 guard proves real Editing preparation and refuses changed values or focus', async ({ page }) => {
  await page.goto('/?fixture=experience-entry-editing-360');
  await expect(page.getByTestId('contract-experience-candidate')).toBeVisible();
  await prepareCarnetEditing(page);
  await page.getByTestId('context-load').fill('18');
  await expect(requireCarnetEditing(page)).rejects.toThrow(/CARNET_EDITING_NOT_PREPARED/);
  await page.getByTestId('context-load').fill('17,5');
  await page.getByTestId('context-edit-reps').click();
  await expect(requireCarnetEditing(page)).rejects.toThrow(/CARNET_EDITING_NOT_PREPARED/);
});

test('I5 guard qualifies metadata, bytes and dimensions on a SYNTHETIC control, never a PO act', async ({ page }, info) => {
  const id = 'experience-entry-ready-360';
  await page.goto(`/?fixture=${id}`);
  const fixture = page.getByTestId('contract-experience-candidate');
  await expect(fixture).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const bytes = await fixture.screenshot({ scale: 'css', animations: 'disabled', caret: 'hide' });
  const directory = info.outputPath('synthetic-control-not-an-approval');
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, `${id}.png`), bytes);
  const row = { id, file: `${id}.png`, visual_id: 'CARNET-R2', width: 360, height: 844, pixels: '360x844',
    sha256: createHash('sha256').update(bytes).digest('hex'), approved_by: 'operator - SYNTHETIC CONTROL ONLY; NOT A PO ACT',
    approved_on: '2026-12-16', authority: 'Synthetic metadata coherence control. No pixels admitted.' };
  const manifest = { renderer: { image: CARNET_RENDERER, platform: 'linux/amd64', playwright: '1.63.0', screenshot_scale: 'css' }, baselines: [row] };
  expect(() => requireCarnetBaseline(id, manifest, directory)).not.toThrow();
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [{ ...row, approved_by: '' }] }, directory)).toThrow(/CARNET_BASELINE_NOT_ACCEPTED/);
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [row, row] }, directory)).toThrow(/CARNET_BASELINE_NOT_ACCEPTED/);
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [{ ...row, approved_on: '2026-02-30' }] }, directory)).toThrow(/CARNET_BASELINE_NOT_ACCEPTED/);
  expect(() => requireCarnetBaseline(id, { ...manifest, renderer: { ...manifest.renderer, image: 'not-the-pinned-image' } }, directory)).toThrow(/CARNET_RENDERER_NOT_ATTESTED/);
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [{ ...row, file: '../wrong.png' }] }, directory)).toThrow(/CARNET_REFERENCE_IDENTITY_MISMATCH/);
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [{ ...row, sha256: '0'.repeat(64) }] }, directory)).toThrow(/CARNET_BASELINE_DIGEST_MISMATCH/);
  const bad = Buffer.from(bytes); bad.writeUInt32BE(480, 16);
  fs.writeFileSync(path.join(directory, `${id}.png`), bad);
  expect(() => requireCarnetBaseline(id, { ...manifest, baselines: [{ ...row, sha256: createHash('sha256').update(bad).digest('hex') }] }, directory)).toThrow(/CARNET_BASELINE_DIMENSIONS_MISMATCH/);
  fs.unlinkSync(path.join(directory, `${id}.png`));
  expect(() => requireCarnetBaseline(id, manifest, directory)).toThrow(/CARNET_BASELINE_MISSING/);
});

for (const id of CARNET_IDS) {
  test(`CARNET-R2 · ${id}`, async ({ page }, info) => {
    requireCarnetCoverage(EXPERIENCE_CANDIDATES);
    await page.goto(`/?fixture=${id}`);
    const fixture = page.getByTestId('contract-experience-candidate');
    await expect(fixture).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    if (id.includes('entry-editing')) await prepareCarnetEditing(page);
    // Private candidate attachment is not a baseline and grants no visual authority.
    const candidatePath = info.outputPath(`${id}.png`);
    await fixture.screenshot({ path: candidatePath, scale: 'css', animations: 'disabled', caret: 'hide' });
    await info.attach('candidate-not-yet-approved', { path: candidatePath, contentType: 'image/png' });
    const manifest: unknown = JSON.parse(fs.readFileSync(path.join(BASELINES, 'manifest.json'), 'utf8'));
    requireCarnetBaseline(id, manifest, BASELINES);
    await expect(fixture).toHaveScreenshot(`${id}.png`, { scale: 'css' });
  });
}
