/**
 * DA-GOV-01 — the visual contract's deterministic fixtures
 * (`docs/strategy/AUREN_VISUAL_CONTRACT.md`).
 *
 * One fixture = one exact state of one governed component, at one width. The
 * data is the DA-02.2 acceptance bench's, verbatim (CalibrationGallery: 55–85 kg
 * every 2,5 kg, prescription 70, the same zone boundaries), so the baseline
 * renders exactly what the operator approved. Changing a value here changes a
 * baseline: it is a contract change, not a refactor.
 */
import type { ZoneCode } from '../bodymap/bodyGeometry';
import { zoneGridHeight } from '../bodymap/triptychLayout';
import type { BodyMapViewPresetId } from '../bodymap/viewPresets';
import type { MarkFixture } from '../brand/MarkPlacementFixture';
import type { Boundaries } from '../calibration/layout';
import type { WindowFixture } from '../instrument/RecessedWindowFixture';
import type { ScreenPhase } from './ExecutionScreenFixture';
import type { MissionSource } from './MissionScreenFixture';

const LOW_KG = 52.5;
const HIGH_KG = 87.5;
const pos = (kg: number) => (kg - LOW_KG) / (HIGH_KG - LOW_KG);
const LOADS = Array.from({ length: 13 }, (_, i) => 55 + i * 2.5);

/** CALIBRATION-LINE-V1 — the DA-02.2 bench data. */
export const CALIBRATION_LINE_DEMO: Boundaries & {
  steps: number[];
  stepValues: number[];
  referencePosition: number;
  referenceValue: number;
  unit: string;
} = {
  lowBoundary: 0,
  targetLowBoundary: pos(68.75),
  targetHighBoundary: pos(71.25),
  highCostBoundary: pos(78.75),
  steps: LOADS.map(pos),
  stepValues: LOADS,
  referencePosition: pos(70),
  referenceValue: 70,
  unit: 'kg',
};

/** DA-04.1 — the T1 triptych, one camera in the session card's 60/40 module, or that module above the instrument. */
export type BodyMapFixture =
  | { kind: 'triptych' }
  | { kind: 'crop'; preset: BodyMapViewPresetId }
  | { kind: 'context'; preset: BodyMapViewPresetId }
  /** DA-04.2 — a session's panel, DERIVED from its exercises' primary zones (never composed by hand) */
  | { kind: 'session'; zones: readonly ZoneCode[] };

export type ContractFixture =
  | {
      /** the baseline id: `<visual id>-<width>-<scenario>` */
      id: string;
      contract: 'CALIBRATION-LINE-V1';
      width: number;
      scenario: 'TARGET' | 'PUSH' | 'HIGH_COST';
      selectedValue: number;
    }
  | {
      /** the baseline id: `<visual id>-<width>x<height>-empty` — the frame alone, nothing composed in it */
      id: string;
      contract: 'FRAME-C-V1';
      width: number;
      height: number;
    }
  | {
      /** the baseline id: `surface-<width>x<height>-<scenario>` — Frame C + rail + sovereign readout */
      id: string;
      contract: 'INSTRUMENT-SURFACE-B1';
      width: number;
      height: number;
      scenario: 'TARGET' | 'PUSH' | 'HIGH_COST';
      selectedValue: number;
    }
  | {
      /** the baseline id: `surface-<width>x<height>-<scenario>-rest` — the surface at REST (B.2) */
      id: string;
      contract: 'INSTRUMENT-SURFACE-B2';
      width: number;
      height: number;
      scenario: 'TARGET' | 'PUSH' | 'HIGH_COST';
      selectedValue: number;
    }
  | {
      /** the baseline id: `controls-<width>x<height>-<scenario>-<state>` — the instrument with its − / + (B.3) */
      id: string;
      contract: 'INSTRUMENT-CONTROLS-B3';
      width: number;
      height: number;
      scenario: 'TARGET' | 'PUSH' | 'HIGH_COST';
      selectedValue: number;
      presentation: 'rest' | 'adjusting';
    }
  | {
      /** the baseline id: `window-<width>x<height>-<fixture>` — Recessed Window(s) in Frame C (DA-02.5) */
      id: string;
      contract: 'RECESSED-WINDOW-V1';
      width: number;
      height: number;
      fixture: WindowFixture;
    }
  | {
      /** the baseline id: `session-card-<width>x<height>-<scenario>-<state>` — the set card's target composition (R1) */
      id: string;
      contract: 'SESSION-CARD-R1';
      width: number;
      height: number;
      scenario: 'TARGET' | 'PUSH' | 'HIGH_COST';
      selectedValue: number;
      presentation: 'rest' | 'adjusting';
    }
  | {
      /** the baseline id: `mark-v1-<size or placement>` — AUREN-MARK-V1 (DA-03.2) */
      id: string;
      contract: 'AUREN-MARK-V1';
      mark: MarkFixture;
    }
  | {
      /** the baseline id: `bodymap-<view>-<width>x<height>[-<preset>]` — PUSH-A-BODYMAP-TRIPTYCH-V1 (DA-04.1) */
      id: string;
      contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1';
      width: number;
      height: number;
      bodymap: BodyMapFixture;
    }
  | {
      /** the baseline id: `bodymap-crop-390x188-<zone>` or `bodymap-session-<slug>` — BODYMAP-ZONES-V1 (DA-04.2) */
      id: string;
      contract: 'BODYMAP-ZONES-V1';
      width: number;
      height: number;
      bodymap: BodyMapFixture;
    }
  | {
      /**
       * the baseline id: `execution-<phase>-<width>x<height>-<plan>-e<exercise>` — EXECUTION-SCREEN-V1 (DA-05.1):
       * the REAL execution screen on a lab plan, on an iPhone frame with its insets
       */
      id: string;
      contract: 'EXECUTION-SCREEN-V1';
      width: number;
      height: number;
      plan: string;
      exercise: number;
      phase: ScreenPhase;
    }
  | {
      /** the baseline id: `mission-<width>x<height>-<slug>` — MISSION-SCREEN-V1: the REAL mission screen with its session's BodyMap */
      id: string;
      contract: 'MISSION-SCREEN-V1';
      width: number;
      height: number;
      /** `main` or `<family>:<session index>` (MissionScreenFixture) */
      source: MissionSource;
    }
  | {
      /** the baseline id: `complete-<width>x<height>-<plan>` — COMPLETE-SCREEN-V1: the REAL completion screen, framed tall (it scrolls) */
      id: string;
      contract: 'COMPLETE-SCREEN-V1';
      width: number;
      height: number;
      /** a plan of the lab fixture, played to its end (CompleteScreenFixture) */
      plan: string;
    };

export const CONTRACT_FIXTURES: readonly ContractFixture[] = [
  { id: 'calibration-line-320-target', contract: 'CALIBRATION-LINE-V1', width: 320, scenario: 'TARGET', selectedValue: 70 },
  { id: 'calibration-line-390-target', contract: 'CALIBRATION-LINE-V1', width: 390, scenario: 'TARGET', selectedValue: 70 },
  { id: 'calibration-line-390-push', contract: 'CALIBRATION-LINE-V1', width: 390, scenario: 'PUSH', selectedValue: 75 },
  { id: 'calibration-line-390-high-cost', contract: 'CALIBRATION-LINE-V1', width: 390, scenario: 'HIGH_COST', selectedValue: 82.5 },
  // DA-02.4B.1 (G2) — approved by the operator on 2026-10-25, before anything is composed in the frame
  { id: 'frame-c-390x220-empty', contract: 'FRAME-C-V1', width: 390, height: 220 },
  { id: 'frame-c-320x180-empty', contract: 'FRAME-C-V1', width: 320, height: 180 },
  // DA-02.4B.1 — « ACCEPT — LOCK B.1 » by the operator on 2026-10-25: the sovereign readout above the rail.
  // DA-02.7 R2 (operator, option B, 2026-10-26): the rail on a 1,5× grid, the module taller (220 → 290, 180 → 210)
  { id: 'surface-390x290-target', contract: 'INSTRUMENT-SURFACE-B1', width: 390, height: 290, scenario: 'TARGET', selectedValue: 70 },
  { id: 'surface-390x290-push', contract: 'INSTRUMENT-SURFACE-B1', width: 390, height: 290, scenario: 'PUSH', selectedValue: 75 },
  { id: 'surface-390x290-high-cost', contract: 'INSTRUMENT-SURFACE-B1', width: 390, height: 290, scenario: 'HIGH_COST', selectedValue: 82.5 },
  { id: 'surface-320x210-target', contract: 'INSTRUMENT-SURFACE-B1', width: 320, height: 210, scenario: 'TARGET', selectedValue: 70 },
  { id: 'surface-320x210-push', contract: 'INSTRUMENT-SURFACE-B1', width: 320, height: 210, scenario: 'PUSH', selectedValue: 75 },
  { id: 'surface-320x210-high-cost', contract: 'INSTRUMENT-SURFACE-B1', width: 320, height: 210, scenario: 'HIGH_COST', selectedValue: 82.5 },
  // DA-02.4B.2 — « ACCEPT — LOCK B.2 » by the operator on 2026-10-25: the surface at REST.
  // ADJUSTING is B.1 above; at 320 (regular) REST is byte-identical to B.1, so no fixture there.
  { id: 'surface-390x290-target-rest', contract: 'INSTRUMENT-SURFACE-B2', width: 390, height: 290, scenario: 'TARGET', selectedValue: 70 },
  { id: 'surface-390x290-push-rest', contract: 'INSTRUMENT-SURFACE-B2', width: 390, height: 290, scenario: 'PUSH', selectedValue: 75 },
  { id: 'surface-390x290-high-cost-rest', contract: 'INSTRUMENT-SURFACE-B2', width: 390, height: 290, scenario: 'HIGH_COST', selectedValue: 82.5 },
  // DA-02.4B.3 — « ACCEPT — LOCK B.3 » by the operator on 2026-10-25: the − / + under the frame (P1),
  // at REST on the locked value and right after a press on + (ADJUSTING, one step up)
  { id: 'controls-390x290-target-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'TARGET', selectedValue: 70, presentation: 'rest' },
  { id: 'controls-390x290-push-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'PUSH', selectedValue: 75, presentation: 'rest' },
  { id: 'controls-390x290-high-cost-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'HIGH_COST', selectedValue: 82.5, presentation: 'rest' },
  { id: 'controls-390x290-target-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'TARGET', selectedValue: 72.5, presentation: 'adjusting' },
  { id: 'controls-390x290-push-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'PUSH', selectedValue: 77.5, presentation: 'adjusting' },
  { id: 'controls-390x290-high-cost-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 390, height: 290, scenario: 'HIGH_COST', selectedValue: 85, presentation: 'adjusting' },
  { id: 'controls-320x210-target-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'TARGET', selectedValue: 70, presentation: 'rest' },
  { id: 'controls-320x210-push-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'PUSH', selectedValue: 75, presentation: 'rest' },
  { id: 'controls-320x210-high-cost-rest', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'HIGH_COST', selectedValue: 82.5, presentation: 'rest' },
  { id: 'controls-320x210-target-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'TARGET', selectedValue: 72.5, presentation: 'adjusting' },
  { id: 'controls-320x210-push-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'PUSH', selectedValue: 77.5, presentation: 'adjusting' },
  { id: 'controls-320x210-high-cost-adjusting', contract: 'INSTRUMENT-CONTROLS-B3', width: 320, height: 210, scenario: 'HIGH_COST', selectedValue: 85, presentation: 'adjusting' },
  // DA-02.5 — « ACCEPT — LOCK W1 » by the operator on 2026-10-25: the Recessed Window (W1 · Inset),
  // values as large as they fit, F1 text / figure · F2 BodyMap placeholder · F3 pair and 60/40
  { id: 'window-390x220-f1', contract: 'RECESSED-WINDOW-V1', width: 390, height: 220, fixture: 'f1' },
  { id: 'window-390x220-f2', contract: 'RECESSED-WINDOW-V1', width: 390, height: 220, fixture: 'f2' },
  { id: 'window-390x220-f3-pair', contract: 'RECESSED-WINDOW-V1', width: 390, height: 220, fixture: 'f3-pair' },
  { id: 'window-390x220-f3-split', contract: 'RECESSED-WINDOW-V1', width: 390, height: 220, fixture: 'f3-split' },
  { id: 'window-320x180-f1', contract: 'RECESSED-WINDOW-V1', width: 320, height: 180, fixture: 'f1' },
  { id: 'window-320x180-f2', contract: 'RECESSED-WINDOW-V1', width: 320, height: 180, fixture: 'f2' },
  { id: 'window-320x180-f3-pair', contract: 'RECESSED-WINDOW-V1', width: 320, height: 180, fixture: 'f3-pair' },
  { id: 'window-320x180-f3-split', contract: 'RECESSED-WINDOW-V1', width: 320, height: 180, fixture: 'f3-split' },
  // DA-02.7 R1 — the set card's target composition (operator, 2026-10-26: « tu prends le recommandé et boucle »):
  // the exercise, its windows, and the instrument with its keys at the bottom. Bench only (E7).
  { id: 'session-card-390x844-push-rest', contract: 'SESSION-CARD-R1', width: 390, height: 844, scenario: 'PUSH', selectedValue: 75, presentation: 'rest' },
  { id: 'session-card-390x844-push-adjusting', contract: 'SESSION-CARD-R1', width: 390, height: 844, scenario: 'PUSH', selectedValue: 77.5, presentation: 'adjusting' },
  // DA-03.2 — « ACCEPT », AUREN-MARK-V1 (operator, 2026-10-27): the master in both inks, each optical
  // drawing at a size where it is pixel-exact, and the three placements on the approved components
  { id: 'mark-v1-128-paper', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 128, on: 'paper' } },
  { id: 'mark-v1-128-inverse', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 128, on: 'field' } },
  { id: 'mark-v1-12-micro', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 12, on: 'field' } },
  { id: 'mark-v1-16-compact', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 16, on: 'field' } },
  { id: 'mark-v1-32-primary', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 32, on: 'field' } },
  { id: 'mark-v1-64-primary', contract: 'AUREN-MARK-V1', mark: { kind: 'swatch', size: 64, on: 'field' } },
  { id: 'mark-v1-frame-c-390x290', contract: 'AUREN-MARK-V1', mark: { kind: 'frame-c' } },
  { id: 'mark-v1-session-card-390x844', contract: 'AUREN-MARK-V1', mark: { kind: 'session-card' } },
  { id: 'mark-v1-splash-390x844', contract: 'AUREN-MARK-V1', mark: { kind: 'splash' } },
  // DA-04.1 — « oui go » on the final gate board, PUSH-A-BODYMAP-TRIPTYCH-V1 (operator, 2026-10-29):
  // T1, the zone in `system`; each camera at the session card's BodyMap window; the module above
  // the locked load instrument
  { id: 'bodymap-t1-390x180', contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1', width: 390, height: 180, bodymap: { kind: 'triptych' } },
  { id: 'bodymap-crop-390x188-push-pecs', contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'push-pecs' } },
  { id: 'bodymap-crop-390x188-push-delt-lat', contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'push-delt-lat' } },
  { id: 'bodymap-crop-390x188-push-triceps', contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'push-triceps' } },
  { id: 'bodymap-context-390-push-pecs', contract: 'PUSH-A-BODYMAP-TRIPTYCH-V1', width: 390, height: 562, bodymap: { kind: 'context', preset: 'push-pecs' } },
  // DA-04.2 — « Ok, très bien » (operator, 2026-10-29), BODYMAP-ZONES-V1: one camera per zone, agnostic of
  // any program (zone → image); a session's panel is derived from its exercises (exercise → zones), here
  // one example per grid shape: 1, 2, 4, 6 and 7 zones (3 is the locked T1)
  { id: 'bodymap-crop-390x188-delt-post', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-delt-post' } },
  { id: 'bodymap-crop-390x188-lats', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-lats' } },
  { id: 'bodymap-crop-390x188-upper-back', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-upper-back' } },
  { id: 'bodymap-crop-390x188-biceps', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-biceps' } },
  { id: 'bodymap-crop-390x188-quads', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-quads' } },
  { id: 'bodymap-crop-390x188-posterior', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-posterior' } },
  { id: 'bodymap-crop-390x188-calves', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-calves' } },
  { id: 'bodymap-crop-390x188-core', contract: 'BODYMAP-ZONES-V1', width: 390, height: 188, bodymap: { kind: 'crop', preset: 'zone-core' } },
  { id: 'bodymap-session-liss-abs', contract: 'BODYMAP-ZONES-V1', width: 390, height: zoneGridHeight(1), bodymap: { kind: 'session', zones: ['core'] } },
  { id: 'bodymap-session-pull-a', contract: 'BODYMAP-ZONES-V1', width: 390, height: zoneGridHeight(2), bodymap: { kind: 'session', zones: ['lats', 'delt_post'] } },
  { id: 'bodymap-session-push-a', contract: 'BODYMAP-ZONES-V1', width: 390, height: zoneGridHeight(4), bodymap: { kind: 'session', zones: ['pecs', 'delt_lat', 'delt_post', 'triceps'] } },
  { id: 'bodymap-session-short-upper', contract: 'BODYMAP-ZONES-V1', width: 390, height: zoneGridHeight(6), bodymap: { kind: 'session', zones: ['pecs', 'lats', 'delt_lat', 'biceps', 'triceps', 'delt_post'] } },
  { id: 'bodymap-session-full-body-morphotype-priority-v1', contract: 'BODYMAP-ZONES-V1', width: 390, height: zoneGridHeight(7), bodymap: { kind: 'session', zones: ['pecs', 'upper_back', 'quads', 'posterior', 'delt_lat', 'delt_post', 'calves'] } },
  // DA-05.1 — EXECUTION-SCREEN-V1 (operator, 2026-10-31: « go »): the set screen with its zone, the rest before the next exercise
  { id: 'execution-set-390x844-push-a-e0', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'push-a', exercise: 0, phase: 'set' },
  { id: 'execution-set-390x844-push-a-e6', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'push-a', exercise: 6, phase: 'set' },
  { id: 'execution-set-390x844-catch-up-shoulders-e0', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'catch-up-shoulders', exercise: 0, phase: 'set' },
  { id: 'execution-rest-next-390x844-push-a-e0', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'push-a', exercise: 0, phase: 'rest-next' },
  { id: 'execution-rest-next-390x844-push-a-e2', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'push-a', exercise: 2, phase: 'rest-next' },
  { id: 'execution-rest-next-390x844-catch-up-shoulders-e0', contract: 'EXECUTION-SCREEN-V1', width: 390, height: 844, plan: 'catch-up-shoulders', exercise: 0, phase: 'rest-next' },
  // MISSION-SCREEN-V1 (operator, 2026-10-31: « go »): the session's BodyMap, derived by the server — 2, 4, 1 and lower-body 4 zones
  { id: 'mission-390x844-catch-up-shoulders', contract: 'MISSION-SCREEN-V1', width: 390, height: 844, source: 'main' },
  { id: 'mission-390x844-push-a', contract: 'MISSION-SCREEN-V1', width: 390, height: 844, source: 'upper:3' },
  { id: 'mission-390x844-liss-abs', contract: 'MISSION-SCREEN-V1', width: 390, height: 844, source: 'full:0' },
  { id: 'mission-390x844-legs-a', contract: 'MISSION-SCREEN-V1', width: 390, height: 844, source: 'upper:2' },
  // COMPLETE-SCREEN-V1 (operator, 2026-10-31: « OK »): the zones worked as the session's BodyMap, sets done per zone
  { id: 'complete-390x2200-push-a', contract: 'COMPLETE-SCREEN-V1', width: 390, height: 2200, plan: 'push-a' },
  { id: 'complete-390x2000-catch-up-shoulders', contract: 'COMPLETE-SCREEN-V1', width: 390, height: 2000, plan: 'catch-up-shoulders' },
];

/** The governed B.2 surfaces (REST), for the device bench. */
export const SURFACE_B2_FIXTURES = CONTRACT_FIXTURES.filter(
  (f): f is Extract<ContractFixture, { contract: 'INSTRUMENT-SURFACE-B2' }> => f.contract === 'INSTRUMENT-SURFACE-B2',
);

/** The governed B.1 surfaces, for the device bench. */
export const SURFACE_B1_FIXTURES = CONTRACT_FIXTURES.filter(
  (f): f is Extract<ContractFixture, { contract: 'INSTRUMENT-SURFACE-B1' }> => f.contract === 'INSTRUMENT-SURFACE-B1',
);

export function selectedPositionOf(f: { selectedValue: number }): number {
  return pos(f.selectedValue);
}

export function fixtureById(id: string | null | undefined): ContractFixture | undefined {
  return CONTRACT_FIXTURES.find((f) => f.id === id);
}


/** Carnet R2 structural candidates, NOT governed baselines, commands or current QA states.
 * Archived synthetic source SHA256 1a16749ebf61595ff7bc67fb0f37662e7b033f8abc30e8395193362ba9fee2a8.
 * Before states reconstruct S1/set29 prior to that source fact; S2/set30 is distinct. */
export const EXPERIENCE_ARCHIVED_SOURCE = {
  "contract_version": "first-session-runtime/3.0.0",
  "versions": {
    "runtime": "first-session-runtime/3.0.0",
    "request": "first-plan-request/3.0.0",
    "result": "first-plan-recommendation/3.0.0",
    "execution": "first-plan-execution/3.0.0",
    "calibration": "first-calibration-encounter/1.0.0"
  },
  "owner_id": 3,
  "execution": {
    "contract_version": "first-plan-execution/3.0.0",
    "server_now": "2026-12-05T22:27:01.902529+00:00",
    "session_id": 3,
    "status": "in_progress",
    "started_at": "2026-12-05T22:26:50.956814+00:00",
    "ended_at": null,
    "excluded_from_stats": false,
    "cursor": {
      "exercise_index": 0,
      "set_index": 1,
      "set_id": 30
    },
    "exercises": [
      {
        "se_id": 15,
        "slot_id": "session-1-slot-1",
        "canonical_exercise_id": "leg-extensions-assises",
        "intent_id": "initial_quad_v1",
        "prescription": {
          "acceptance_event_id": "41297bc7-3139-40f2-ad13-96a96bf4ea48",
          "context": {
            "canonical_exercise_id": "leg-extensions-assises",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 0",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 90,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "a4f4bb27-b2f9-403c-b098-b2de3208ac6f",
          "event_id": "74ebcd73-d651-4f29-bf86-f391ef017ba5",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 17.5
          }
        },
        "sets": [
          {
            "set_id": 29,
            "set_index": 1,
            "kind": "work",
            "completed": true,
            "reps": 9,
            "completed_at": "2026-12-05T22:27:00.687751+00:00",
            "observation": {
              "completed": true,
              "context": {
                "canonical_exercise_id": "leg-extensions-assises",
                "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
                "equipment_ref": "UX-COMPREHENSION-01 synthetic device 0",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
                "side": "BILATERAL"
              },
              "performed_at": "2026-12-05T22:27:00.687751+00:00",
              "performed_at_estimated": false,
              "reps": 9,
              "setting": {
                "kind": "MASS_KG",
                "unit": "kg",
                "value": 17.5
              }
            },
            "revision": 1,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 90
            }
          },
          {
            "set_id": 30,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 16,
        "slot_id": "session-1-slot-2",
        "canonical_exercise_id": "chest-press-machine",
        "intent_id": "initial_press_v1",
        "prescription": {
          "acceptance_event_id": "76e934d2-afb2-4a3e-9cc4-91375faad88b",
          "context": {
            "canonical_exercise_id": "chest-press-machine",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 1",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 120,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "38debc04-868b-4631-bd20-d225e7feb70e",
          "event_id": "ff4dfccc-14c1-4274-bcef-1c1c9c8cd931",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 18.5
          }
        },
        "sets": [
          {
            "set_id": 31,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 120
            }
          },
          {
            "set_id": 32,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 17,
        "slot_id": "session-1-slot-3",
        "canonical_exercise_id": "rowing-chest-supported",
        "intent_id": "initial_row_v1",
        "prescription": {
          "acceptance_event_id": "c27c5e64-629e-4de3-9f51-c75d6648fa77",
          "context": {
            "canonical_exercise_id": "rowing-chest-supported",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 2",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 120,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "2d97ce28-2e1c-40e7-9348-3c36fbbd7033",
          "event_id": "f2c01722-348a-4490-b8af-98dd63994288",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 19.5
          }
        },
        "sets": [
          {
            "set_id": 33,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 120
            }
          },
          {
            "set_id": 34,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 18,
        "slot_id": "session-1-slot-4",
        "canonical_exercise_id": "romanian-deadlift-halteres",
        "intent_id": "initial_hinge_v1",
        "prescription": {
          "acceptance_event_id": "e16ef6a3-1ad4-4558-9104-b0a30033d1e8",
          "context": {
            "canonical_exercise_id": "romanian-deadlift-halteres",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 3",
            "load_semantics": "PER_IMPLEMENT",
            "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 120,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "08d8873e-af86-4b69-89e3-4f117fa07325",
          "event_id": "07098e8b-f357-437f-a103-99d12290d5d7",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 20.5
          }
        },
        "sets": [
          {
            "set_id": 35,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 120
            }
          },
          {
            "set_id": 36,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 19,
        "slot_id": "session-1-slot-5",
        "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
        "intent_id": "initial_vertical_pull_v1",
        "prescription": {
          "acceptance_event_id": "2803e335-2e7b-46d3-abf4-87ac1037564d",
          "context": {
            "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 4",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 120,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "ccb2a521-6b46-4e88-a892-5a369eb0c187",
          "event_id": "d7d632c2-7bb7-4257-9334-4c0bba5d04d0",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 21.5
          }
        },
        "sets": [
          {
            "set_id": 37,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 120
            }
          },
          {
            "set_id": 38,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 20,
        "slot_id": "session-1-slot-6",
        "canonical_exercise_id": "elevations-laterales-machine",
        "intent_id": "initial_lateral_delt_v1",
        "prescription": {
          "acceptance_event_id": "21bd6711-c2e9-4ad4-9ac9-0ea1e0df1379",
          "context": {
            "canonical_exercise_id": "elevations-laterales-machine",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 5",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 90,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "78f61a93-fa54-4bb2-84d8-f4ac0d884b2f",
          "event_id": "04f988fc-73ea-4cbd-8ec8-156b410da8d9",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 22.5
          }
        },
        "sets": [
          {
            "set_id": 39,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 90
            }
          },
          {
            "set_id": 40,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "SETUP_NEXT_EXERCISE",
          "duration_seconds": null
        }
      },
      {
        "se_id": 21,
        "slot_id": "session-1-slot-7",
        "canonical_exercise_id": "releves-mollets-debout-machine",
        "intent_id": "initial_calf_v1",
        "prescription": {
          "acceptance_event_id": "326848f5-3243-464c-a1c3-8cd9198be873",
          "context": {
            "canonical_exercise_id": "releves-mollets-debout-machine",
            "context_ref": "UX-COMPREHENSION-01 synthetic qualification",
            "equipment_ref": "UX-COMPREHENSION-01 synthetic device 6",
            "load_semantics": "MACHINE_DISPLAY_KG",
            "realization_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
            "side": "BILATERAL"
          },
          "dose": {
            "evidence_refs": [
              "EV-01",
              "EV-04",
              "EV-11",
              "EV-14",
              "EV-15",
              "EV-16",
              "EV-54",
              "EV-55",
              "EV-80"
            ],
            "max_reps": 12,
            "min_reps": 8,
            "rest_seconds": 90,
            "rir_target": 2.0,
            "source_ref": "initial-hypertrophy-policy/0.2.0-partially-admitted",
            "work_sets": 2
          },
          "episode_id": "48eb4869-53b3-4d7e-9814-a8513fb0ded3",
          "event_id": "3ae2370f-65dc-48ec-a6ec-2adaedeee6e9",
          "mode": "OBSERVED_SETTING",
          "setting": {
            "kind": "MASS_KG",
            "unit": "kg",
            "value": 23.5
          }
        },
        "sets": [
          {
            "set_id": 41,
            "set_index": 1,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": {
              "kind": "REST_THEN_SET",
              "duration_seconds": 90
            }
          },
          {
            "set_id": 42,
            "set_index": 2,
            "kind": "work",
            "completed": false,
            "reps": null,
            "completed_at": null,
            "observation": null,
            "revision": 0,
            "transition_after_set": null
          }
        ],
        "transition_after_exercise": {
          "kind": "BILAN",
          "duration_seconds": null
        }
      }
    ],
    "applicability": {
      "state": "CURRENT",
      "reason": null,
      "authority_generation": 1,
      "source_revision": 50
    },
    "observation_only": false,
    "allowed_actions": [
      "RECORD_FACT",
      "FINISH",
      "PAUSE",
      "ABANDON",
      "NEXT_WORK_SET"
    ],
    "evaluation_ref": "1f1a15d9-a1ed-44b6-a4bd-8fd0b9e2c913",
    "binding_digest": "fc466787ea591444d308768258759af5b860a7160a2ea1c83d1d2c08a52322f9",
    "scientific_session_id": "session-1",
    "derived_metrics": "NON_EVALUABLE"
  }
} as const;
export const EXPERIENCE_CANDIDATES = [
  'experience-programmes-resume-360',
  'experience-programmes-resume-480',
  'experience-entry-ready-360',
  'experience-entry-ready-480',
  'experience-entry-editing-360',
  'experience-entry-editing-480',
  'experience-entry-local-pending-360',
  'experience-entry-ack-unread-360',
  'experience-entry-readback-360',
  'experience-entry-refused-360',
  'experience-structure-360',
  'experience-journal-360',
  'experience-journal-480',
  'experience-next-360',
  'experience-entry-editing-360-200',
  'experience-journal-480-200',
] as const;

/** L1 candidates: no approval or baseline is created by declaring an ID. */
export const FIRST_USE_CANDIDATES = [
  'first-use-mission-first-use-360',
  'first-use-mission-first-use-480',
  'first-use-profile-readback-360',
  'first-use-profile-readback-480',
  'first-use-profile-insufficient-360',
  'first-use-profile-insufficient-480',
  'first-use-preparation-editing-360',
  'first-use-preparation-editing-480',
  'first-use-proposal-ready-360',
  'first-use-proposal-ready-480',
  'first-use-proposal-refused-360',
  'first-use-proposal-refused-480',
  'first-use-start-unknown-360',
  'first-use-start-unknown-480',
  'first-use-read-unavailable-360',
  'first-use-read-unavailable-480',
] as const;
