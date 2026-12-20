/** Owned factual history. A refusal remains evidence; choosing server state is explicit. */
import React,{useState} from 'react';
import {Text,View} from 'react-native';
import type {FirstUseV3Controller} from '../../api/firstUseV3';
import {currentSetFactV3} from '../../domain/planV3Workout';
import type {ExecutionV3} from '../../domain/planV3Types';
import {AccountField} from '../account/AccountFrame';
import {Action,type ActionProps} from '../experience/Action';
import {ExperienceScreen} from '../experience/ExperienceScreen';
import {FactRow} from '../experience/FactRow';
import {ReceiptStatus} from '../experience/ReceiptStatus';
import {typography} from '../experience/tokens';
const type={body:typography.body,small:typography.label,bodyStrong:{...typography.body,fontWeight:'600' as const}};
const AccountLink=(p:Omit<ActionProps,'kind'>)=><Action {...p} kind="navigation"/>;
const PrimaryAction=(p:Omit<ActionProps,'kind'>)=><Action {...p} kind="primary"/>;
const AccountMessage=(p:{text:string;alert?:boolean})=><Text selectable accessibilityLiveRegion="polite" style={typography.label}>{p.text}</Text>;


import {settingDescriptionV3} from './settingV3';
import {runtimeNoticeV3} from './PlanV3Messages';
const states:Record<string,string>={unrecorded:'Aucun fait enregistré',server:'Fait serveur conservé',acked:'Reçu par le serveur · lecture à vérifier',saved_local:'Conservé sur cet appareil · envoi à vérifier',pending:'En attente',inflight:'Résultat inconnu',failed:'Refusé · résolution nécessaire',resolved:'Refus conservé · version serveur retenue'};
type JournalExercise=ExecutionV3['exercises'][number];
/** Presentation only: keep the execution helper and immutable ACK history intact. */
function journalFact(c:FirstUseV3Controller,exercise:JournalExercise,set:JournalExercise['sets'][number]){
 const state=c.state!,execution=state.execution!,base=currentSetFactV3(state,set);
 const local=state.local_facts[String(set.set_id)];
 if(local?.sync!=='acked')return base;
 // A later server revision must pass the same checks as the expected next one.
 // The shared execution projection must not pre-authorize this Journal view.
 const actual={completed:local.fact.completed,reps:local.fact.reps,observation:local.fact,completed_at:local.fact.performed_at,sync:'acked' as const};
 const rows=(c.localOperations??[]).filter(row=>row.op_id===local.op_id);
 const op=rows[0],fact=set.observation,setting=fact?.setting,context=fact?.context,prescribed=exercise.prescription.context;
 const positive=(n:number)=>Number.isSafeInteger(n)&&n>0;
 if(!local||rows.length!==1||!op||op.state!=='acked'||op.owner_id!==state.owner_id||op.session_id!==execution.session_id||op.se_id!==exercise.se_id||op.set_id!==set.set_id
  ||!positive(state.owner_id)||!positive(execution.session_id)||!positive(exercise.se_id)||!positive(set.set_id)
  ||op.local_revision!==local.local_revision||op.expected_server_revision!==local.expected_server_revision
  ||!Number.isSafeInteger(local.expected_server_revision)||local.expected_server_revision<0||!Number.isSafeInteger(set.revision)||set.revision<local.expected_server_revision+1
  ||execution.exercises.filter(e=>e.se_id===exercise.se_id).length!==1||execution.exercises.flatMap(e=>e.sets).filter(s=>s.set_id===set.set_id).length!==1
  ||!fact||!context||exercise.canonical_exercise_id!==context.canonical_exercise_id||context.side!=='BILATERAL'
  ||!['TOTAL_EXTERNAL','PER_IMPLEMENT','MACHINE_DISPLAY_KG'].includes(context.load_semantics)
  ||!(['canonical_exercise_id','context_ref','equipment_ref','realization_ref','side','load_semantics'] as const).every(k=>typeof context[k]==='string'&&Boolean(context[k]?.trim())&&context[k]===prescribed[k])
  ||!setting||setting.kind!=='MASS_KG'||setting.unit!=='kg'||typeof setting.value!=='number'||!Number.isFinite(setting.value)||setting.value<0
  ||typeof fact.completed!=='boolean'||fact.completed!==set.completed||fact.reps!==set.reps
  ||(fact.reps===null?fact.completed:!Number.isSafeInteger(fact.reps)||fact.reps<0)
  ||typeof fact.performed_at!=='string'||!Number.isFinite(Date.parse(fact.performed_at))
  ||fact.completed&&(!set.completed_at||!Number.isFinite(Date.parse(set.completed_at))))return actual;
 return {completed:set.completed,reps:set.reps,observation:fact,completed_at:set.completed_at,sync:'server' as const};
}
export function PlanV3JournalScreen(p:{controller:FirstUseV3Controller;onBack:()=>void;onSync:()=>Promise<void>}){
 const [sources,setSources]=useState<Set<number>>(()=>new Set());
 const c=p.controller,[editing,setEditing]=useState<number|null>(null),[load,setLoad]=useState(''),[reps,setReps]=useState(''),[completed,setCompleted]=useState(true),[notice,setNotice]=useState<string|null>(null);
 const state=c.state!,ex=state.execution!;
 const run=(task:()=>Promise<unknown>)=>{setNotice(null);void task().catch(()=>setNotice('La réponse reste à vérifier. Les faits locaux sont conservés.'));};
 return <ExperienceScreen title="Journal de cette séance" leading={<Action testID="account-back" kind="navigation" label="Retour à la série" onPress={p.onBack}/>} footer={<>
  {notice||c.notice?<AccountMessage alert text={runtimeNoticeV3(notice??c.notice)!}/>:null}
  <AccountLink label="Synchroniser et relire" disabled={c.loading} onPress={()=>run(async()=>{await p.onSync();await c.refreshExecution();})}/>
 </>}>

  {ex.exercises.map(exercise=><View key={exercise.se_id} style={{gap:12}}>
   <Text style={type.bodyStrong}>{c.capabilities?.supported_realizations?.find(x=>x.candidate_id===exercise.canonical_exercise_id)?.display_name??exercise.canonical_exercise_id}</Text>
   {exercise.sets.map(set=>{
    const actual=journalFact(c,exercise,set),fact=actual.observation;
    const receipt=actual.sync==='server'&&!fact?'unrecorded':actual.sync;
    const operations=(c.localOperations??[]).filter(row=>row.set_id===set.set_id),refused=operations.some(row=>row.state==='failed');
    return <View key={set.set_id} style={{gap:6,paddingVertical:8}}>
     <FactRow seriesLabel={`Série ${set.set_index}`} valueLabel={fact?`${settingDescriptionV3(fact.setting,fact.context).replace(/(\d)\.(\d)/g,'$1,$2')} · ${fact.reps===null?'Répétitions inconnues':fact.reps+' reps faites'}`:null} unitLabel={null} statusLabel={actual.sync==='server'?(actual.completed?'Réalisation serveur confirmée':'Réalisation non confirmée'):'Réalisation déclarée'} onOpenSources={()=>setSources(old=>{const next=new Set(old);if(next.has(set.set_id))next.delete(set.set_id);else next.add(set.set_id);return next;})}/>
     <ReceiptStatus code={receipt} label={states[receipt]??'Qualification inconnue'}/>
     {sources.has(set.set_id)?<View style={{gap:6}}>
      <Text selectable style={type.small}>Propriétaire {state.owner_id} · séance {ex.session_id} · exercice {exercise.se_id} · série {set.set_id} · version serveur {set.revision}</Text>
      <Text selectable style={type.small}>Identité canonique · {exercise.canonical_exercise_id}</Text>
      {fact?<><Text selectable style={type.small}>{fact.context.equipment_ref} · {fact.context.context_ref}</Text><Text selectable style={type.small}>{fact.performed_at_estimated?'Date estimée · ':actual.completed_at&&Date.parse(actual.completed_at)!==Date.parse(fact.performed_at)?'Date ajustée par le serveur · ':''}{actual.completed_at??fact.performed_at}</Text></>:null}
      {operations.map(row=><Text key={row.op_id} selectable style={type.small}>Commande {row.op_id} · révision locale {row.local_revision} · {states[row.state]??row.state}</Text>)}
      <Text style={type.small}>Une correction crée une nouvelle version ; les refus et les faits sources restent conservés.</Text>
     </View>:null}
     {operations.filter(row=>['failed','resolved'].includes(row.state)).map(row=><View key={row.op_id} style={{gap:4}}>
      <Text style={type.small}>{states[row.state]} · opération locale {row.local_revision}</Text>
      <Text selectable style={type.small}>{settingDescriptionV3(row.fact.setting,row.fact.context)} · {row.fact.reps===null?'Répétitions inconnues':row.fact.reps+' reps rapportées'}</Text>
     </View>)}
     {refused?<><AccountMessage alert text="Une écriture a été refusée. Relis les faits du serveur avant de choisir. Son ancien contenu ne sera ni renvoyé automatiquement ni marqué acquitté."/>
      <AccountLink testID={'plan-v3-resolve-'+set.set_id} disabled={c.loading} label="Conserver la version serveur et résoudre ce refus" onPress={()=>run(async()=>{await c.resolveRefusal(set.set_id);await p.onSync();await c.refreshExecution();})}/>
     </>:<AccountLink testID={'plan-v3-correct-'+set.set_id} disabled={c.loading||Object.values(state.local_facts).some(f=>f.sync==='saved_local'||f.sync==='failed')} label="Corriger ce fait" onPress={()=>run(async()=>{await c.refreshExecution();if(c.active){setLoad('');setReps('');setCompleted(true);setEditing(set.set_id);}})}/>}
     {editing===set.set_id?<View style={{gap:8}}>
      <AccountMessage text="Vérifie la version affichée puis saisis seulement ce que tu souhaites corriger. Cette action ne donne aucune consigne de travail."/>
      <AccountField label={exercise.prescription.context.load_semantics==='PER_IMPLEMENT'?'Réglage fait · kg par élément':exercise.prescription.context.load_semantics==='MACHINE_DISPLAY_KG'?'Réglage fait · kg affichés par l’appareil':'Réglage fait · kg au total'} value={load} onChangeText={setLoad} keyboardType="decimal-pad" autoComplete="off" secureTextEntry={false}/>
      <AccountField label="Répétitions faites" value={reps} onChangeText={setReps} keyboardType="number-pad" autoComplete="off" secureTextEntry={false}/>
      <AccountLink label={completed?'✓ Série réellement terminée':'Confirmer la réalisation'} onPress={()=>setCompleted(true)}/>
      <AccountLink label={!completed?'✓ Réalisation non confirmée':'Retirer la confirmation de réalisation'} onPress={()=>setCompleted(false)}/>
      {load.trim()&&Number.isFinite(Number(load.replace(',','.')))&&Number(load.replace(',','.'))>=0&&(!completed&&!reps.trim()||reps.trim()&&Number.isSafeInteger(Number(reps))&&Number(reps)>=0)?
       <PrimaryAction label="Confirmer cette correction" busy={c.loading} onPress={()=>run(async()=>{await c.recordFact(set.set_id,Number(load.replace(',','.')),reps.trim()?Number(reps):null,set.completed_at??new Date().toISOString(),!set.completed_at,completed);await p.onSync();await c.refreshExecution();setEditing(null);})}/>:null}
      <AccountLink label="Annuler cette saisie" onPress={()=>setEditing(null)}/>
     </View>:null}
    </View>;
   })}
  </View>)}
 </ExperienceScreen>;
}
