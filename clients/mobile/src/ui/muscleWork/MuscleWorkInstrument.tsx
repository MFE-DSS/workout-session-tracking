import React,{useEffect,useRef} from 'react';
import {Text,View,Pressable,ScrollView,useWindowDimensions,AccessibilityInfo} from 'react-native';
import {type MuscleObservedLoadRead,muscleFactKey} from '../../api/muscleObservedLoadDTO';
import {BodyMapView} from '../bodymap/BodyMapView';
import {ContextFrame} from '../contextual/ContextualPrimitives';
import {RecessedWindow} from '../instrument/RecessedWindow';
import {NumericReadout} from '../instrument/NumericReadout';
import {EmbeddedAction} from '../body/EmbeddedAction';
import {color,type} from '../theme';
import {presentMuscleWork,type MuscleWorkSelection,OTHER_LABELS,instantLabel,settingLabel,qualityLabel} from './muscleWorkPresentation';
export type MuscleFocusTarget=React.ComponentRef<typeof Pressable>;
export function MuscleWorkCommand(p:{id:string;label:string;onPress:()=>void;register?:(id:string,node:MuscleFocusTarget|null)=>void;focusVersion?:number;children?:React.ReactNode}){
 const node=useRef<MuscleFocusTarget>(null);
 useEffect(()=>{if(!p.focusVersion)return;const timer=setTimeout(()=>{if(node.current){node.current.focus();AccessibilityInfo.sendAccessibilityEvent(node.current,'focus');}},150);return()=>clearTimeout(timer);},[p.focusVersion]);
 return <Pressable ref={n=>{node.current=n;p.register?.(p.id,n);}} testID={p.id} accessibilityRole="button" accessibilityLabel={p.label} onPress={p.onPress} style={{minHeight:48,minWidth:48,padding:12,justifyContent:'center'}}>{p.children??<Text style={type.bodyStrong}>{p.label}</Text>}</Pressable>;
}
export function MuscleWorkInstrument(p:{read:MuscleObservedLoadRead;selection:MuscleWorkSelection;onSelect:(s:MuscleWorkSelection)=>void;onExercise:(id:string)=>void;onFact:(id:string)=>void;onSources:()=>void;registerFocusTarget?:(id:string,node:MuscleFocusTarget|null)=>void}){
 const m=presentMuscleWork(p.read,p.selection),large=useWindowDimensions().fontScale>=1.25;
 return <View style={{gap:16}} testID="muscle-instrument">
 <ContextFrame>{()=> <View style={{gap:12}}>
  <Text style={type.eyebrow}>TRAVAIL DOCUMENTÉ</Text>
  <View style={{flexDirection:large?'column':'row',gap:12,alignItems:large?'flex-start':'center'}}>
   {m.preset?<RecessedWindow width={132} height={180}><BodyMapView preset={m.preset} width={112} height={156} testID="muscle-bodymap"/></RecessedWindow>:null}
   <View style={{flex:large?undefined:1,minWidth:0,gap:6}}>
    <Text accessibilityRole="header" style={type.bodyStrong}>{m.label}</Text>
    <View accessible testID="muscle-quantity" accessibilityLabel={m.quantity.documented_sets===null?'Nombre de séries non déterminé':`${m.quantity.bound==='MINIMUM'?'Au moins ':''}${m.quantity.documented_sets} séries documentées`}>
     <NumericReadout value={m.count} role={type.figure}/><Text style={type.small}>{m.quantity.documented_sets===null?'Total non déterminé':m.quantity.bound==='MINIMUM'?'séries · borne minimale':'séries documentées'}</Text>
    </View>
    <Text style={type.small}>{qualityLabel(p.read.state)}</Text>
   </View>
  </View>
  <View style={{borderTopWidth:1,borderColor:color.line,paddingTop:8,gap:4}}><Text style={type.small}>Dernière observation qualifiée</Text><Text style={type.bodyStrong}>{m.last?instantLabel(m.last.completed_at):'Non établie'}</Text></View>
  <MuscleWorkCommand id="muscle-sources" label="Sources et limites ↗" onPress={p.onSources} register={p.registerFocusTarget}/>
 </View>}</ContextFrame>
 <View style={{gap:4}}><Text style={type.eyebrow}>LOCALISER · FAIRE DÉFILER</Text><ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{gap:4}}>{m.index.map(z=><Pressable key={z.zone} testID={`muscle-zone-${z.zone}`} accessibilityRole="button" accessibilityLabel={z.label} accessibilityState={{selected:p.selection.kind==='BODYMAP'&&p.selection.zone===z.zone}} onPress={()=>p.onSelect({kind:'BODYMAP',zone:z.zone})} style={{minHeight:48,minWidth:48,paddingHorizontal:12,paddingVertical:12,borderBottomWidth:p.selection.zone===z.zone?2:1,borderColor:p.selection.zone===z.zone?color.ink:color.line}}><Text style={[type.small,{color:p.selection.zone===z.zone?color.ink:color.ink2}]}>{z.label}</Text></Pressable>)}</ScrollView></View>
 <View style={{gap:8}}><Text accessibilityRole="header" style={type.bodyStrong}>Piste des faits</Text><Text style={type.small}>Séries inspectées · période reçue</Text>
 {m.groups.map(g=><View key={g.id} style={{borderTopWidth:1,borderColor:color.line,paddingTop:8}}><MuscleWorkCommand id={`muscle-exercise-${g.id}`} label={`${g.label} ↗`} onPress={()=>p.onExercise(g.id)} register={p.registerFocusTarget}/><View style={{flexDirection:'row',flexWrap:'wrap'}}>{g.facts.map(f=><Pressable ref={node=>p.registerFocusTarget?.(`muscle-fact-${muscleFactKey(f.key)}`,node)} key={muscleFactKey(f.key)} testID={`muscle-fact-${muscleFactKey(f.key)}`} accessibilityRole="button" accessibilityLabel={`Série ${f.set_index}, ${f.reps??'répétitions inconnues'}${f.reps===null?'':' répétitions'}, ${settingLabel(f)}, ${instantLabel(f.completed_at)}, ouvrir le fait`} onPress={()=>p.onFact(muscleFactKey(f.key))} style={{minHeight:48,minWidth:48,padding:12,borderLeftWidth:2,borderColor:color.ink3,margin:4}}><Text style={type.bodyStrong}>S{f.set_index} · {f.reps??'—'} rép.</Text></Pressable>)}</View></View>)}
 {m.groups.length===0?<Text style={type.body}>Aucune contribution temporellement rattachée dans les faits reçus.</Text>:null}
 {m.uncertain.length?<View style={{gap:4}}><Text style={type.small}>Appartenance temporelle incertaine · {m.uncertain.length} faits inspectables</Text>{m.uncertain.map(f=><EmbeddedAction key={muscleFactKey(f.key)} label={`${f.executed_name??f.prescribed_name??'Mouvement inconnu'} · S${f.set_index} ↗`} onPress={()=>p.onFact(muscleFactKey(f.key))}/>)}</View>:null}
 </View>
 <Text style={type.eyebrow}>AUTRES DIMENSIONS · SANS LOCALISATION BODYMAP</Text><View>{m.other.map(z=><EmbeddedAction key={z} testID={`muscle-other-${z}`} label={OTHER_LABELS[z]} onPress={()=>p.onSelect({kind:'SCI',zone:z})}/>)}</View>
 </View>;
}
