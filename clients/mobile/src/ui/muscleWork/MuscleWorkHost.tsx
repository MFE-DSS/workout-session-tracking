import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {AccessibilityInfo,BackHandler,ScrollView,Text,View,Pressable} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect} from 'expo-router';
import type {AuthSession} from '../../auth/authSession';
import type {MuscleObservedLoadClient} from '../../api/muscleObservedLoad';
import {MuscleObservedLoadResource} from '../../api/muscleObservedLoadResource';
import {muscleFactKey,type MuscleObservedLoadWindow,type Reasons} from '../../api/muscleObservedLoadDTO';
import {MuscleWorkInstrument,MuscleWorkCommand,type MuscleFocusTarget} from './MuscleWorkInstrument';
import {presentMuscleWork,type MuscleWorkSelection,instantLabel,settingLabel} from './muscleWorkPresentation';
import {EmbeddedAction} from '../body/EmbeddedAction';
import {BODYMAP_ATTRIBUTION,BODYMAP_NON_MEDICAL} from '../bodymap/attribution';
import {color,space,type} from '../theme';
const reasonLabels:Record<Reasons[number],string>={SCAN_TRUNCATED:'Historique inspecté incomplet',GRAPH_TRUNCATED:'Liens de provenance incomplets',RECEIPT_CHAIN_TRUNCATED:'Chaîne de reçus incomplète',NULL_EVENT_TIME:'Date d’événement absente',INVALID_EVENT_TIME:'Date d’événement invalide',FUTURE_EVENT_TIME:'Date d’événement future',CONTRADICTORY_EPISODE:'Épisode temporel contradictoire',ESTIMATED_ORIGIN:'Heure d’origine estimée',ADJUSTED_ORIGIN:'Heure d’origine ajustée',UNKNOWN_ACQUISITION_SOURCE:'Origine temporelle non qualifiée',UNKNOWN_IDENTITY:'Identité de mouvement non qualifiée',UNKNOWN_ROLE:'Contribution musculaire inconnue',EFFECTIVE_CATALOGUE_UNAVAILABLE:'Catalogue effectif absent',SOURCE_DIGEST_MISMATCH:'Empreinte de source divergente',PROFILE_MISMATCH:'Profil incompatible',CONTENT_EXECUTION_MISMATCH:'Contenu et exécution divergents',TEXT_LIMIT:'Plafond de texte atteint',JSON_LIMIT:'Plafond JSON atteint',SQL_LIMIT:'Plafond de requêtes atteint',TIME_LIMIT:'Délai de lecture dépassé',MEMORY_LIMIT:'Plafond mémoire atteint',OUTPUT_LIMIT:'Plafond de réponse atteint',COMPOSITE_NO_CREDIT_AGGREGATION:'Union des faits ischios et fessiers ; aucun crédit agrégé',NOT_REPRESENTED:'Dimension sans localisation BodyMap',OUTSIDE_WINDOW:'Hors de la fenêtre',SESSION_NOT_ELIGIBLE:'Séance non admissible',LEGACY_PROVENANCE_NOT_PERSISTED:'Provenance historique non conservée',NO_DOCUMENTED_FACTS:'Aucun fait documenté'};
const reasons=(values:Reasons)=>values.length?values.map(x=>reasonLabels[x]).join(' · '):'Aucune limite signalée dans cette lecture';
const roleLabel={PRIMARY:'Principale · coefficient documentaire 1',SECONDARY:'Secondaire · coefficient documentaire 0,5',MINOR:'Mineure · coefficient documentaire 0',UNKNOWN:'Contribution inconnue'};
export function MuscleWorkHost(p:{auth:AuthSession;client:Pick<MuscleObservedLoadClient,'read'>;backendScope:string;onClose:()=>void}){
 const resource=useMemo(()=>new MuscleObservedLoadResource(p.auth,p.client,p.backendScope),[p.auth,p.client,p.backendScope]);
 const born=useRef(p.auth.revision),alive=useRef(false),[revision,paint]=useState(0),[period,setPeriod]=useState<7|14|28>(14),[selection,setSelection]=useState<MuscleWorkSelection>({kind:'BODYMAP',zone:'pecs'}),[exercise,setExercise]=useState<string|null>(null),[fact,setFact]=useState<string|null>(null),[sources,setSources]=useState(false);
 const periodRef=useRef<7|14|28>(14),backRef=useRef<()=>boolean>(()=>true),targets=useRef(new Map<string,MuscleFocusTarget>()),pendingTarget=useRef<string|null>(null);
 const registerFocusTarget=useCallback((id:string,node:MuscleFocusTarget|null)=>{if(node)targets.current.set(id,node);else targets.current.delete(id);},[]);
 const heading=useRef<React.ComponentRef<typeof Text>>(null),scroll=useRef<React.ComponentRef<typeof ScrollView>>(null),focusPending=useRef(false),closeRef=useRef(p.onClose);closeRef.current=p.onClose;
 const insets=useSafeAreaInsets(),identity=born.current===p.auth.revision&&p.auth.signedIn;
 const focus=useCallback(()=>{scroll.current?.scrollTo({y:0,animated:false});focusPending.current=true;paint(n=>n+1);},[]);
 useEffect(()=>{if(!focusPending.current)return;const timer=setTimeout(()=>{if(!alive.current||born.current!==p.auth.revision)return;focusPending.current=false;const node=(pendingTarget.current?targets.current.get(pendingTarget.current):null)??heading.current;pendingTarget.current=null;if(node){node.focus();AccessibilityInfo.sendAccessibilityEvent(node,'focus');}},150);return()=>clearTimeout(timer);},[revision,p.auth]);
 const refresh=useCallback(async(days:7|14|28)=>{if(!alive.current||born.current!==p.auth.revision)return;periodRef.current=days;setPeriod(days);setExercise(null);setFact(null);setSources(false);const until=new Date().toISOString(),window:MuscleObservedLoadWindow={from:new Date(Date.parse(until)-days*86400000).toISOString(),until,time_zone:'UTC'};const task=resource.refresh(window);paint(n=>n+1);await task;if(alive.current){paint(n=>n+1);if(born.current===p.auth.revision)focus();}},[p.auth,resource,focus]);
 const back=useCallback(()=>{if(fact!==null){pendingTarget.current=`muscle-fact-${fact}`;setFact(null);}else if(exercise!==null){pendingTarget.current=`muscle-exercise-${exercise}`;setExercise(null);}else if(sources){pendingTarget.current='muscle-sources';setSources(false);}else{resource.invalidate();closeRef.current();return true;}focus();return true;},[fact,exercise,sources,resource,focus]);
 useEffect(()=>{if(!identity){resource.invalidate();closeRef.current();}},[identity,resource]);
 backRef.current=back;
 useFocusEffect(useCallback(()=>{alive.current=true;void refresh(periodRef.current);focus();const h=BackHandler.addEventListener('hardwareBackPress',()=>backRef.current());return()=>{alive.current=false;resource.invalidate();h.remove();};},[resource,refresh,focus]));
 if(!identity)return null;
 const state=resource.state,read=state.reading,m=read?presentMuscleWork(read,selection):null,f=read?.facts.find(x=>muscleFactKey(x.key)===fact),g=m?.groups.find(x=>x.id===exercise);
 const title=f?'Fait enregistré':sources?'Sources et limites':g?g.label:'Mémoire musculaire';
 return <View testID="muscle-work-host" style={{flex:1,backgroundColor:color.field,paddingTop:insets.top+8,paddingLeft:insets.left,paddingRight:insets.right}}>
 <View style={{paddingHorizontal:space.gutter}}><EmbeddedAction testID="muscle-back" label={fact||exercise||sources?'‹ Lecture':'‹ MISSION'} onPress={back}/></View>
 <ScrollView ref={scroll} style={{flex:1}} contentContainerStyle={{paddingHorizontal:space.gutter,paddingBottom:Math.max(24,insets.bottom),gap:16}}>
 <Text ref={heading} accessibilityRole="header" style={[type.bodyStrong,{fontSize:22,lineHeight:29}]}>{title}</Text>
 {fact&&f?<View testID="muscle-fact-detail" style={{gap:12}}>
  <Text style={type.bodyStrong}>{f.executed_name??f.prescribed_name??'Mouvement non identifié'} · S{f.set_index}</Text>
  <Text style={type.body}>{f.reps===null?'Répétitions non documentées':`${f.reps} répétitions`} · {settingLabel(f)}</Text>
  <Text style={type.body}>{instantLabel(f.completed_at)}</Text><Text style={type.small}>{f.temporal.status==='DOCUMENTARY_PROVENANCE_QUALIFIED'?'Date documentaire qualifiée':'Qualification temporelle limitée'} · {reasons(f.temporal.reasons)}</Text>
  <Text style={type.eyebrow}>Contributions documentaires</Text>{f.contributions.map(c=><Text key={c.zone} style={type.body}>{c.zone} · {roleLabel[c.raw_role]}{c.execution_uncertain?' · exécution incertaine':''}</Text>)}
  <Text style={type.small}>Ces coefficients ne mesurent ni activation, ni fatigue, ni récupération.</Text>
  <Text selectable style={type.small}>Identité : {f.resolution.canonical_exercise_id??'non qualifiée'} · {f.resolution.scientific_identity_id??'non qualifiée'}</Text>
  <Text selectable style={type.small}>Fait {muscleFactKey(f.key)} · {f.provenance.profile} · {f.provenance.source_status}</Text>
  {f.context?<Text selectable style={type.small}>Contexte {f.context.context_ref??'inconnu'} · équipement {f.context.equipment_ref??'inconnu'} · réalisation {f.context.realization_ref??'inconnue'} · côté {f.context.side??'inconnu'} · {f.context.load_semantics??'sémantique de charge inconnue'}</Text>:null}
  <Text style={type.small}>Aucune conversion en masse totale.</Text>
  {[['Origine',f.provenance.origin_operation],['Version effective',f.provenance.effective_operation]] .map(([label,op]:any)=><Text selectable key={label} style={type.small}>{label} : {op?`${op.op_id??'reçu absent'} · révision ${op.applied_revision??'inconnue'} · ${instantLabel(op.recorded_at)} · ${op.body_digest??'empreinte absente'}`:'non documentée'}</Text>)}
  <Text style={type.small}>Heure de réalisation : {instantLabel(f.temporal.performed_at)} · estimée {f.temporal.performed_at_estimated===null?'inconnu':String(f.temporal.performed_at_estimated)} · ajustée {f.temporal.performed_at_adjusted===null?'inconnu':String(f.temporal.performed_at_adjusted)}</Text>
  <Text selectable style={type.small}>{reasons(f.provenance.reasons)} · {f.provenance.binding_digest??'binding absent'} · {f.provenance.effective_science_digest??'bundle absent'}</Text>
 </View>:sources&&read?<View testID="muscle-source-detail" style={{gap:12}}>
  <Text style={type.body}>Du {instantLabel(read.window.from)} inclus au {instantLabel(read.window.until)} exclu.</Text>
  <Text style={type.body}>Capture serveur : {instantLabel(read.as_of)}</Text>
  <Text style={type.small}>Inspection {read.coverage.scan} · temps {read.coverage.temporal} · cartographie {read.coverage.mapping}</Text>
  <Text style={type.body}>{reasons(read.coverage.reasons)}</Text><Text style={type.body}>{reasons(m!.quantity.reasons)}</Text>
  <Text style={type.small}>La couverture décrit les enregistrements admissibles inspectés, pas l’intégralité de l’entraînement réel.</Text>
  <Text selectable style={type.small}>{read.contract_version} · {read.policy_id} · {read.mapping_version}</Text>
  <Text style={type.small}>Principale 1 · secondaire 0,5 · mineure 0 : coefficients documentaires uniquement. Pas de mesure de récupération.</Text>
  {selection.zone==='posterior'?<Text style={type.body}>Ischios / Fessiers : union dédupliquée des séries ; pas de somme de crédits.</Text>:null}
  <Text selectable style={type.small}>Lecture {read.read_id} · empreinte reçue {read.consistency.result_digest}</Text>
  <Text style={type.small}>L’empreinte est une référence de provenance ; aucune nouvelle attestation scientifique n’est calculée ici.</Text>
  {read.consistency.source_digests.map(s=><Text key={s.source_ref} selectable style={type.small}>{s.source_ref} · {s.sha256}</Text>)}
  {read.catalogue_versions.map((c,i)=><Text key={i} selectable style={type.small}>{c.catalogue_version} · {c.source_kind} · {c.digest}</Text>)}
  {read.exclusions.map((e,i)=><Text key={i} style={type.small}>{reasonLabels[e.reason]} · {e.inspected_count===null?'nombre non établi':e.inspected_count}</Text>)}
  {BODYMAP_ATTRIBUTION.map(t=><Text key={t} style={type.small}>{t}</Text>)}<Text style={type.small}>{BODYMAP_NON_MEDICAL}</Text>
 </View>:g?<View style={{gap:8}}><Text style={type.small}>Séance et mouvement {g.id} · faits reçus</Text>{g.facts.map(x=><MuscleWorkCommand key={muscleFactKey(x.key)} id={`muscle-fact-${muscleFactKey(x.key)}`} register={registerFocusTarget} label={`S${x.set_index} · ${x.reps??'—'} rép. · ${settingLabel(x)}`} onPress={()=>{setFact(muscleFactKey(x.key));focus();}}/>)}</View>:<>
  <View style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center'}}>{([7,14,28] as const).map(d=><Pressable key={d} testID={`muscle-period-${d}`} accessibilityRole="button" accessibilityLabel={`${d} jours`} accessibilityState={{selected:period===d}} onPress={()=>void refresh(d)} style={{minHeight:48,minWidth:56,padding:12,borderBottomWidth:period===d?2:0,borderColor:color.signal}}><Text style={[type.small,{color:period===d?color.signal:color.ink2}]}>{d} j</Text></Pressable>)}<View style={{flex:1}}/><Pressable testID="muscle-refresh" accessibilityRole="button" accessibilityLabel="Actualiser" accessibilityState={{busy:state.status==='pending',disabled:state.status==='pending'}} disabled={state.status==='pending'} onPress={()=>void refresh(period)} style={{minHeight:48,minWidth:48,padding:12}}><Text style={type.bodyStrong}>{state.status==='pending'?'…':'↻'}</Text></Pressable></View>
  {state.previous?<Text testID="muscle-previous" style={type.body}>Lecture précédente conservée · fenêtre et capture ci-dessous.</Text>:null}
  {state.status!=='confirmed'&&state.status!=='pending'?<Text testID="muscle-unavailable" accessibilityLiveRegion="polite" style={type.body}>{state.status==='unavailable'?'Lecteur indisponible.':state.statusCode===401?'Compte à reconnecter.':state.statusCode===406?'Contrat de lecture incompatible.':state.statusCode===422?'Fenêtre refusée. Vérifie la date de l’appareil.':'Lecture non confirmée.'} Aucun résultat nouveau établi.</Text>:null}
  {read?<><Text accessibilityLabel={`Fenêtre UTC du ${read.window.from} inclus au ${read.window.until} exclu`} style={type.small}>{read.window.from.slice(0,10)} → {read.window.until.slice(0,10)} · UTC</Text><MuscleWorkInstrument read={read} selection={selection} registerFocusTarget={registerFocusTarget} onSelect={s=>{setSelection(s);focus();}} onExercise={id=>{setExercise(id);focus();}} onFact={id=>{setFact(id);focus();}} onSources={()=>{setSources(true);focus();}}/></>:null}
 </>}
 </ScrollView></View>;
}
