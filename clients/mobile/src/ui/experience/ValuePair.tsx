import React,{useContext,useEffect,useRef,useState} from 'react';
import {Keyboard,Pressable,StyleSheet,Text,TextInput,useWindowDimensions,View} from 'react-native';
import Svg,{Path,Rect} from 'react-native-svg';
import {palette,typography} from './tokens';
import {FieldVisibilityContext} from './ExperienceScreen';
export type Field='load'|'reps';
type Props={values:Readonly<Record<Field,string>>;unitLabel:string;editable:boolean;editing:Field|null;errors:Partial<Record<Field,string>>;onEdit:(field:Field)=>void;onChange:(field:Field,value:string)=>void;onEndEditing:()=>void};
/** One controlled native editor. Parent consumers retain all draft and command authority. */
export function ValuePair(p:Props){
 const inputs=useRef<Partial<Record<Field,React.ComponentRef<typeof TextInput>|null>>>({}),fields=useRef<Partial<Record<Field,React.ComponentRef<typeof View>|null>>>({});
 const {fontScale}=useWindowDimensions(),reveal=useContext(FieldVisibilityContext),[pairWidth,setPairWidth]=useState(0);
 useEffect(()=>{if(p.editable&&p.editing)inputs.current[p.editing]?.focus();},[p.editing,p.editable]);
 useEffect(()=>{reveal(p.editing&&p.editable?fields.current[p.editing]??null:null);return()=>reveal(null);},[p.editing,p.editable,reveal]);
 return <View style={styles.instrument}><View testID="context-value-pair" onLayout={e=>setPairWidth(e.nativeEvent.layout.width)} style={[styles.pair,fontScale>=1.6&&{flexDirection:'column'}]}>
 {(['load','reps'] as const).map(field=>{
  const label=field==='load'?'Charge':'Répétitions',unit=field==='load'?p.unitLabel:'répétitions',editing=p.editable&&p.editing===field;
  const contents=<><Text accessible={false} importantForAccessibility="no" style={styles.label}>{label}</Text><Text accessible={false} importantForAccessibility="no" testID={!p.editable&&field==='load'&&p.values[field]!==''?'context-recorded-value':undefined} style={typography.value}>{p.values[field]||'—'}</Text>{field==='load'?<Text accessible={false} importantForAccessibility="no" style={styles.unit}>{unit}</Text>:null}</>;
  const spoken=field==='load'?`${label}, ${p.values[field]||'non renseigné'} ${unit}`:`${label}, ${p.values[field]||'non renseigné'}`;
  return <View key={field} ref={node=>{fields.current[field]=node;}} testID={`context-${field}-window`} onLayout={()=>{if(editing)reveal(fields.current[field]??null);}} style={[styles.field,fontScale>=1.6?styles.stackedField:pairWidth>0?{width:Math.max(0,(pairWidth-20)/2)}:styles.pairedField]}>
   {editing?<View style={[styles.window,styles.active]}><Text accessible={false} importantForAccessibility="no" style={styles.label}>{label}</Text><TextInput ref={node=>{inputs.current[field]=node;}} testID={`context-${field}`} accessibilityLabel={field==='load'?`${label}, ${unit}`:label} style={styles.input} value={p.values[field]} onFocus={()=>reveal(fields.current[field]??null)} onChangeText={value=>p.onChange(field,value)} keyboardType={field==='load'?'decimal-pad':'number-pad'} returnKeyType="done" onSubmitEditing={()=>{Keyboard.dismiss();p.onEndEditing();}} selectTextOnFocus/>{field==='load'?<Text accessible={false} importantForAccessibility="no" style={styles.unit}>{unit}</Text>:null}</View>
   :p.editable?<Pressable testID={`context-edit-${field}`} accessibilityRole="button" accessibilityLabel={spoken} accessibilityHint="Ouvre le clavier numérique" accessibilityState={{disabled:false}} onPress={()=>p.onEdit(field)} style={({pressed})=>[styles.window,styles.editable,pressed&&styles.pressed]}>{contents}</Pressable>
   :<View testID={`context-edit-${field}`} accessible accessibilityRole="text" accessibilityLabel={spoken} accessibilityState={{disabled:true}} style={styles.window}>{contents}</View>}
   {p.errors[field]?<Text accessibilityLiveRegion="polite" style={styles.error}>{p.errors[field]}</Text>:null}
  </View>;
 })}</View></View>;
}
/** App-owned keyboard tools, outside the value instrument; deliberately has no save port. */
export function InputEditingTools(p:{onEndEditing:()=>void;onCancelEditing?:()=>void;disabled?:boolean}){
 return <View style={styles.tools}>
  {p.onCancelEditing?<Pressable testID="dm-cancel-editing" accessibilityRole="button" accessibilityLabel="Annuler cette saisie" disabled={p.disabled} accessibilityState={{disabled:!!p.disabled}} onPress={p.onCancelEditing} style={styles.cancel}><Text style={styles.toolText}>Annuler</Text></Pressable>:null}
  <Pressable testID="dm-end-editing" accessibilityRole="button" accessibilityLabel="Masquer le clavier" disabled={p.disabled} accessibilityState={{disabled:!!p.disabled}} onPress={()=>{Keyboard.dismiss();p.onEndEditing();}} style={styles.dismiss}>
   <Svg accessible={false} importantForAccessibility="no" width={28} height={32} viewBox="0 0 28 32" fill="none"><Rect x={2} y={2} width={24} height={15} rx={2} stroke={palette.muted} strokeWidth={2}/><Path d="M6 6H8M13 6H15M20 6H22M7 12H21M7 23L14 30L21 23" stroke={palette.muted} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></Svg>
  </Pressable>
 </View>;
}
const styles=StyleSheet.create({
 instrument:{backgroundColor:palette.paper,borderRadius:22,padding:12},pair:{flexDirection:'row',gap:20,alignItems:'stretch'},field:{minWidth:0,gap:4},pairedField:{flex:1,flexBasis:0,width:0},stackedField:{width:'100%'},
 window:{minHeight:112,flexGrow:1,borderRadius:10,borderWidth:1,borderColor:palette.paper,padding:10,gap:4},editable:{borderColor:palette.subPaper,borderBottomWidth:2},active:{borderWidth:2,borderColor:palette.edit},pressed:{opacity:.75},
 label:{fontSize:14,lineHeight:21,color:palette.subPaper},input:{...typography.value,minHeight:56,padding:0},unit:{fontSize:16,lineHeight:23,color:palette.subPaper},error:{fontSize:15,color:palette.edit},
 tools:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},cancel:{minWidth:96,minHeight:48,paddingVertical:10,paddingHorizontal:16,borderRadius:10,backgroundColor:palette.surface2,justifyContent:'center',flexShrink:1},dismiss:{minWidth:48,minHeight:48,marginLeft:'auto',alignItems:'center',justifyContent:'center'},toolText:{...typography.body,color:palette.ink},
});
