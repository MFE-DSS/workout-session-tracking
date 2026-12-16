# Carnet — Direct Manipulation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Execution method retained from the existing Carnet plan; no new execution-method choice requested.

**Goal:** Replace numeric text instructions with direct value/unit targets while preserving the existing command and editing authorities.

**Architecture:** Reuse ValuePair and its three existing consumers. Keep controlled raw values and FieldVisibilityContext; expose only an explicitly named end-editing port and a local InputEditingTools view. No new editor, store, command or controller.

**Tech Stack:** React19.3 / React Native0.88 / Expo58 already pinned; native TextInput and application footer tools, no deprecated InputAccessoryView or new dependency.

**Spec:** openspec/changes/archive/2026-12-16-product-experience-reset/direct-manipulation/DESIGN.md, ARCHITECTURE_AND_FOCUS.md, BUILD_SCOPE.md/json and STATE_AND_DATA_MAPPING.json.

## Global Constraints

- BUILD_NOT_AUTHORIZED : all steps below are future, conditional on admitted scope and explicit GO BUILD.
- Preserve values, units, identities, UUID, command permissions, SCI, TIME-01, storage and all handlers.
- 4 product +5 test paths only; no new module, dependency, bench edit, baseline or canonical visual change now.
- Preserve current46source hashes and385/385 evidence; do not infer native acceptance from JSX.
- Native keyboard only; no simulated keypad. Unknown numbers remain unknown, not zero.
- No UI commit before applicable pixels; no merge/APK/OTA/DATA/release from this plan.
- Keep notice Important and Reload SIGSEGV UNKNOWN as separate gates.

## Review Focus

- Touching a unit must edit the same field, with no second nested hit target or business command.
- A receipt, stale identity or correction must not make an otherwise readonly value tappable.
- Raw decimals and both drafts must survive field switch, large font and keyboard dismiss without onBlur commit.
- Legacy draft commit must not create a delayed validation, stale value submission or new timestamp authority.
- Application tools must remain usable with real IME and screen readers; no new deprecated native accessory API.

---

### Task 1: Shared direct value windows and explicit editing closure

**Files:** ValuePair.tsx and ValuePair.test.ts in src/ui/experience (exact paths in BUILD_SCOPE).

**Interfaces:** Consumes current controlled values/editable/editing/errors/onEdit/onChange and FieldVisibilityContext. Produces unchanged Field type and ValuePair with onEndEditing():void replacing the old onCancel name. Exports InputEditingTools({onEndEditing:()=>void,onCancelEditing?:()=>void,disabled?:boolean}) from the same file; it has no save/state port.

- [ ] Reconfirm canonical, all pins and leases; record exact GO before any edit. Run `python scripts/check_scope.py` using the existing interpreter.
- [ ] Add failing behavioral tests: tap the number, unit and window edge routes to one field callback; no visible Saisir/Modifier/Terminer; noneditable window is text without tap/hint; caret field and unit remain one measured window. Literal values: load17,5/reps9; units kg affichés/kg par élément; null remains empty.
- [ ] Run `npm test -- --runInBand src/ui/experience/ValuePair.test.ts` from clients/mobile. Expected RED on the old separate unit target and textual affordances; no missing-import red accepted as behavior proof.
- [ ] Implement stable field roots, full inactive Pressable, native active TextInput, readonly text and no internal finish row. Keep existing testIDs, measured-width reflow and input refs. Add the local keyboard/dismiss SVG path and the short Annuler text in minimum48-unit tools using existing tokens; let cancellation text grow with native font scaling. Do not edit shared icons.
- [ ] Wire native submit and tool closure to Keyboard.dismiss plus the same onEndEditing port; do not wire onBlur/keyboardDidHide to commit or save. Optional cancel forwards only the provided handler.
- [ ] Re-run the exact tests and `npm run typecheck`. Expected GREEN and no payload/controller change. No commit here.

### Task 2: Preserve three consumer transactions and command timing

**Files:** TrainingExecutionScreen.tsx, contextual/ContextualInstrument.tsx, plan/PlanV3ExecutionScreen.tsx. Tests: TrainingExecutionScreen.test.ts, contextual/ContextualInstrument.test.ts, contextual/compositionContinuity.test.ts, plan/planV3RecordTime.test.ts.

**Interfaces:** Consumes Task1 onEndEditing/tools. Produces the same existing business callbacks, with identical arguments and action-time ownership. Consumers own optional cancel and current primary action; tools never own save.

- [ ] Run the five relevant suites before changes, retain every FAIL. The RecordTime source currently names old ValueDial/Garder controls; qualify this mismatch, never infer a TIME-01 regression or silently skip it.
- [ ] Add failing regressions for unit tap through each real consumer, stable current-set and readonly pending/refused/readback. Assert recordFact/validate count0 on editing, end, cancel, scroll and field switch.
- [ ] Add the Legacy witness: after editing23,5/13 and closure, onSetValue receives [[sameSet,weight,23.5],[sameSet,reps,13]], no onValidate. While editing, recording is unavailable; after the actual canonical draft echo, a fresh explicit press uses the original onValidatePressIn/onValidate(id). No queued submit after commit.
- [ ] Preserve the V3 RecordTime literal timestamp2026-11-22T12:00:15Z, set13,17.5,9 and both estimated flags. Adapt interaction steps to the admitted direct targets only; retain exact payload assertions and initial red.
- [ ] Rename each end-editing prop to the **same current function**. Compose the one main action first and InputEditingTools after it in the current footer/body location. Replace current text cancel/Garder duplication with the admitted tools; do not create cancel in the fallback where none exists. Legacy label Enregistrer la série no longer instructs Saisir; preserve invalid-draft behavior outside an active edit and all domain guards.
- [ ] Re-run targeted tests +TypeScript. Expected GREEN. Existing notice Important stays separately OPEN until its own scope/act is satisfied; no opportunistic edit. No commit here.

### Task 3: Native, independent review and decision packet

**Files:** No new product or bench path. Use existing read-only ExperienceJourneyFixture and preserved synthetic source, only through actual native taps.

**Interfaces:** Consumes exact candidate and unchanged source authorities. Produces provenance, real keyboard/focus/reflow observations, comparison board and separate gate verdicts; not a new contract or runtime.

- [ ] Use check_scope to select the local tier. Run the prior affected broad command from build/native-integration-fixes/BROAD_COMMAND.json plus plan/planV3RecordTime.test.ts; run TypeScript, protocol, OpenSpec strict, applicable security and no full sweep for isolated/shared scope.
- [ ] Establish fresh bench resources/reactivity before a campaign. Existing Expo Reload SIGSEGV remains UNKNOWN; no repeated Reload loop, Android profile creation, installation or hidden resource cleanup. Use only a compatible admitted target.
- [ ] Attest executed bundle/source, then Ready/Editing/Pending/Confirmed at same synthetic identity. Tap values and units with the actual IME, preserve typed values, close/cancel/switch, observe large font and safe-area. No command in the READ_ONLY scene; command/UUID parity remains controller+SQLite tests unless separately authorized native execution exists.
- [ ] Request actual360/480 and100/160/200% where available; record actual values such as1.786, no exact160/200 claim from them. iPhone/Android physical and VoiceOver/TalkBack stay UNKNOWN if absent. Verify no duplicate accessible children or nested input Pressables.
- [ ] Run one independent final corrected-diff review. Fix only in-scope findings with RED→GREEN; retain out-of-scope blockers and historical red witnesses.
- [ ] Submit a single native board and acceptance matrix for PO pixels. No new baseline until an explicit judgment. No claim that the design drawings or historical385/385 prove the future build.

## Self-review of this plan

All nine product/test paths have an owner and task. Focus, units, certainty, keyboard and Legacy commit risk each have a regression. The two test-scope extensions and local DM-01 visual amendment are explicit proposals. No new APIs, global tokens, source of truth or queued SET is hidden in the implementation. The scope review must admit the Legacy close-then-record cost; it is not silently generalized as one-tap recording.

**Scope and DM-01 admitted by CARNET-DM01-ADMISSION-20261215. Execution remains pending a distinct explicit GO BUILD and fresh source/lease checks.**
