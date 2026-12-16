import React,{useEffect,useState} from 'react';
import {BackHandler,Text,View} from 'react-native';
import type {ExecutionScreen} from './ExecutionScreen';
import {canValidate,currentExercise,draftFor,exerciseById,progress,restSecondsFor,setById,setsOf} from '../domain/workout';
import {remainingMs} from '../domain/timer';
import {kg} from '../domain/format';
import {showsLastTime} from '../domain/lastTime';
import {Action} from './experience/Action';
import {ExperienceScreen} from './experience/ExperienceScreen';
import {ValuePair,InputEditingTools,type Field} from './experience/ValuePair';
import {ReceiptStatus} from './experience/ReceiptStatus';
import {SessionOutline} from './experience/SessionOutline';
import {FactRow} from './experience/FactRow';
import {typography} from './experience/tokens';
/** Presentation adapter only: the existing Legacy ports retain all command and clock authority. */
export function TrainingExecutionScreen(p:React.ComponentProps<typeof ExecutionScreen>){
 const s=p.state,plan=s.plan!,rest=s.phase==='REST'&&s.rest!==null,from=rest?setById(plan,s.rest!.fromSetId):undefined;
 const exercise=rest?exerciseById(plan,from!.se_id)!:currentExercise(s)!,id=s.cursorSetId,set=id===null?undefined:setById(plan,id),draft=id===null?{weight:null,reps:null}:draftFor(s,id),position=progress(s);
 const [menu,setMenu]=useState(false),[structure,setStructure]=useState(false),[swap,setSwap]=useState(false),[editing,setEditing]=useState<Field|null>(null),[typed,setTyped]=useState({load:'',reps:''}),[before,setBefore]=useState({load:'',reps:''});
 useEffect(()=>{setEditing(null);setTyped({load:'',reps:''});setBefore({load:'',reps:''});},[id]);
 const next=s.rest?.after.kind==='BILAN'?null:s.rest?.after.set_id,nextSet=next==null?null:setById(plan,next),nextExercise=nextSet?exerciseById(plan,nextSet.se_id):null;
 const receiptId=rest?from!.set_id:null,done=receiptId===null?null:s.done[receiptId],server=receiptId===null?null:p.serverStateOf?.(receiptId),pending=!!s.requiresSync[exercise.se_id];
 const parsed=(value:string)=>{const trimmed=value.trim(),n=Number(trimmed.replace(',','.'));return trimmed===''||Number.isNaN(n)?null:n;};
 const awaitingEcho=!editing&&(['load','reps'] as const).some(field=>typed[field]!==before[field]&&!Object.is(field==='load'?draft.weight:draft.reps,parsed(typed[field])));
 const recordBlocked=!!editing||awaitingEcho;
 useEffect(()=>{if(!editing&&!awaitingEcho)setBefore(typed);},[editing,awaitingEcho,typed]);
 const commitEdit=()=>{if(editing&&id!==null){for(const field of ['load','reps'] as const){if(typed[field]===before[field])continue;p.onSetValue(id,field==='load'?'weight':'reps',parsed(typed[field]));}}setEditing(null);};
 const cancelEdit=()=>{setTyped(before);setEditing(null);};
 useEffect(()=>{if(!editing)return;const sub=BackHandler.addEventListener('hardwareBackPress',()=>{cancelEdit();return true;});return()=>sub.remove();},[editing,before]);
 const edit=(field:Field)=>{if(!editing){const current={load:draft.weight===null?'':String(draft.weight).replace('.',','),reps:draft.reps===null?'':String(draft.reps)};setTyped(current);setBefore(current);}setEditing(field);};
 const replacement=rest?(s.rest!.after.kind==='REST_THEN_EXERCISE'?nextExercise:null):exercise;
 const rows=plan.exercises.map(e=>({id:String(e.se_id),label:e.executed_name,secondary:e.rep_range?`${e.rep_range.min}–${e.rep_range.max} répétitions prescrites`:'Prescription reçue',current:e.se_id===exercise.se_id,series:setsOf(plan,e.se_id).map(t=>({id:String(t.set_id),label:`Série ${t.index}`,statusLabel:s.done[t.set_id]?'Fait enregistré':s.skipped?.[t.set_id]?'Passée':t.set_id===id?'En cours':'Non renseignée'}))}));
 if(structure)return <ExperienceScreen title="Structure de la séance"><SessionOutline title={plan.template_name} rows={rows} onReturn={()=>setStructure(false)}/></ExperienceScreen>;
 const footer=rest?<Action testID="legacy-skip-rest" kind="primary" label={s.rest!.after.kind==='BILAN'?'Voir le bilan':nextExercise&&nextExercise.se_id!==exercise.se_id?'Passer au mouvement suivant':'Passer à la série suivante'} onPress={p.onSkip}/>:<Action testID="validate" kind="primary" label={pending?'Remplacement en attente':'Enregistrer la série'} disabled={recordBlocked} busy={pending} onPressIn={!recordBlocked&&canValidate(draft)?p.onValidatePressIn:undefined} onPress={()=>{if(id===null||recordBlocked||pending)return;p.onValidate(id);if(!canValidate(draft))edit(draft.weight===null?'load':'reps');}}/>;
 return <ExperienceScreen title={exercise.executed_name} subtitle={`Exercice ${position.exerciseIndex+1} sur ${position.exerciseCount}${rest?' · repos':set?` · Série ${set.index} sur ${setsOf(plan,exercise.se_id).length}`:''}`} footer={<>{footer}{editing?<InputEditingTools onEndEditing={commitEdit} onCancelEditing={cancelEdit}/>:null}</>}>
 {p.statusNote?<ReceiptStatus code="host" label={p.statusNote.text}/>:null}{p.undo?<Action kind="secondary" label={`${p.undo.text} · Annuler`} onPress={p.undo.onUndo}/>:null}
 {rest?<View onLayout={p.onRestPainted} style={{gap:20}}>
  {done?<FactRow seriesLabel={`Série ${from!.index}`} valueLabel={`${kg(done.weight)} × ${done.reps}`} unitLabel="kg · répétitions" statusLabel={server==='refused'?'Refusée par le serveur':server==='synced'?'Reçue par le serveur':done.local==='saved_local'?'Sur cet appareil':done.local==='not_saved'?'Non enregistrée':'Enregistrement sur l’appareil'}/>:null}
  <ReceiptStatus code={server==='refused'?'refused':server==='synced'?'acked':done?.local??'unknown'} label={server==='refused'?'Refusé par le serveur · ouvrir le journal':server==='synced'?'Reçu par le serveur · relecture non établie':done?.local==='saved_local'?'Sur cet appareil · envoi à vérifier':done?.local==='not_saved'?'Non enregistrée · ouvrir le journal':'Enregistrement sur l’appareil'}/>
  <Text style={typography.title}>{Math.ceil(remainingMs(s.rest!,p.nowMs)/1000)} s restantes</Text><Text style={typography.label}>Repos prescrit : {restSecondsFor(plan,exercise.se_id)} s. Durée physique observée non fournie.</Text>
  {nextExercise?<Text style={typography.body}>Ensuite · {nextExercise.executed_name}{nextSet?` · Série ${nextSet.index}`:''}</Text>:null}
  <View style={{gap:8}}><Action kind="secondary" label="Raccourcir le repos de 15 secondes" onPress={()=>p.onShift(-15000)}/><Action kind="secondary" label="Allonger le repos de 15 secondes" onPress={()=>p.onShift(15000)}/></View>
 </View>:<>
  {exercise.rep_range?<Text style={typography.label}>Consigne · {exercise.rep_range.min}–{exercise.rep_range.max} répétitions</Text>:null}
  <ValuePair values={editing?typed:{load:draft.weight===null?'':String(draft.weight).replace('.',','),reps:draft.reps===null?'':String(draft.reps)}} unitLabel="kg" editable={!pending} editing={editing} errors={{}} onEdit={edit} onChange={(field,value)=>setTyped(t=>({...t,[field]:value}))} onEndEditing={commitEdit}/>
  {pending?<ReceiptStatus code="substitution" label="Remplacement à vérifier" detail={`${s.requiresSync[exercise.se_id].substitute} · ${p.substitutionStateOf?.(exercise.se_id)==='acked'?'Reçu, lecture de l’exercice attendue':p.offline?'Envoi au retour du réseau':'Validation serveur attendue'}`}/>:null}
  {exercise.guidance&&!exercise.guidance.is_silent?<Text style={typography.label}>{exercise.guidance.intent_label}</Text>:null}
  {showsLastTime(exercise.previous,draft.weight)&&exercise.previous?<Text style={typography.label}>Dernière observation · {exercise.previous.relative} · {exercise.previous.weights} kg × {exercise.previous.reps} répétitions</Text>:null}
 </>}
 {!editing?<>
  <Action kind="navigation" label="Structure de la séance" onPress={()=>{setStructure(true);p.onSecondaryOpened();}}/>
  <Action testID="legacy-options" kind="disclosure" label="Options de l’exercice" expanded={menu} onPress={()=>{setMenu(!menu);p.onSecondaryOpened();}}/>
  {menu?<View style={{gap:8}}>{!rest&&p.onSkipSet&&id!==null?<Action kind="navigation" label="Passer cette série sans la compter" onPress={()=>p.onSkipSet?.(id)}/>:null}{!rest&&p.onSkipExercise?<Action kind="navigation" label="Passer cet exercice" onPress={p.onSkipExercise}/>:null}
   {!rest&&id!==null?<>{(['weight','reps'] as const).map(field=><View key={field} style={{gap:8}}><Action kind="secondary" label={`Diminuer ${field==='weight'?'la charge':'les répétitions'}`} onPress={()=>p.onAdjust(id,field,-1)}/><Action kind="secondary" label={`Augmenter ${field==='weight'?'la charge':'les répétitions'}`} onPress={()=>p.onAdjust(id,field,1)}/></View>)}</>:null}
   <Action testID="legacy-substitution" kind="disclosure" label={rest?"Machine suivante occupée · remplacer":"Remplacer cet exercice"} expanded={swap} disabled={!replacement} onPress={()=>{setSwap(!swap);p.onSecondaryOpened();}}/>
   {swap&&replacement?(setsOf(plan,replacement.se_id).some(t=>s.done[t.set_id])?<Text style={typography.label}>Remplacement indisponible après une série enregistrée sous ce nom.</Text>:(replacement.substitute_options?.length?replacement.substitute_options:replacement.substitutes.map(name=>({name,badge:null,rationale:null}))).map(o=><View key={o.name}><Action kind="navigation" label={`${o.name}${o.badge?' · '+o.badge:''}`} onPress={()=>{p.onRequestSubstitute(replacement.se_id,o.name);setSwap(false);}}/>{o.rationale?<Text style={typography.label}>{o.rationale}</Text>:null}</View>)) :null}
   <Action kind="navigation" label="Journal de l’appareil" onPress={()=>{setMenu(false);p.onOpenLab();}}/>
  </View>:null}
  {p.onExitRequested?<Action kind="navigation" label="Quitter la séance" onPress={()=>{p.onExitRequested?.();p.onSecondaryOpened();}}/>:null}
 </>:null}
 </ExperienceScreen>;
}
