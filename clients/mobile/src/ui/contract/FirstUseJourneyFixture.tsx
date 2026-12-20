/** Isolated L1 visual review. DTO examples are canonical producer outputs, not live permissions.
 * No network, persistence, real command, credential or biological inference. */
import React,{useMemo,useState} from 'react';
import {Platform,Text,View,useWindowDimensions} from 'react-native';
import {useURL,parse} from 'expo-linking';
import {PlanV3JournalScreen} from '../plan/PlanV3JournalScreen';
import {SafeAreaProvider,SafeAreaFrameContext,SafeAreaInsetsContext} from 'react-native-safe-area-context';
import {MissionActionHost} from '../mission/MissionActionHost';
import {AccountSettingsScreen,TrainingPreparationOverview} from '../account/AccountPages';
import {TrainingPreferencesScreen} from '../account/TrainingPreferencesScreen';
import preferenceSource from '../account/review/trainingDeclarations.fixture.json';
import type {TrainingDeclarations,TrainingDeclarationsSnapshot} from '../../api/trainingPreferences';
import {PlanV3FirstUseScreen} from '../plan/PlanV3FirstUseScreen';
import {decodeMissionAction} from '../../api/missionAction';
import {V3_VERSIONS} from '../../api/firstPlanV3';
import type {FirstUseV3Controller} from '../../api/firstUseV3';
import type {PlanV3Stored,EvaluationV3} from '../../domain/planV3Types';
import {FIRST_USE_CANDIDATES} from './fixtures';
const NOOP=()=>undefined;
const NO_COMMAND=async()=>{throw Error('VISUAL_FIXTURE_NO_BUSINESS_COMMAND');};
// producer fixture SHA-256: fcd7476ee20738af7191e8b00420432dc70c84512c10c04899ac35bd6218db0b
export const FIRST_USE_DATA = {
  "blueprint": {
    "contract_version": "body-training-blueprint/1.0.0",
    "declared_priorities": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "environment": {
      "context_ref": "gym:test-a",
      "description": {
        "conflicts": [],
        "provenance": {
          "acquisition": "DECLARED",
          "measured_at": null,
          "origin": "USER_REPORTED",
          "recorded_at": "2026-11-05T12:00:00Z",
          "source_ref": "fixture:user-declaration"
        },
        "state": "KNOWN",
        "value": "Salle de sport"
      },
      "equipment_items": {
        "conflicts": [],
        "provenance": {
          "acquisition": "UNKNOWN",
          "measured_at": null,
          "origin": "UNKNOWN",
          "recorded_at": null,
          "source_ref": null
        },
        "state": "UNKNOWN",
        "value": null
      },
      "exercise_confirmations": []
    },
    "excluded_exercise_ids": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": []
    },
    "experience": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "height_cm": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "legacy_weight_kg": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "limitations": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": []
    },
    "objective": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": "HYPERTROPHY"
    },
    "observations": [],
    "population_scope": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": "ADULT_NON_CLINICAL"
    },
    "session_budgets_minutes": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": [
        75,
        75
      ]
    },
    "sessions_per_week": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": 2
    },
    "snapshot_id": "fixture-blueprint-v1",
    "weight_kg": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    }
  },
  "insufficient_blueprint": {
    "contract_version": "body-training-blueprint/1.0.0",
    "declared_priorities": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "environment": {
      "context_ref": "gym:test-a",
      "description": {
        "conflicts": [],
        "provenance": {
          "acquisition": "DECLARED",
          "measured_at": null,
          "origin": "USER_REPORTED",
          "recorded_at": "2026-11-05T12:00:00Z",
          "source_ref": "fixture:user-declaration"
        },
        "state": "KNOWN",
        "value": "Salle de sport"
      },
      "equipment_items": {
        "conflicts": [],
        "provenance": {
          "acquisition": "UNKNOWN",
          "measured_at": null,
          "origin": "UNKNOWN",
          "recorded_at": null,
          "source_ref": null
        },
        "state": "UNKNOWN",
        "value": null
      },
      "exercise_confirmations": []
    },
    "excluded_exercise_ids": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": []
    },
    "experience": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "height_cm": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "legacy_weight_kg": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    },
    "limitations": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": []
    },
    "objective": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "UNKNOWN",
      "value": null
    },
    "observations": [],
    "population_scope": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": "ADULT_NON_CLINICAL"
    },
    "session_budgets_minutes": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": [
        75,
        75
      ]
    },
    "sessions_per_week": {
      "conflicts": [],
      "provenance": {
        "acquisition": "DECLARED",
        "measured_at": null,
        "origin": "USER_REPORTED",
        "recorded_at": "2026-11-05T12:00:00Z",
        "source_ref": "fixture:user-declaration"
      },
      "state": "KNOWN",
      "value": 2
    },
    "snapshot_id": "fixture-blueprint-v1",
    "weight_kg": {
      "conflicts": [],
      "provenance": {
        "acquisition": "UNKNOWN",
        "measured_at": null,
        "origin": "UNKNOWN",
        "recorded_at": null,
        "source_ref": null
      },
      "state": "UNKNOWN",
      "value": null
    }
  },
  "ready": {
    "acknowledgment": null,
    "admission_refs": [
      "docs/science/sci-p02-initial-policy/stage2-v3/authority/ADMISSION.md",
      "docs/science/sci-p02-initial-policy/stage2-v3/authority/SCI_REVIEW.md"
    ],
    "as_of": "2026-11-07T12:00:00Z",
    "assessment": {
      "conflicting_fields": [],
      "missing_fields": [],
      "requirement_profile_id": "first-bodybuilding-inputs/2.0.0",
      "state": "SUFFICIENT"
    },
    "binding_digest": "9ef301da08ec3614c7e2a4fbbb95a2384f1c870bca84b6b69eeb4e20a1897389",
    "binding_ref": "initial-plan-v3-binding/1.0.0",
    "bundle_digest": "78b3e5d99fe05093d6141678fd40f16e744b88d3d87405f14b0f8be357724d94",
    "candidate_plan": {
      "allocation_ref": "initial-plan-v3-binding/1.0.0@9ef301da08ec3614c7e2a4fbbb95a2384f1c870bca84b6b69eeb4e20a1897389",
      "coverage_report_complete": true,
      "physical_work_sets_total": 28,
      "review_state": "REVIEWED",
      "sessions": [
        {
          "duration": {
            "budget_minutes": 75,
            "state": "UNKNOWN"
          },
          "session_id": "session-1",
          "slots": [
            {
              "alternatives": [],
              "intent_id": "initial_quad_v1",
              "prescription": {
                "acceptance_event_id": "leg-extensions-assises:e4",
                "context": {
                  "canonical_exercise_id": "leg-extensions-assises",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:leg-extensions-assises",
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
                "episode_id": "synthetic:episode:leg-extensions-assises",
                "event_id": "leg-extensions-assises:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "leg-extensions-assises",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:leg-extensions-assises",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:leg-extensions-assises",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-1",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_press_v1",
              "prescription": {
                "acceptance_event_id": "chest-press-machine:e4",
                "context": {
                  "canonical_exercise_id": "chest-press-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:chest-press-machine",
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
                "episode_id": "synthetic:episode:chest-press-machine",
                "event_id": "chest-press-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "chest-press-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:chest-press-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:chest-press-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-2",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_row_v1",
              "prescription": {
                "acceptance_event_id": "rowing-chest-supported:e4",
                "context": {
                  "canonical_exercise_id": "rowing-chest-supported",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:rowing-chest-supported",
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
                "episode_id": "synthetic:episode:rowing-chest-supported",
                "event_id": "rowing-chest-supported:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "rowing-chest-supported",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:rowing-chest-supported",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:rowing-chest-supported",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-3",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_hinge_v1",
              "prescription": {
                "acceptance_event_id": "romanian-deadlift-halteres:e4",
                "context": {
                  "canonical_exercise_id": "romanian-deadlift-halteres",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:romanian-deadlift-halteres",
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
                "episode_id": "synthetic:episode:romanian-deadlift-halteres",
                "event_id": "romanian-deadlift-halteres:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "romanian-deadlift-halteres",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:romanian-deadlift-halteres",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:romanian-deadlift-halteres",
                "load_semantics": "PER_IMPLEMENT",
                "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-4",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_vertical_pull_v1",
              "prescription": {
                "acceptance_event_id": "tirage-poulie-haute-prise-neutre:e4",
                "context": {
                  "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:tirage-poulie-haute-prise-neutre",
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
                "episode_id": "synthetic:episode:tirage-poulie-haute-prise-neutre",
                "event_id": "tirage-poulie-haute-prise-neutre:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:tirage-poulie-haute-prise-neutre",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:tirage-poulie-haute-prise-neutre",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-5",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_lateral_delt_v1",
              "prescription": {
                "acceptance_event_id": "elevations-laterales-machine:e4",
                "context": {
                  "canonical_exercise_id": "elevations-laterales-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:elevations-laterales-machine",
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
                "episode_id": "synthetic:episode:elevations-laterales-machine",
                "event_id": "elevations-laterales-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "elevations-laterales-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:elevations-laterales-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:elevations-laterales-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-6",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_calf_v1",
              "prescription": {
                "acceptance_event_id": "releves-mollets-debout-machine:e4",
                "context": {
                  "canonical_exercise_id": "releves-mollets-debout-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:releves-mollets-debout-machine",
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
                "episode_id": "synthetic:episode:releves-mollets-debout-machine",
                "event_id": "releves-mollets-debout-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "releves-mollets-debout-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:releves-mollets-debout-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:releves-mollets-debout-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
                "side": "BILATERAL"
              },
              "slot_id": "session-1-slot-7",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            }
          ]
        },
        {
          "duration": {
            "budget_minutes": 75,
            "state": "UNKNOWN"
          },
          "session_id": "session-2",
          "slots": [
            {
              "alternatives": [],
              "intent_id": "initial_quad_v1",
              "prescription": {
                "acceptance_event_id": "leg-extensions-assises:e4",
                "context": {
                  "canonical_exercise_id": "leg-extensions-assises",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:leg-extensions-assises",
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
                "episode_id": "synthetic:episode:leg-extensions-assises",
                "event_id": "leg-extensions-assises:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "leg-extensions-assises",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:leg-extensions-assises",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:leg-extensions-assises",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-1",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_press_v1",
              "prescription": {
                "acceptance_event_id": "chest-press-machine:e4",
                "context": {
                  "canonical_exercise_id": "chest-press-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:chest-press-machine",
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
                "episode_id": "synthetic:episode:chest-press-machine",
                "event_id": "chest-press-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "chest-press-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:chest-press-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:chest-press-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-2",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_row_v1",
              "prescription": {
                "acceptance_event_id": "rowing-chest-supported:e4",
                "context": {
                  "canonical_exercise_id": "rowing-chest-supported",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:rowing-chest-supported",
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
                "episode_id": "synthetic:episode:rowing-chest-supported",
                "event_id": "rowing-chest-supported:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "rowing-chest-supported",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:rowing-chest-supported",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:rowing-chest-supported",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-3",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_hinge_v1",
              "prescription": {
                "acceptance_event_id": "romanian-deadlift-halteres:e4",
                "context": {
                  "canonical_exercise_id": "romanian-deadlift-halteres",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:romanian-deadlift-halteres",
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
                "episode_id": "synthetic:episode:romanian-deadlift-halteres",
                "event_id": "romanian-deadlift-halteres:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "romanian-deadlift-halteres",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:romanian-deadlift-halteres",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:romanian-deadlift-halteres",
                "load_semantics": "PER_IMPLEMENT",
                "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-4",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_vertical_pull_v1",
              "prescription": {
                "acceptance_event_id": "tirage-poulie-haute-prise-neutre:e4",
                "context": {
                  "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:tirage-poulie-haute-prise-neutre",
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
                "episode_id": "synthetic:episode:tirage-poulie-haute-prise-neutre",
                "event_id": "tirage-poulie-haute-prise-neutre:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:tirage-poulie-haute-prise-neutre",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:tirage-poulie-haute-prise-neutre",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-5",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_lateral_delt_v1",
              "prescription": {
                "acceptance_event_id": "elevations-laterales-machine:e4",
                "context": {
                  "canonical_exercise_id": "elevations-laterales-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:elevations-laterales-machine",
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
                "episode_id": "synthetic:episode:elevations-laterales-machine",
                "event_id": "elevations-laterales-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "elevations-laterales-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:elevations-laterales-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:elevations-laterales-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-6",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            },
            {
              "alternatives": [],
              "intent_id": "initial_calf_v1",
              "prescription": {
                "acceptance_event_id": "releves-mollets-debout-machine:e4",
                "context": {
                  "canonical_exercise_id": "releves-mollets-debout-machine",
                  "context_ref": "gym:test-a",
                  "equipment_ref": "synthetic:device:releves-mollets-debout-machine",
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
                "episode_id": "synthetic:episode:releves-mollets-debout-machine",
                "event_id": "releves-mollets-debout-machine:e3",
                "mode": "OBSERVED_SETTING",
                "setting": {
                  "kind": "MASS_KG",
                  "unit": "kg",
                  "value": 40.0
                }
              },
              "rationale": "Reviewed initial intention and a currently accepted observed setting; not an individual optimum.",
              "selected": {
                "canonical_exercise_id": "releves-mollets-debout-machine",
                "compatibility": "CONFIRMED",
                "compatibility_source_ref": "synthetic:event-0:releves-mollets-debout-machine",
                "context_ref": "gym:test-a",
                "equipment_ref": "synthetic:device:releves-mollets-debout-machine",
                "load_semantics": "MACHINE_DISPLAY_KG",
                "realization_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
                "realization_source_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
                "side": "BILATERAL"
              },
              "slot_id": "session-2-slot-7",
              "substitution_rule_ref": "RECOMPUTE_AND_REVIEW_NO_AUTOMATIC_RESTART"
            }
          ]
        }
      ],
      "zone_model_version": "zones-15-v1",
      "zone_reports": [
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "pecs"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "lats"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "MINOR",
              "slot_id": "session-1-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            },
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "MINOR",
              "slot_id": "session-2-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-7"
          ],
          "zone": "upper_back"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "MINOR",
              "slot_id": "session-1-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            },
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "MINOR",
              "slot_id": "session-2-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-7"
          ],
          "zone": "anterior_delts"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            },
            {
              "canonical_exercise_id": "elevations-laterales-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-6",
              "source_ref": "initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-7"
          ],
          "zone": "lateral_delts"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-4",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-4",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "rear_delts"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71",
                "EV-63"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71",
                "EV-63"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            },
            {
              "canonical_exercise_id": "rowing-chest-supported",
              "evidence_refs": [
                "EV-71",
                "EV-63"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-3",
              "source_ref": "initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773"
            },
            {
              "canonical_exercise_id": "tirage-poulie-haute-prise-neutre",
              "evidence_refs": [
                "EV-71",
                "EV-63"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-5",
              "source_ref": "initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-4",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-4",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "biceps"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            },
            {
              "canonical_exercise_id": "chest-press-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-2",
              "source_ref": "initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "triceps"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "leg-extensions-assises",
              "evidence_refs": [
                "EV-62",
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-1",
              "source_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda"
            },
            {
              "canonical_exercise_id": "leg-extensions-assises",
              "evidence_refs": [
                "EV-62",
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-1",
              "source_ref": "initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "quads"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "hamstrings"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "glutes"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "SECONDARY",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "SECONDARY",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "adductors"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "releves-mollets-debout-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
              "role": "PRIMARY",
              "slot_id": "session-1-slot-7",
              "source_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc"
            },
            {
              "canonical_exercise_id": "releves-mollets-debout-machine",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc",
              "role": "PRIMARY",
              "slot_id": "session-2-slot-7",
              "source_ref": "initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-6"
          ],
          "zone": "calves"
        },
        {
          "absence_basis_ref": null,
          "contributions": [
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-1-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            },
            {
              "canonical_exercise_id": "romanian-deadlift-halteres",
              "evidence_refs": [
                "EV-71"
              ],
              "realization_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1",
              "role": "MINOR",
              "slot_id": "session-2-slot-4",
              "source_ref": "initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1"
            }
          ],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "SUPPORTED_ROLES",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "abs"
        },
        {
          "absence_basis_ref": null,
          "contributions": [],
          "limitations": [
            "Qualitative curated roles only; missing roles are unresolved, not biological zero."
          ],
          "role_status": "UNKNOWN",
          "unresolved_slot_ids": [
            "session-1-slot-1",
            "session-1-slot-2",
            "session-1-slot-3",
            "session-1-slot-4",
            "session-1-slot-5",
            "session-1-slot-6",
            "session-1-slot-7",
            "session-2-slot-1",
            "session-2-slot-2",
            "session-2-slot-3",
            "session-2-slot-4",
            "session-2-slot-5",
            "session-2-slot-6",
            "session-2-slot-7"
          ],
          "zone": "hip_flexors"
        }
      ]
    },
    "confidence": {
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
      "feasibility": "CONFIRMED",
      "individual_response": "NOT_ESTIMATED",
      "limitations": [
        "Observed setting accepted provisionally, not measured true RIR or individual optimum.",
        "Uncertain time including preparation/operations; no guarantee of completing the plan in budget.",
        "Qualitative roles with unresolved regions; no clinical clearance, runtime or session command."
      ]
    },
    "contract_version": "first-plan-recommendation/3.0.0",
    "effective_science_digest": "10e92afb04cd1b14036f5c21e4b3f755a7ac58eddd2cb369be99a355de05b5b9",
    "engine_version": "initial-policy-producer/3.0.0",
    "full_evaluation_fingerprint": "22485bdab0494e689b790c5ca3f58555f6263e3f062332d634208743c35864bb",
    "generated_at": "2026-11-07T12:00:00Z",
    "observation_fingerprint": "2bb62ff045c5321dc4d58a304fd4847dc4e2c9069b30e96f16161073a484349b",
    "plan_time_fingerprint": "7390eff11e8abc99abb6bab14b6ef59d081db1fb591088a35df2e695d26e1a12",
    "policy_version": "initial-hypertrophy-policy/1.0.0-limited",
    "request_fingerprint": "bd9fa0f347ca7ac7889768ca5f6641d6acef4b9adc7ea2b1e330bb6d1232c1bd",
    "revocation_check_ref": "initial-policy-v3-admission-registry/1.0.0@602ff0d32ebc625b4c9474660b5b36ee9983c4c598f16ae9b1269e67e5cea50f#initial-plan-v3-binding/1.0.0",
    "scientific_issues": [],
    "scientific_readiness": "SCIENTIFICALLY_READY",
    "snapshot_ref": "fixture-blueprint-v1",
    "source_revision": "CONTRACT_EXAMPLE:historical-fixture",
    "start_permission": "REQUIRES_TIME_ACK",
    "start_policy_ref": "initial-plan-exploration/1.0.0",
    "subject_ref": "subject:synthetic-a",
    "time_assessments": [
      {
        "assumption_refs": [],
        "duration": {
          "budget_minutes": 75,
          "state": "UNKNOWN"
        },
        "known_rest_floor_seconds": 750.0,
        "limitations": [
          "Partial rest floor only; unknown work/preparation/operations are not zero."
        ],
        "policy_ref": null,
        "session_id": "session-1",
        "state": "BUDGET_UNCERTAIN",
        "unknown_components": [
          "WORK_DURATION",
          "WARM_UP",
          "OPERATIONAL_OVERHEAD",
          "PERSONAL_EXECUTION"
        ]
      },
      {
        "assumption_refs": [],
        "duration": {
          "budget_minutes": 75,
          "state": "UNKNOWN"
        },
        "known_rest_floor_seconds": 750.0,
        "limitations": [
          "Partial rest floor only; unknown work/preparation/operations are not zero."
        ],
        "policy_ref": null,
        "session_id": "session-2",
        "state": "BUDGET_UNCERTAIN",
        "unknown_components": [
          "WORK_DURATION",
          "WARM_UP",
          "OPERATIONAL_OVERHEAD",
          "PERSONAL_EXECUTION"
        ]
      }
    ],
    "used_fields": [
      "objective",
      "population_scope",
      "sessions_per_week",
      "session_budgets_minutes",
      "limitations",
      "excluded_exercise_ids"
    ]
  },
  "refused": {
    "acknowledgment": null,
    "admission_refs": [
      "docs/science/sci-p02-initial-policy/stage2-v3/authority/ADMISSION.md",
      "docs/science/sci-p02-initial-policy/stage2-v3/authority/SCI_REVIEW.md"
    ],
    "as_of": "2026-11-07T12:00:00Z",
    "assessment": {
      "conflicting_fields": [],
      "missing_fields": [
        "objective"
      ],
      "requirement_profile_id": "first-bodybuilding-inputs/2.0.0",
      "state": "INSUFFICIENT"
    },
    "binding_digest": "9ef301da08ec3614c7e2a4fbbb95a2384f1c870bca84b6b69eeb4e20a1897389",
    "binding_ref": "initial-plan-v3-binding/1.0.0",
    "bundle_digest": "78b3e5d99fe05093d6141678fd40f16e744b88d3d87405f14b0f8be357724d94",
    "candidate_plan": null,
    "confidence": {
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
      "feasibility": "UNKNOWN",
      "individual_response": "NOT_ESTIMATED",
      "limitations": [
        "Observed setting accepted provisionally, not measured true RIR or individual optimum.",
        "Uncertain time including preparation/operations; no guarantee of completing the plan in budget.",
        "Qualitative roles with unresolved regions; no clinical clearance, runtime or session command."
      ]
    },
    "contract_version": "first-plan-recommendation/3.0.0",
    "effective_science_digest": "10e92afb04cd1b14036f5c21e4b3f755a7ac58eddd2cb369be99a355de05b5b9",
    "engine_version": "initial-policy-producer/3.0.0",
    "full_evaluation_fingerprint": "341a402dca036491fdb469d6db4cca2af0c54095d4886d102c9993830e6c46ef",
    "generated_at": "2026-11-07T12:00:00Z",
    "observation_fingerprint": "e2138395cb5c9c2d2c4457fdbb74e977f0a47cfbabe97e07f1eda1d24c039b29",
    "plan_time_fingerprint": null,
    "policy_version": "initial-hypertrophy-policy/1.0.0-limited",
    "request_fingerprint": "67ae91ecddb426a19a5645ff2a5cd0ed7b1d55a8a7c692f8b760d21b132b634d",
    "revocation_check_ref": "initial-policy-v3-admission-registry/1.0.0@602ff0d32ebc625b4c9474660b5b36ee9983c4c598f16ae9b1269e67e5cea50f#initial-plan-v3-binding/1.0.0",
    "scientific_issues": [
      {
        "blocking": true,
        "code": "REQUIRED_INPUT_MISSING",
        "explanation": "INSUFFICIENT",
        "field_refs": [
          "objective"
        ],
        "gate_ref": null,
        "source_refs": []
      }
    ],
    "scientific_readiness": "INSUFFICIENT_DATA",
    "snapshot_ref": "fixture-blueprint-v1",
    "source_revision": "CONTRACT_EXAMPLE:historical-fixture",
    "start_permission": "DENIED",
    "start_policy_ref": null,
    "subject_ref": "subject:synthetic-a",
    "time_assessments": [],
    "used_fields": [
      "objective",
      "population_scope",
      "sessions_per_week",
      "session_budgets_minutes",
      "limitations",
      "excluded_exercise_ids"
    ]
  }
} as const;
const FIRST_USE_NAMES:Record<string,string> = {
  "leg-extensions-assises": "Leg extension assis machine",
  "chest-press-machine": "Chest press machine",
  "rowing-chest-supported": "Rowing chest-supported (coudes ouverts)",
  "romanian-deadlift-halteres": "Soulevé de terre roumain haltères",
  "tirage-poulie-haute-prise-neutre": "Tirage poulie haute prise neutre serrée",
  "elevations-laterales-machine": "Élévations latérales machine",
  "releves-mollets-debout-machine": "Mollets debout machine"
};
// Supplementary control, never a new reference ID. Unmodified execution DTO
// captured from canonical owned inventory2/evaluate/START. The 17.5/9 fact is
// reconstructed synthetic UI data, matching the Root test, not a server command.
const JOURNAL_PROOF_SOURCE = {"contract_version":"first-session-runtime/3.0.0","versions":{"runtime":"first-session-runtime/3.0.0","request":"first-plan-request/3.0.0","result":"first-plan-recommendation/3.0.0","execution":"first-plan-execution/3.0.0","calibration":"first-calibration-encounter/1.0.0"},"owner_id":1,"execution":{"contract_version":"first-plan-execution/3.0.0","server_now":"2026-12-19T20:13:57.286620+00:00","session_id":1,"status":"in_progress","started_at":"2026-12-19T20:13:56.493814+00:00","ended_at":null,"excluded_from_stats":false,"cursor":{"exercise_index":0,"set_index":0,"set_id":1},"exercises":[{"se_id":1,"slot_id":"session-1-slot-1","canonical_exercise_id":"leg-extensions-assises","intent_id":"initial_quad_v1","prescription":{"acceptance_event_id":"8698e8fc-63e6-4d0f-8fa3-464701a2778e","context":{"canonical_exercise_id":"leg-extensions-assises","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@c05c6596f8f5578bad0b322db8644ebd8f37e319e733d8099a1f4ea18934bdda","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":90,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"ff67ce51-4133-42dd-bc7f-5c4530981afe","event_id":"6bd4066d-3b55-4710-af1f-2137b585c7c0","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":17.0}},"sets":[{"set_id":1,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":90}},{"set_id":2,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":2,"slot_id":"session-1-slot-2","canonical_exercise_id":"chest-press-machine","intent_id":"initial_press_v1","prescription":{"acceptance_event_id":"ee87ae0b-0446-48bc-a6d9-73d060642af3","context":{"canonical_exercise_id":"chest-press-machine","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@477c8e570e9260cdf20a3b6502490d68c7243059d526d0734ae68568f5ef9642","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":120,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"da84df23-4ad0-47fb-9054-d3092d3dabc3","event_id":"9a4f0b32-9ac7-4f7e-b3f1-0eae785f772b","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":18.0}},"sets":[{"set_id":3,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":120}},{"set_id":4,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":3,"slot_id":"session-1-slot-3","canonical_exercise_id":"rowing-chest-supported","intent_id":"initial_row_v1","prescription":{"acceptance_event_id":"e2a13969-945d-461c-9114-7c59313968e7","context":{"canonical_exercise_id":"rowing-chest-supported","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@f65ee15f870e8d6c57dafa5bc9afa359ec2d774272f704a2cfd6884c61a6f773","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":120,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"5b708ddc-20b6-4352-9078-34181b7ddbb2","event_id":"a130fe22-43fb-427b-901e-126a2f2bfb49","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":19.0}},"sets":[{"set_id":5,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":120}},{"set_id":6,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":4,"slot_id":"session-1-slot-4","canonical_exercise_id":"romanian-deadlift-halteres","intent_id":"initial_hinge_v1","prescription":{"acceptance_event_id":"52c42a84-f4b4-47f0-a28d-2a9b08249229","context":{"canonical_exercise_id":"romanian-deadlift-halteres","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"PER_IMPLEMENT","realization_ref":"initial-candidate-realisation/1.0.0@b857f3bdb563e90e2a84f17403d407d3eb4936fa183bddf05c2d7cd7f15d29f1","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":120,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"d94bc97c-26b5-4b83-9916-5cfaa6295de7","event_id":"8a5451a9-f89a-42cf-9b48-273b51ca0a6c","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":20.0}},"sets":[{"set_id":7,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":120}},{"set_id":8,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":5,"slot_id":"session-1-slot-5","canonical_exercise_id":"tirage-poulie-haute-prise-neutre","intent_id":"initial_vertical_pull_v1","prescription":{"acceptance_event_id":"a4b11b78-c14e-41b3-b1a7-475b383e2c1e","context":{"canonical_exercise_id":"tirage-poulie-haute-prise-neutre","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@0e07dc7086decdddf1411bc1821ef3a1dc987b227fa43ef43396c1dd4c50a234","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":120,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"e146ce28-7c8d-482f-8225-28ecb7238683","event_id":"62d92974-5630-4fe4-8b84-35a8fbddd62a","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":21.0}},"sets":[{"set_id":9,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":120}},{"set_id":10,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":6,"slot_id":"session-1-slot-6","canonical_exercise_id":"elevations-laterales-machine","intent_id":"initial_lateral_delt_v1","prescription":{"acceptance_event_id":"7c125adb-eeb5-4c98-9663-6331d894e55f","context":{"canonical_exercise_id":"elevations-laterales-machine","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@07e1300036de7f302e8b2c76303f731a9cd050f11658487f215659e0ec8eb5cf","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":90,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"22344f19-24b0-4cf3-8f03-595c6a4d9756","event_id":"90f989b8-367c-4d0c-8051-b9b01e01ee2f","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":22.0}},"sets":[{"set_id":11,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":90}},{"set_id":12,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"SETUP_NEXT_EXERCISE","duration_seconds":null}},{"se_id":7,"slot_id":"session-1-slot-7","canonical_exercise_id":"releves-mollets-debout-machine","intent_id":"initial_calf_v1","prescription":{"acceptance_event_id":"597ab833-eccd-46b6-9f7c-371e1bb89401","context":{"canonical_exercise_id":"releves-mollets-debout-machine","context_ref":"synthetic:actual-room","equipment_ref":"synthetic:device","load_semantics":"MACHINE_DISPLAY_KG","realization_ref":"initial-candidate-realisation/1.0.0@650be74db4ab9e31eb4fabdf21e99637159e345ebd8be40bd89287dcb94da1cc","side":"BILATERAL"},"dose":{"evidence_refs":["EV-01","EV-04","EV-11","EV-14","EV-15","EV-16","EV-54","EV-55","EV-80"],"max_reps":12,"min_reps":8,"rest_seconds":90,"rir_target":2.0,"source_ref":"initial-hypertrophy-policy/0.2.0-partially-admitted","work_sets":2},"episode_id":"783e630c-b4ae-484d-a9fa-a9043035a85a","event_id":"1ea67745-219b-457f-84a7-eba0f0278262","mode":"OBSERVED_SETTING","setting":{"kind":"MASS_KG","unit":"kg","value":23.0}},"sets":[{"set_id":13,"set_index":1,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":{"kind":"REST_THEN_SET","duration_seconds":90}},{"set_id":14,"set_index":2,"kind":"work","completed":false,"reps":null,"completed_at":null,"observation":null,"revision":0,"transition_after_set":null}],"transition_after_exercise":{"kind":"BILAN","duration_seconds":null}}],"applicability":{"state":"CURRENT","reason":null,"authority_generation":1,"source_revision":50},"observation_only":false,"allowed_actions":["RECORD_FACT","FINISH","PAUSE","ABANDON","NEXT_WORK_SET"],"evaluation_ref":"e7746ed5-74c3-437e-99a8-8dccebc14be1","binding_digest":"ba723cff26c40900b899859af5a6c7ede994f785466ecf2c3d1d21b30c381edc","scientific_session_id":"session-1","derived_metrics":"NON_EVALUABLE"}} as const;
function JournalReadbackProof(p:{readback:boolean}){
 const [,paint]=useState(0);
 const controller=useMemo(()=>{
  const envelope=JSON.parse(JSON.stringify(JOURNAL_PROOF_SOURCE)),execution=envelope.execution,exercise=execution.exercises[0],set=exercise.sets[0];
  const fact={setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:{...exercise.prescription.context},reps:9,completed:true,performed_at:execution.server_now,performed_at_estimated:true};
  const op={owner_id:envelope.owner_id,session_id:execution.session_id,se_id:exercise.se_id,set_id:set.set_id,op_id:'visual-journal-one-op-not-executed',local_revision:1,expected_server_revision:0,fact,performed_at_estimated:true,recorded_at_ms:0,state:'acked'};
  const state={profile:'PLAN_V3',local_version:'first-session-local/3.0.0',owner_id:envelope.owner_id,phase:'PAUSED',intent:null,execution,source:{},drafts:{},local_facts:{[String(set.set_id)]:{op_id:op.op_id,fact,local_revision:1,expected_server_revision:0,sync:'acked'}}};
  const read=()=>{Object.assign(set,{observation:JSON.parse(JSON.stringify(fact)),revision:1,completed:true,reps:9,completed_at:fact.performed_at});};if(p.readback)read();
  return {state,active:true,loading:false,notice:null,localOperations:[op],capabilities:{supported_realizations:Object.entries(FIRST_USE_NAMES).map(([candidate_id,display_name])=>({candidate_id,display_name}))},refreshExecution:async()=>{read();paint(n=>n+1);},recordFact:NO_COMMAND,resolveRefusal:NO_COMMAND} as unknown as FirstUseV3Controller;
 },[p.readback]);
 return <PlanV3JournalScreen controller={controller} onBack={NOOP} onSync={async()=>{}}/>;
}
export function FirstUseJourneyFixture(p:{id:string}):React.ReactElement{
 const nativeURL=useURL(),webSearch=(globalThis as {location?:{search?:string}}).location?.search??'';
 const journalProof=new URLSearchParams(webSearch).get('journal-proof')??(nativeURL?parse(nativeURL).queryParams?.['journal-proof']:undefined);
 const window=useWindowDimensions(),[,paint]=useState(0),[profileOpen,setProfileOpen]=useState(false),[preferencesOpen,setPreferencesOpen]=useState(false);
 const kind=p.id.replace(/^first-use-/,'').replace(/-(360|480)$/,'');
 const preferences=useMemo(()=>{
  let value=JSON.parse(JSON.stringify(preferenceSource)) as TrainingDeclarationsSnapshot;
  return {read:async()=>({state:'confirmed' as const,value}),save:async(declarations:TrainingDeclarations)=>{
   if(kind==='profile-insufficient')return {state:'unknown' as const};
   value={...value,declarations:JSON.parse(JSON.stringify(declarations))};return {state:'confirmed' as const,value};
  }};
 },[kind]);
 const controller=useMemo(()=>{
  const state:PlanV3Stored={profile:'PLAN_V3',local_version:'first-session-local/3.0.0',owner_id:7,phase:'FIRST_USE',intent:kind==='start-unknown'?{request_id:'fixture-existing-intent',state:'unknown',command:{} as any,receipt:null}:null,execution:null,local_facts:{},drafts:{},source:{declarations:{owner_id:7,contract_version:'first-session-runtime/3.0.0',versions:V3_VERSIONS,source_revision:3,blueprint:JSON.parse(JSON.stringify(FIRST_USE_DATA.blueprint))}}};
  let evaluation=0;
  return {state,active:true,loading:false,notice:null,capabilities:{controlled_test_available:true,supported_realizations:Object.entries(FIRST_USE_NAMES).map(([candidate_id,display_name])=>({candidate_id,display_name,realization_ref:'fixture-description-only',initial_guidance_supported:false}))},
   newCalibrationDraftRef:()=> 'fixture-local-draft',saveCalibrationDraft:async()=>{},calibrationDraft:()=>null,
   load:async()=>{},reconcileStart:async()=>{},retryStartExplicitly:NO_COMMAND,saveDeclarations:NO_COMMAND,start:NO_COMMAND,acknowledgeTime:NO_COMMAND,
   evaluate:async()=>{state.source.evaluation={evaluation_ref:`fixture-evaluation-${++evaluation}`,recommendation:JSON.parse(JSON.stringify(kind==='proposal-refused'?FIRST_USE_DATA.refused:FIRST_USE_DATA.ready))} as EvaluationV3;paint(n=>n+1);}
  } as unknown as FirstUseV3Controller;
 },[kind]);
 if(!FIRST_USE_CANDIDATES.some(id=>id===p.id))return <Text testID="first-use-unknown">État de banc non admis</Text>;
 const width=Platform.OS==='web'?Number(p.id.slice(-3)):window.width,height=Platform.OS==='web'?844:window.height;
 const declarations={owner_id:7,contract_version:'first-session-runtime/3.0.0' as const,versions:V3_VERSIONS,source_revision:3,blueprint:JSON.parse(JSON.stringify(kind==='profile-insufficient'?FIRST_USE_DATA.insufficient_blueprint:FIRST_USE_DATA.blueprint))};
 let content:React.ReactNode;
 if(journalProof==='acked'||journalProof==='readback'){
  content=<JournalReadbackProof readback={journalProof==='readback'}/>;
 }else if(preferencesOpen){
  content=<TrainingPreferencesScreen client={preferences} onClose={()=>setPreferencesOpen(false)} onReconnect={NOOP}/>;
 }else if(kind==='mission-first-use'){
  const value=decodeMissionAction({contract_version:'mission-action/1.0.0',owner_id:7,requested_path:'FIRST_USE',observed_at:'2026-12-19T10:00:00Z',reason:null,state:'FIRST_USE',source:'OWNED_FIRST_USE',primary_action:{kind:'OPEN_FIRST_USE'},payload:{execution_profile:'first-plan-execution/3.0.0',calibration_inventory:'plan-calibration-inventory/2.0.0',source_revision:'blueprint-source/3'}},7,'FIRST_USE',true);
  if(!value)throw Error('invalid first-use visual data');
  content=<MissionActionHost read={{state:'confirmed',value}} path="FIRST_USE" local={null} onAction={NO_COMMAND} onVerify={NO_COMMAND} onSelectPath={NOOP} onOpenJournal={NOOP} historical={null} onMuscleWork={NOOP}/>;
 }else if(kind==='profile-readback'&&!profileOpen){
  content=<AccountSettingsScreen username="Compte synthétique" onPreparation={()=>setProfileOpen(true)} onPreferences={()=>setPreferencesOpen(true)} onPassword={NOOP} onSignOut={NOOP}/>;
 }else if(kind.startsWith('profile-')||kind==='read-unavailable'){
  content=<TrainingPreparationOverview declarations={kind==='read-unavailable'?null:declarations} loading={false} notice={kind==='read-unavailable'?'La lecture de tes informations est indisponible.':null} onReload={NOOP} onPreferences={()=>setPreferencesOpen(true)} onPreparation={kind==='read-unavailable'?undefined:NOOP} onBack={NOOP}/>;
 }else content=<PlanV3FirstUseScreen controller={controller} onExit={NOOP} onPreferences={()=>setPreferencesOpen(true)}/>;
 const body=<View testID="first-use-fixture" accessibilityLabel={`Banc synthétique ${p.id}, plateforme ${Platform.OS}, fontScale ${window.fontScale}`} style={{width,height,backgroundColor:'#121418'}}>{content}</View>;
 if(Platform.OS!=='web')return <SafeAreaProvider>{body}</SafeAreaProvider>;
 return <SafeAreaFrameContext.Provider value={{x:0,y:0,width,height}}><SafeAreaInsetsContext.Provider value={{top:0,bottom:0,left:0,right:0}}>{body}</SafeAreaInsetsContext.Provider></SafeAreaFrameContext.Provider>;
}
