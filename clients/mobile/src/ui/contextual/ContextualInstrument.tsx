import React,{useEffect,useRef,useState} from 'react';
import {BackHandler,Keyboard,Pressable,KeyboardAvoidingView,ScrollView,Text,TextInput,View,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {FirstUseV3Controller} from '../../api/firstUseV3';
import {workPermissionV3} from '../../domain/planV3Workout';
import {keyboardAvoidance} from '../../native/platformUi';
import {IconButton} from '../components';
import {AurenMark} from '../brand/AurenMark';
import {NumericReadout} from '../instrument/NumericReadout';
import {palette,typography} from '../experience/tokens';
import {Action} from '../experience/Action';
import {ValuePair,InputEditingTools} from '../experience/ValuePair';
import {ReceiptStatus} from '../experience/ReceiptStatus';
import {ExperienceScreen} from '../experience/ExperienceScreen';
const type={small:typography.label};
import {ContextCommand,ContextDisclosure,ContextFrame,ContextWindow} from './ContextualPrimitives';
import {useContextRead} from './useContextRead';
import type {ContextReader} from './referenceRead';
import type {ContextTarget} from './referenceModel';
type Props={controller:FirstUseV3Controller;target:ContextTarget;reader:ContextReader;revision:number;current:()=>boolean;serverNowMs:number;onSync:()=>Promise<void>;onExit:()=>void;onJournal:()=>void;onSubmitted:(id:number)=>void;onContinue:()=>void};
const num=(v:number)=>String(v).replace('.',',');
export function ContextualInstrument(p:Props){
 const c=p.controller,t=p.target,state=c.state!,exercise=state.execution!.exercises.find(e=>e.se_id===t.seId)!,insets=useSafeAreaInsets(),dimensions=useWindowDimensions(),large=dimensions.fontScale>=1.25;
 const [draft,setDraft]=useState({load:'',reps:''}),[editing,setEditing]=useState<'load'|'reps'|null>(null),[before,setBefore]=useState(draft),[ime,setIme]=useState(false),[busy,setBusy]=useState(false),[failedSave,setFailedSave]=useState(false),[failedVerify,setFailedVerify]=useState(false);
 const flight=useRef(false),scroll=useRef<React.ElementRef<typeof ScrollView>>(null),anchors=useRef({origin:0,load:0,reps:0}),invalidated=useRef<string|null>(null);
 const [sourceOpen,setSourceOpen]=useState(false),[optionsOpen,setOptionsOpen]=useState(false);
 const {read,refresh}=useContextRead(p.reader,t,p.revision,p.current),reference=read?.state==='ready'?read.reference:null,serverFact=read?.state==='ready'?read.current:null;
 const rows=c.localOperations.filter(r=>r.owner_id===t.ownerId&&r.session_id===t.sessionId&&r.set_id===t.setId).sort((a,b)=>b.local_revision-a.local_revision),op=rows[0];
 const local=state.local_facts[String(t.setId)],resolved=op?.state==='resolved'||local?.sync==='resolved',saved=resolved?null:op?.fact??local?.fact,ack=op?.state==='acked'||(!op&&local?.sync==='acked'),refused=!resolved&&(op?.state==='failed'||local?.sync==='failed');
 const authoritative=read?.state==='ready'&&(resolved||read.currentRevision>=(op?.expected_server_revision??local?.expected_server_revision??-1)+1),verified=authoritative?serverFact:null,serverRemoved=authoritative&&read.currentState==='not_completed'&&(ack||resolved),serverUnqualified=authoritative&&read.currentState==='unqualified';
 const pending=op?.state==='pending'||op?.state==='inflight'||(!op&&local?.sync==='saved_local');
 const independent=!!verified&&!saved&&!pending&&!refused;
 const effective=(ack||resolved||independent)&&verified?{value:verified.value,reps:verified.reps,performedAt:verified.performedAt,estimated:verified.estimated,revision:verified.revision}:!serverRemoved&&!serverUnqualified&&saved?.setting?.kind==='MASS_KG'&&typeof saved.setting.value==='number'?{value:saved.setting.value,reps:saved.reps,performedAt:saved.performed_at,estimated:saved.performed_at_estimated,revision:null}:null;
 const recorded=!!effective&&(saved?.completed===true||((ack||resolved||independent)&&!!verified)),permission=workPermissionV3(state,p.serverNowMs);
 const n=Number(draft.load.replace(',','.')),r=Number(draft.reps),valid=!!draft.load.trim()&&!!draft.reps.trim()&&Number.isFinite(n)&&n>=0&&Number.isSafeInteger(r)&&r>=0;
 const allowed=permission.state==='WORK'&&state.phase==='ACTIVE',observeOnly=!allowed;
 const status=serverUnqualified?'Fait actuel à examiner':serverRemoved?'Aucune réalisation actuelle relue':resolved?'Version serveur retenue':refused?'Refusé · à examiner':recorded?ack||independent?(verified?'Fait relu · serveur':'Enregistré · reçu serveur'):'Envoi à vérifier':pending?'Envoi à vérifier':failedSave?'Non enregistré · saisie conservée':busy?'Enregistrement…':'À déclarer';
 const invalidation=authoritative&&(serverRemoved||serverUnqualified||resolved)&&read?.state==='ready'?`${t.setId}:${read.currentRevision}:${read.currentState}`:null;
 useEffect(()=>{if(invalidation&&invalidated.current!==invalidation){invalidated.current=invalidation;setDraft({load:'',reps:''});setBefore({load:'',reps:''});setEditing(null);Keyboard.dismiss();}},[invalidation]);
 function cancel(){setDraft(before);setEditing(null);Keyboard.dismiss();}
 useEffect(()=>{const a=Keyboard.addListener('keyboardDidShow',()=>setIme(true)),b=Keyboard.addListener('keyboardDidHide',()=>setIme(false));return()=>{a.remove();b.remove();};},[]);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(editing){cancel();return true;}return false;});return()=>sub.remove();},[editing,before]);
 async function sync(){if(flight.current)return;flight.current=true;setBusy(true);setFailedVerify(false);try{await p.onSync();await c.refreshExecution();}catch{setFailedVerify(true);}finally{refresh();setBusy(false);flight.current=false;}}
 async function submit(){if(!valid||recorded||pending||refused||serverUnqualified||flight.current||c.loading)return;flight.current=true;const at=c.eventTime();p.onSubmitted(t.setId);setBusy(true);setFailedSave(false);Keyboard.dismiss();setEditing(null);
  try{await c.recordFact(t.setId,n,r,new Date(at.epochMs).toISOString(),at.estimated);await p.onSync();await c.refreshExecution();}catch{setFailedSave(true);}finally{refresh();setBusy(false);flight.current=false;}
 }
 const split=!large&&Math.max(draft.load.length,String(effective?.value??'').length)<=5&&Math.max(draft.reps.length,String(effective?.reps??'').length)<=3;
 const readOnly=recorded||pending||refused||serverUnqualified;
 const value=(field:'load'|'reps')=>recorded&&effective?(field==='load'?num(effective.value):effective.reps===null?'—':num(effective.reps)):readOnly?'—':draft[field]||'—';
 const shortStatus=serverUnqualified?'À examiner':serverRemoved?'Non réalisé · relu':resolved?'Version serveur':refused?'Refusé · à examiner':recorded?ack||independent?(verified?'Relu · serveur':'Reçu confirmé'):'À vérifier':pending?'À vérifier':failedSave?'Saisie conservée':busy?'Enregistrement…':editing?'Saisie en cours':'À déclarer';
 function edit(field:'load'|'reps'){if(readOnly||busy)return;setBefore(draft);setSourceOpen(false);setOptionsOpen(false);setEditing(field);}
 function focus(field:'load'|'reps'){const a=anchors.current;scroll.current?.scrollTo({y:Math.max(0,a.origin+a[field]-4),animated:false});}
 const referenceDetail=<>{reference?<><Text selectable style={type.small}>Séance {t.sessionId} · exercice {t.seId} · série {reference.setId} · révision {reference.revision}</Text><Text selectable style={type.small}>Heure déclarée : {reference.performedAt}{reference.estimated===true?' · approximative':reference.estimated===undefined?' · précision non qualifiée':''}</Text><Text style={type.small}>Appareil {t.context.equipment_ref} · côté bilatéral. Le contexte est enregistré, pas revérifié physiquement par cet affichage. Aucun réglage n’est conseillé.</Text></>:<Text style={type.small}>{read?.state==='ready'?'Aucune observation précédente qualifiée dans cette occurrence.':'Lecture indisponible · absence d’historique non établie.'}</Text>}{read?.state==='ready'?<Text selectable style={type.small}>Détail serveur : {read.detailServerNow} · index : {read.indexReadId}, {read.indexRowsReadAt}</Text>:null}</>;
 const continueReady=!refused&&(ack||resolved)&&(recorded||serverUnqualified);
 const shown=recorded&&effective?{load:num(effective.value),reps:effective.reps===null?'':num(effective.reps)}:readOnly?{load:'',reps:''}:draft;
 const code=serverUnqualified?'unqualified':serverRemoved?'removed':resolved?'resolved':refused?'refused':verified&&(ack||independent)?'readback':ack?'acked':pending?'pending':failedSave?'unsaved':busy?'saving':'draft';
 const label=code==='readback'?'Enregistrée et relue':code==='acked'?'Reçu par le serveur · lecture à vérifier':code==='pending'?'Sur cet appareil · envoi à vérifier':status;
 const canOrient=!!verified&&!refused&&!pending&&!serverUnqualified||continueReady&&(resolved||serverUnqualified);
 const primary=canOrient?<Action testID="context-continue" kind="primary" label="Continuer la séance" disabled={busy||c.loading} onPress={p.onContinue}/>:refused?<Action kind="primary" label="Examiner le refus" onPress={p.onJournal}/>:!recorded&&!pending&&!serverUnqualified?<Action testID="context-submit" kind="primary" label={allowed?'Enregistrer la série':'Consigner un fait déjà réalisé'} disabled={!valid||busy||c.loading||serverUnqualified} busy={busy} onPress={()=>void submit()}/>:<Action testID="context-verify" kind="primary" label="Vérifier l’enregistrement" onPress={()=>void sync()} disabled={busy||c.loading||refused} busy={busy}/>;
 const exerciseName=c.capabilities?.supported_realizations?.find(x=>x.candidate_id===exercise.canonical_exercise_id)?.display_name??exercise.canonical_exercise_id;
 return <ExperienceScreen title={exerciseName} subtitle={`Série ${t.index} sur ${exercise.sets.length}`} footer={<>{primary}{editing&&!readOnly&&!busy?<InputEditingTools onEndEditing={()=>setEditing(null)} onCancelEditing={cancel}/>:null}</>}>
  <View testID="context-instrument" style={{gap:20}}>
   <View testID="context-current-set" accessibilityLabel={`Série actuelle ${t.index} sur ${exercise.sets.length}`} style={{gap:16}}>
    <Text testID="context-current-identity" style={typography.label}>Consigne · {exercise.prescription.dose.min_reps}–{exercise.prescription.dose.max_reps} répétitions</Text>
    <ValuePair values={shown} unitLabel="kg affichés" editable={!readOnly&&!busy} editing={editing} errors={{}} onEdit={edit} onChange={(field,v)=>setDraft(d=>({...d,[field]:v}))} onEndEditing={()=>setEditing(null)}/>
    <ReceiptStatus code={code} label={label}/>
   </View>
    <View testID="context-reference" style={{gap:8}}>{reference?<Text testID="context-reference-value" accessibilityLabel={`Série ${reference.index} confirmée · ${num(reference.value)} kg affichés · ${reference.reps} répétitions · même contexte enregistré`} style={typography.label}>Repère précédent · Série {reference.index} · {num(reference.value)} kg affichés × {reference.reps} répétitions</Text>:<Text style={typography.label}>{read?'Aucun repère précédent qualifié disponible':'Lecture du repère…'}</Text>}
     <Action kind="disclosure" label="Source de la référence" expanded={sourceOpen} onPress={()=>setSourceOpen(!sourceOpen)}/>
     {sourceOpen?<View style={{gap:8}}>{referenceDetail}
      {recorded&&effective?<><Text selectable style={typography.label}>Série {t.setId} · commande {op?.op_id??local?.op_id} · révision locale {op?.local_revision??local?.local_revision}</Text><Text selectable style={typography.label}>Heure déclarée : {effective.performedAt}{effective.estimated===true?' · estimée':effective.estimated===undefined?' · précision non qualifiée':''}</Text>{effective.revision!==null?<Text selectable style={typography.label}>Révision serveur relue : {effective.revision}</Text>:null}</>:null}
      <Text style={typography.label}>Le reçu de commande et le fait actuel relu restent distincts.</Text>
     </View>:null}
    </View>
    {failedVerify?<Text accessibilityLiveRegion="polite" style={typography.label}>Vérification indisponible · fait conservé</Text>:null}{c.notice?<Text accessibilityLiveRegion="polite" style={typography.label}>{c.notice}</Text>:null}
   {!editing?<>
    <Action kind="disclosure" label="Contexte et options" expanded={optionsOpen} onPress={()=>setOptionsOpen(!optionsOpen)}/>
    {optionsOpen?<View style={{gap:8}}>
    <Text style={typography.label}>Repos prescrit · {exercise.prescription.dose.rest_seconds} s</Text>
    <Text style={typography.label}>{permission.state==='REST'?'Repos prescrit en cours':permission.state==='WAIT_SYNC'?'La suite attend la vérification de l’envoi':permission.state==='SETUP'?'Installation suivante à confirmer':observeOnly?'Toute nouvelle consigne demande une vérification actuelle':'Renseigne uniquement les valeurs effectivement réalisées.'}</Text>
    {permission.state==='REST'?<Text style={typography.body}>{Math.ceil((permission.remaining_ms??0)/1000)} s · temps restant de l’autorité courante</Text>:null}
    {!recorded&&!pending&&!refused&&!serverUnqualified?<Action kind="secondary" label={permission.state==='SETUP'?'Vérifier après installation':'Vérifier la consigne'} disabled={busy||c.loading} onPress={()=>void (permission.state==='SETUP'?c.confirmSetup():c.beginNext()).catch(()=>setFailedVerify(true))}/>:null}
    </View>:null}
    {(recorded||independent)&&canOrient?<Action kind="navigation" label="Vérifier l’enregistrement" onPress={()=>void sync()} disabled={busy||c.loading}/>:null}
    {resolved&&!recorded?<Action kind="navigation" label="Continuer la séance" disabled={busy||c.loading} onPress={p.onContinue}/>:null}
    <Action kind="navigation" label="Journal et options" onPress={p.onJournal}/><Action kind="navigation" label="Quitter la séance" onPress={p.onExit}/>
   </>:null}
  </View>
 </ExperienceScreen>;
}
