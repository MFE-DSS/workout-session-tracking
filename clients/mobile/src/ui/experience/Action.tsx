import React,{forwardRef} from 'react';
import {ActivityIndicator,Pressable,StyleSheet,Text,View} from 'react-native';
import {palette} from './tokens';
export type ActionProps={kind:'primary'|'secondary'|'navigation'|'disclosure';label:string;disabled?:boolean;busy?:boolean;selected?:boolean;expanded?:boolean;onPress:()=>void;onPressIn?:()=>void;testID?:string};
export const Action=forwardRef<React.ComponentRef<typeof View>,ActionProps>(function Action(p,ref){
 const primary=p.kind==='primary',navigation=p.kind==='navigation'||p.kind==='disclosure',disabled=!!(p.disabled||p.busy);
 return <Pressable ref={ref} testID={p.testID} accessibilityRole="button" accessibilityLabel={p.label} accessibilityState={{disabled,busy:!!p.busy,selected:p.selected,expanded:p.expanded}} disabled={disabled} onPress={p.onPress} onPressIn={p.onPressIn}
 style={({pressed})=>[styles.base,primary?styles.primary:navigation?styles.navigation:styles.secondary,p.selected&&styles.selected,pressed&&{opacity:.75},disabled&&{opacity:.55}]}>
 {p.busy?<ActivityIndicator color={primary?palette.onAction:palette.ink}/>:null}<Text style={[styles.label,{color:primary?palette.onAction:palette.ink}]}>{p.label}</Text>{navigation?<Text accessibilityElementsHidden importantForAccessibility="no" style={styles.chevron}>{p.kind==='disclosure'?(p.expanded?'−':'+'):'›'}</Text>:null}</Pressable>;
});
const styles=StyleSheet.create({base:{minHeight:48,paddingVertical:12,paddingHorizontal:16,flexDirection:'row',alignItems:'center',gap:8,borderRadius:14},primary:{minHeight:56,backgroundColor:palette.action},secondary:{backgroundColor:palette.surface2,borderWidth:1,borderColor:palette.edge},navigation:{paddingHorizontal:0},selected:{borderWidth:2,borderColor:palette.selected},label:{fontSize:17,lineHeight:25,fontWeight:'600',flex:1,flexShrink:1},chevron:{fontSize:24,color:palette.muted}});
