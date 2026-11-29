import {type MuscleObservedLoadRead,type Fact,type Zone,muscleFactKey} from '../../api/muscleObservedLoadDTO';
import {type ZoneCode} from '../bodymap/bodyGeometry';
import {ZONE_PRESETS,presetForZone} from '../bodymap/viewPresets';
export type MuscleWorkSelection={kind:'BODYMAP';zone:ZoneCode}|{kind:'SCI';zone:'anterior_delts'|'adductors'|'hip_flexors'};
export const OTHER_LABELS={anterior_delts:'Deltoïdes antérieurs',adductors:'Adducteurs',hip_flexors:'Fléchisseurs de hanche'} as const;
export function presentMuscleWork(read:MuscleObservedLoadRead,selection:MuscleWorkSelection){
 const row=selection.kind==='BODYMAP'?read.bodymap_projection.targets.find(r=>r.bodymap_zone===selection.zone)!:read.zones.find(r=>r.zone===selection.zone)!;
 const components:readonly Zone['zone'][]='components'in row?row.components:[row.zone];
 const relevant=read.facts.filter(f=>f.contributions.some(c=>components.includes(c.zone)));
 const facts=relevant.filter(f=>f.temporal.membership==='IN_WINDOW'&&!f.temporal.reasons.includes('OUTSIDE_WINDOW'));
 const uncertain=relevant.filter(f=>f.temporal.membership==='UNKNOWN'&&!f.temporal.reasons.includes('OUTSIDE_WINDOW'));
 const groups=new Map<string,{id:string;label:string;facts:Fact[]}>();
 for(const f of facts){const id=`${f.key.session_id}:${f.key.session_exercise_id}`,group=groups.get(id)??{id,label:f.executed_name??f.prescribed_name??'Mouvement non identifié',facts:[]};if(!group.facts.some(x=>muscleFactKey(x.key)===muscleFactKey(f.key)))group.facts.push(f);groups.set(id,group);}
 const quantity=row.window_result;
 return {index:ZONE_PRESETS,other:read.bodymap_projection.not_represented,components,preset:selection.kind==='BODYMAP'?presetForZone(selection.zone):undefined,label:selection.kind==='BODYMAP'?presetForZone(selection.zone)!.label:OTHER_LABELS[selection.zone],quantity,count:quantity.documented_sets===null?'—':`${quantity.bound==='MINIMUM'?'≥ ':''}${quantity.documented_sets}`,last:row.last_qualified_observation,temporal:read.coverage.temporal,facts,uncertain,groups:[...groups.values()]};
}
export const instantLabel=(value:string|null)=>value===null?'Date non qualifiée':value.replace('T',' · ').replace('Z',' UTC');
export function settingLabel(f:Fact):string{return f.setting?`${f.setting.value} ${f.setting.unit} · ${f.setting.kind}`:f.weight_kg!==null?`${f.weight_kg} kg`:'Charge non documentée';}
export const qualityLabel=(state:MuscleObservedLoadRead['state'])=>({OBSERVED:'Lecture documentée',PARTIAL:'Lecture partielle',UNKNOWN:'Historique non qualifié',EMPTY:'Aucun fait documenté dans cette fenêtre'})[state];
