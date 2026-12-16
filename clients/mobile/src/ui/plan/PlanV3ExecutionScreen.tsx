/** Same AUREN instrument roles; typed settings never enter the V1 numeric journal. */
import React,{useEffect,useState} from 'react';
import {ScrollView,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {FirstUseV3Controller} from '../../api/firstUseV3';
import {PlanV3JournalScreen} from './PlanV3JournalScreen';
import {runtimeNoticeV3} from './PlanV3Messages';
import {workPositionV3,workPermissionV3,currentSetFactV3} from '../../domain/planV3Workout';
import {AccountField,AccountLink,AccountMessage} from '../account/AccountFrame';
import {ExerciseRail,IconButton,PrimaryAction,RestRing,ValueDial,Sheet} from '../components';
import {palette,typography} from '../experience/tokens';
import {Action} from '../experience/Action';
import {ExperienceScreen} from '../experience/ExperienceScreen';
import {ValuePair,InputEditingTools} from '../experience/ValuePair';
import {ReceiptStatus} from '../experience/ReceiptStatus';
import {SessionOutline} from '../experience/SessionOutline';
import {ContextualInstrument} from '../contextual/ContextualInstrument';
import {contextTarget} from '../contextual/referenceModel';
import type {ContextReader} from '../contextual/referenceRead';
export type ContextualPorts={reader:ContextReader;revision:number;current:()=>boolean};
export function PlanV3ExecutionScreen(p:{controller:FirstUseV3Controller;contextual?:ContextualPorts;serverNowMs:number;onSync:()=>Promise<void>;onExit:()=>void}){
 const c=p.controller,state=c.state!,ex=state.execution!,position=workPositionV3(state),insets=useSafeAreaInsets();
 const [structure,setStructure]=useState(false);
 const [history,setHistory]=useState(false),[load,setLoad]=useState(''),[reps,setReps]=useState(''),[menu,setMenu]=useState(false),[edit,setEdit]=useState<'load'|'reps'|null>(null),[message,setMessage]=useState<string|null>(null);
 const [submitted,setSubmitted]=useState<{owner:number;session:number;set:number}|null>(null);
 useEffect(()=>{setLoad('');setReps('');},[position?.set.set_id]);
 const run=(task:()=>Promise<unknown>)=>{void task().catch(()=>setMessage('Enregistrement à vérifier. Le journal reste conservé.'));};
 const permission=workPermissionV3(state,p.serverNowMs),resting=permission.state==='REST';
 const action=(label:string,task:()=>Promise<unknown>,id?:string,prominent=true)=><Action kind={prominent?'primary':'navigation'} busy={c.loading} testID={id} label={label} onPress={()=>run(task)}/>;
 const link=(label:string,task:()=>void)=><Action kind="navigation" label={label} onPress={task} disabled={c.loading}/>;
 const exercise=position?.exercise,unit=exercise?.prescription.context.load_semantics==='PER_IMPLEMENT'?'kg par élément':exercise?.prescription.context.load_semantics==='MACHINE_DISPLAY_KG'?'kg affichés par l’appareil':'kg au total';
 const name=c.capabilities?.supported_realizations?.find(x=>x.candidate_id===exercise?.canonical_exercise_id)?.display_name??exercise?.canonical_exercise_id;
 const unresolved=(c.localOperations??[]).filter(r=>r.owner_id===state.owner_id&&r.session_id===ex.session_id&&r.state!=='acked'&&r.state!=='resolved');
 const blocked=[...new Set([...unresolved.map(r=>r.set_id),...Object.entries(state.local_facts).filter(([,f])=>f.sync==='saved_local'||f.sync==='failed').map(([id])=>Number(id))])].sort((a,b)=>a-b);
 const recovery=unresolved.find(r=>contextTarget(state,r.set_id));
 const focused=submitted&&submitted.owner===state.owner_id&&submitted.session===ex.session_id?submitted.set:recovery?.set_id??position?.set.set_id;
 const target=focused===undefined?null:contextTarget(state,focused,blocked);
 useEffect(()=>{if(p.contextual&&recovery)setSubmitted(pin=>pin&&pin.owner===state.owner_id&&pin.session===ex.session_id?pin:{owner:state.owner_id,session:ex.session_id,set:recovery.set_id});},[state.owner_id,ex.session_id,recovery?.set_id,p.contextual?.revision]);
 if(structure)return <ExperienceScreen title="Structure de la séance"><SessionOutline title={`Séance #${ex.session_id}`} rows={ex.exercises.map(e=>({id:String(e.se_id),label:c.capabilities?.supported_realizations?.find(x=>x.candidate_id===e.canonical_exercise_id)?.display_name??e.canonical_exercise_id,secondary:`${e.sets.length} séries prescrites`,current:e.se_id===exercise?.se_id,series:e.sets.map(t=>({id:String(t.set_id),label:`Série ${t.set_index}`,statusLabel:currentSetFactV3(state,t).sync==='server'?(currentSetFactV3(state,t).completed?'Relue · réalisée':'Relue · non confirmée'):currentSetFactV3(state,t).sync}))}))} onReturn={()=>setStructure(false)}/></ExperienceScreen>;
 if(history)return <PlanV3JournalScreen controller={c} onBack={()=>setHistory(false)} onSync={p.onSync}/>;
 if(p.contextual&&target&&!menu&&state.phase!=='COMPLETE'&&ex.status!=='completed')return <ContextualInstrument key={`${p.contextual.revision}:${state.owner_id}:${ex.session_id}:${target.setId}`} controller={c} target={target} {...p.contextual} serverNowMs={p.serverNowMs} onSync={p.onSync} onExit={()=>setMenu(true)} onJournal={()=>setMenu(true)} onSubmitted={id=>setSubmitted({owner:state.owner_id,session:ex.session_id,set:id})} onContinue={()=>setSubmitted(null)}/>;
 if(state.phase==='COMPLETE'||ex.status==='completed')return <ExperienceScreen title={ex.status==='completed'?'Séance terminée':'Fin enregistrée sur l’appareil'}>
  <Text style={typography.body}>{ex.exercises.flatMap(e=>e.sets).filter(s=>currentSetFactV3(state,s).completed).length} séries réellement faites conservées.</Text>
  <Action kind="navigation" testID="plan-v3-read-journal" label="Lire le journal de cette séance" onPress={()=>setHistory(true)}/>
  {action('Vérifier la synchronisation',async()=>{await p.onSync();await c.refreshExecution();})}{link('Voir Aujourd’hui',p.onExit)}
 </ExperienceScreen>;
 return <ExperienceScreen title={name??'Séance'} subtitle={position?`Exercice ${position.exerciseIndex+1} sur ${ex.exercises.length} · Série ${position.set.set_index} sur ${exercise!.sets.length}`:'Bilan'}>
  {message||c.notice?<ReceiptStatus code="notice" label={runtimeNoticeV3(message??c.notice)!}/>:null}
  {position?<Text style={typography.label}>Consigne · {exercise!.prescription.dose.min_reps}–{exercise!.prescription.dose.max_reps} répétitions · repos prescrit {exercise!.prescription.dose.rest_seconds} s</Text>:null}
  {resting?<View style={{gap:12}}><Text style={typography.title}>{Math.ceil((permission.remaining_ms??0)/1000)} s restantes</Text><Text style={typography.label}>Repos prescrit en cours. Durée physique observée et durée d’installation non établies.</Text></View>:permission.state==='SETUP'?<View style={{gap:12}}><Text style={typography.body}>Installe le prochain exercice</Text><Text style={typography.label}>L’installation sera vérifiée par le contrôleur.</Text>{action('Vérifier après installation',()=>c.confirmSetup())}</View>:permission.state==='WAIT_SYNC'?<ReceiptStatus code="pending" label="Sur cet appareil · envoi à vérifier"/>:state.phase!=='ACTIVE'||permission.state==='OBSERVATION_ONLY'?<View style={{gap:12}}><Text style={typography.label}>La prescription reste lisible. Une nouvelle consigne demande une vérification actuelle.</Text>{action('Vérifier avant de reprendre',()=>c.beginNext(),'plan-v3-resume')}</View>:exercise?<View style={{gap:8}}><Text style={typography.label}>Réglage observé provisoire · {exercise.prescription.setting.value} {unit}</Text><Text style={typography.label}>Cible subjective · {exercise.prescription.dose.rir_target} répétitions en réserve, non mesurées.</Text></View>:null}
  {position?<View style={{gap:16}}>
   <ValuePair values={{load,reps}} unitLabel={unit} editable={!c.loading} editing={edit} errors={{}} onEdit={setEdit} onChange={(field,v)=>field==='load'?setLoad(v):setReps(v)} onEndEditing={()=>setEdit(null)}/>
   {load.trim()&&reps.trim()&&Number.isFinite(Number(load.replace(',','.')))&&Number(load.replace(',','.'))>=0&&Number.isSafeInteger(Number(reps))&&Number(reps)>=0?action(state.phase==='ACTIVE'&&permission.state==='WORK'?'Enregistrer la série':'Enregistrer un fait déjà réalisé',async()=>{
    const at=c.eventTime();
    await c.recordFact(position.set.set_id,Number(load.replace(',','.')),Number(reps),new Date(at.epochMs).toISOString(),at.estimated);
    await p.onSync();await c.refreshExecution();
   },'plan-v3-record-set',state.phase==='ACTIVE'&&permission.state==='WORK'):null}
   {edit?<InputEditingTools onEndEditing={()=>setEdit(null)} disabled={c.loading}/>:null}
  </View>:action('Terminer la séance',async()=>{await c.close('SESSION_FINISH');await p.onSync();await c.refreshExecution();})}
  {(c.localOperations??[]).some(f=>f.state==='failed')?<ReceiptStatus code="refused" label="Un fait a été refusé · ouvrir le journal"/>:null}
  {Object.values(state.local_facts).some(f=>f.sync!=='acked'&&f.sync!=='resolved')?<ReceiptStatus code="local" label="Sur cet appareil · synchronisation à vérifier"/>:null}
  {!edit?<><Action kind="navigation" label="Structure de la séance" onPress={()=>setStructure(true)}/><Action kind="navigation" testID="plan-v3-read-journal" label="Journal de cette séance" onPress={()=>setHistory(true)}/>
   <Action kind="disclosure" label="Options de la séance" expanded={menu} onPress={()=>setMenu(!menu)}/>
   {menu?<View style={{gap:8}}>{link('Pause',()=>run(()=>c.pause()))}{link('Synchroniser et relire',()=>run(async()=>{await p.onSync();await c.refreshExecution();}))}{link('Terminer cette séance',()=>run(async()=>{await c.close('SESSION_FINISH');await p.onSync();await c.refreshExecution();}))}{link('Abandonner sans effacer les faits',()=>run(async()=>{await c.close('SESSION_ABANDON');await p.onSync();await c.refreshExecution();}))}{link('Fermer les options',()=>setMenu(false))}</View>:null}
   {link('Quitter la séance',p.onExit)}
  </>:null}
 </ExperienceScreen>;
}
