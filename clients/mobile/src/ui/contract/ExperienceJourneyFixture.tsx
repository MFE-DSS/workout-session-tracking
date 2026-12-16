/** Structural native review only. No network, storage, automatic command or permission producer. */
import React,{useMemo} from 'react';
import {Text,View} from 'react-native';
import {SafeAreaFrameContext,SafeAreaInsetsContext} from 'react-native-safe-area-context';
import type {PlanV3Stored,ExecutionV3} from '../../domain/planV3Types';
import type {FirstUseV3Controller} from '../../api/firstUseV3';
import type {HistoryPage} from '../../api/trainingHistory';
import type {ContextReader} from '../contextual/referenceRead';
import {ContextualInstrument} from '../contextual/ContextualInstrument';
import {contextTarget} from '../contextual/referenceModel';
import {PlanV3JournalScreen} from '../plan/PlanV3JournalScreen';
import {ExperienceScreen} from '../experience/ExperienceScreen';
import {SessionOutline} from '../experience/SessionOutline';
import {LibraryScreen} from '../library/LibraryScreen';
import {Action} from '../experience/Action';
import {palette,typography} from '../experience/tokens';
import {EXPERIENCE_ARCHIVED_SOURCE} from './fixtures';
const NOOP=()=>undefined;
const READ_ONLY=async()=>{throw Error('READ_ONLY_STRUCTURAL_FIXTURE_NO_COMMAND');};
export function experienceScenario(id:string){
 const match=/^experience-(.+)-(360|480)(-200)?$/.exec(id);if(!match)return null;
 const kind=match[1],width=Number(match[2]),execution=JSON.parse(JSON.stringify(EXPERIENCE_ARCHIVED_SOURCE.execution)) as ExecutionV3;
 const exercise=execution.exercises.find(e=>e.se_id===15)!,set=exercise.sets.find(s=>s.set_id===29)!,fact=JSON.parse(JSON.stringify(set.observation));
 const state:PlanV3Stored={profile:'PLAN_V3',local_version:'first-session-local/3.0.0',owner_id:3,phase:'PAUSED',execution,intent:null,source:{},drafts:{},local_facts:{}};
 // Reconstructed before-S1 states. No original UUID is supplied or replayed.
 const completed=kind==='entry-readback'||kind==='journal'||kind==='next';
 if(!completed){set.completed=false;set.revision=0;set.observation=null;set.reps=null;set.completed_at=null;}
 const pending=kind==='entry-local-pending',ack=kind==='entry-ack-unread',refused=kind==='entry-refused';
 if(pending||ack||refused)state.local_facts['29']={op_id:'structural-fixture-not-an-executed-command',fact,local_revision:1,expected_server_revision:0,sync:pending?'saved_local':ack?'acked':'failed'};
 const target=contextTarget(state,29);if(!target)return null;
 const controller={state,active:true,loading:false,notice:null,localOperations:[],capabilities:{supported_realizations:execution.exercises.map(e=>({candidate_id:e.canonical_exercise_id,display_name:e.se_id===15?'Leg extension assis machine':e.canonical_exercise_id}))},eventTime:()=>({epochMs:Date.parse(fact.performed_at),estimated:true}),recordFact:READ_ONLY,refreshExecution:async()=>{},beginNext:READ_ONLY,confirmSetup:READ_ONLY,resolveRefusal:READ_ONLY} as unknown as FirstUseV3Controller;
 const page={owner_id:3,read_id:'structural-fixture-no-live-read',rows_read_at:execution.server_now,entries:[{session_id:3,execution_profile:'SCI_V3',descriptor:{execution_profile:'SCI_V3',binding_digest:target.binding}}],completeness:'COMPLETE',next_cursor:null} as unknown as HistoryPage;
 const reader:ContextReader={sessions:async()=>ack?{state:'unknown'}:{state:'confirmed',value:page},detail:async()=>({state:'confirmed',value:{kind:'SCI',execution}})};
 return {kind,width,state,execution,controller,reader,target,fontScale:match[3]?2:1};
}
export function ExperienceJourneyFixture(p:{id:string}){
 const f=useMemo(()=>experienceScenario(p.id),[p.id]);if(!f)return <Text>Fixture Carnet inconnue</Text>;
 let child:React.ReactNode;
 if(f.kind==='programmes-resume')child=<LibraryScreen state={{index:{status:'unavailable',previous:false},detail:{status:'idle',previous:false},selectedRef:null,view:'INDEX'}} opening={{phase:'idle'}} query={{section:'all',zone:null}} existingSession={{session_id:3,session_profile:'PLAN_V3'}} existingSessionPresentation={{ownerId:3,sessionId:3,sessionProfile:'PLAN_V3',name:'Première séance'}} onFilter={NOOP} onRefresh={NOOP} onMore={NOOP} onSelect={NOOP} onBack={NOOP} onAskStart={NOOP} onConfirm={NOOP} onVerify={NOOP} onResume={NOOP} onCancel={NOOP} onResumeExisting={NOOP}/>;
 else if(f.kind==='journal')child=<PlanV3JournalScreen controller={f.controller} onBack={NOOP} onSync={async()=>{}}/>;
 else if(f.kind==='structure')child=<ExperienceScreen title="Structure"><SessionOutline title="Première séance" rows={f.execution.exercises.map(e=>({id:String(e.se_id),label:e.se_id===15?'Leg extension assis machine':e.canonical_exercise_id,secondary:`${e.sets.length} séries prescrites`,current:e.se_id===15,series:e.sets.map(s=>({id:String(s.set_id),label:`Série ${s.set_index}`,statusLabel:s.completed?'Fait serveur conservé':'Non renseignée'}))}))} onReturn={NOOP}/></ExperienceScreen>;
 else if(f.kind==='next')child=<ExperienceScreen title="Première séance" subtitle="Suite à vérifier"><Text style={typography.body}>Série 1 enregistrée. La série 2 reste distincte et non renseignée.</Text><Text style={typography.label}>Repos prescrit : 90 s. Durée observée non fournie. Aucune permission actuelle n’est établie par cette démonstration.</Text><Action kind="primary" label="Vérifier la suite disponible" onPress={NOOP}/></ExperienceScreen>;
 else child=<ContextualInstrument controller={f.controller} target={f.target} reader={f.reader} revision={1} current={()=>true} serverNowMs={Date.parse(f.execution.server_now)} onSync={async()=>{}} onExit={NOOP} onJournal={NOOP} onSubmitted={NOOP} onContinue={NOOP}/>;
 return <SafeAreaFrameContext.Provider value={{x:0,y:0,width:f.width,height:844}}><SafeAreaInsetsContext.Provider value={{top:47,bottom:34,left:0,right:0}}><View key={p.id} testID="contract-experience-candidate" style={{width:f.width,height:844,backgroundColor:palette.canvas}}>{child}</View></SafeAreaInsetsContext.Provider></SafeAreaFrameContext.Provider>;
}
