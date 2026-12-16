import React,{useState} from 'react';
import {Text,View} from 'react-native';
import type {CompleteScreen} from './CompleteScreen';
import {ExperienceScreen} from './experience/ExperienceScreen';
import {Action} from './experience/Action';
import {FactRow} from './experience/FactRow';
import {typography} from './experience/tokens';
import {SessionSetDetails} from './SessionSetDetails';
/** Same completion ports; facts and an available next destination, without a new score. */
export function TrainingCompleteScreen(p:React.ComponentProps<typeof CompleteScreen>){
 const [sources,setSources]=useState(false),[detailsOpen,setDetailsOpen]=useState(false),plan=p.state.plan!;
 return <ExperienceScreen title={plan.template_name} subtitle="Séance terminée" footer={<Action testID="training-complete-close" kind="primary" label={p.next?'Voir la prochaine séance disponible':'Retour à Aujourd’hui'} onPress={p.onClose}/>}>
  <Text style={typography.body}>{p.performance.setsDone} séries enregistrées sur {p.performance.setsPlanned} prévues</Text>
  {!detailsOpen&&plan.exercises.map(e=><View key={e.se_id} style={{gap:8}}><Text accessibilityRole="header" style={typography.body}>{e.executed_name}</Text>{plan.sets.filter(s=>s.se_id===e.se_id&&p.state.done[s.set_id]).map(s=>{const done=p.state.done[s.set_id],server=p.serverStateOf?.(s.set_id);return <FactRow key={s.set_id} seriesLabel={`Série ${s.index}`} valueLabel={`${String(done.weight).replace('.',',')} × ${done.reps}`} unitLabel="kg · répétitions" statusLabel={server==='refused'?'Refusée · conservée sur l’appareil':server==='synced'?'Reçue par le serveur · relecture non établie':done.local==='saved_local'?'Sur cet appareil · envoi à vérifier':done.local==='not_saved'?'Non enregistrée':'Enregistrement sur l’appareil'}/>;})}</View>)}
  <Action kind="disclosure" label="Détails des séries" expanded={detailsOpen} onPress={()=>setDetailsOpen(true)}/>
  <SessionSetDetails visible={detailsOpen} state={p.state} serverStateOf={p.serverStateOf} onClose={()=>setDetailsOpen(false)} onOpenJournal={()=>{setDetailsOpen(false);p.onOpenLab();}}/>
  <Action kind="navigation" label="Ouvrir le journal de l’appareil" onPress={p.onOpenLab}/>
  {p.contextLine?<Text style={typography.label}>{p.contextLine}</Text>:null}
  {p.next?<View style={{gap:8}}><Text style={typography.label}>Proposition disponible</Text><Text style={typography.body}>{p.next.template.name}</Text><Text style={typography.label}>{p.next.reason.phrase}</Text></View>:<Text style={typography.label}>Aucune prochaine séance fournie par cette lecture.</Text>}
  <Action kind="disclosure" label="Sources de cette séance" expanded={sources} onPress={()=>setSources(!sources)}/>
  {sources?<View style={{gap:8}}><Text selectable style={typography.label}>Séance #{plan.session_id} · modèle {plan.template_slug}</Text>{Object.entries(p.state.done).map(([id,done])=><Text key={id} selectable style={typography.label}>Série #{id} · heure déclarée {new Date(done.performedAt.epochMs).toISOString()}{done.performedAt.estimated?' · estimée':''} · durabilité {done.local}</Text>)}<Text style={typography.label}>Les valeurs Legacy ne capturent pas le contexte machine. Aucun total externe n’est déduit.</Text></View>:null}
 </ExperienceScreen>;
}
