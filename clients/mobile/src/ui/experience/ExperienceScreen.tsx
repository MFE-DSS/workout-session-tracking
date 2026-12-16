import React,{createContext,useCallback,useEffect,useRef,useState} from 'react';
import {Keyboard,KeyboardAvoidingView,Platform,ScrollView,StyleSheet,Text,View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {palette,typography} from './tokens';
type FieldView=React.ComponentRef<typeof View>;
/** Presentation-only registration of the edited value AND its unit. */
export const FieldVisibilityContext=createContext<(field:FieldView|null)=>void>(()=>{});
export function ExperienceScreen(p:{title:string;subtitle?:string;leading?:React.ReactNode;trailing?:React.ReactNode;children:React.ReactNode;footer?:React.ReactNode}){
 const insets=useSafeAreaInsets(),[ime,setIme]=useState(false);
 const viewport=useRef<FieldView|null>(null),scroll=useRef<React.ComponentRef<typeof ScrollView>|null>(null),active=useRef<FieldView|null>(null),offset=useRef(0),frame=useRef<number|null>(null);
 const reveal=useCallback(()=>{
  if(!active.current)return;
  if(frame.current!==null)cancelAnimationFrame(frame.current);
  frame.current=requestAnimationFrame(()=>{
   frame.current=null;const field=active.current;if(!field)return;
   viewport.current?.measureInWindow((_x,top,_width,height)=>field.measureInWindow((_fx,y,_fw,h)=>{
    if(active.current!==field||height<=0||h<=0)return;
    // Large fields may exceed the viewport: reveal their value/unit end,
    // retaining ordinary scrolling to reach the label, without shrinking text.
    const dy=h>height-16?y+h-(top+height-8):y<top+8?y-(top+8):Math.max(0,y+h-(top+height-8));
    if(Math.abs(dy)>0.5)scroll.current?.scrollTo({y:Math.max(0,offset.current+dy),animated:false});
   }));
  });
 },[]);
 const register=useCallback((field:FieldView|null)=>{active.current=field;reveal();},[reveal]);
 useEffect(()=>{const a=Keyboard.addListener('keyboardDidShow',()=>{setIme(true);reveal();}),b=Keyboard.addListener('keyboardDidHide',()=>setIme(false));return()=>{a.remove();b.remove();if(frame.current!==null)cancelAnimationFrame(frame.current);};},[reveal]);
 return <FieldVisibilityContext.Provider value={register}><View testID="experience-safe-viewport" style={[styles.root,{paddingTop:insets.top}]}>
 <KeyboardAvoidingView style={styles.root} behavior={Platform.OS==='ios'?'padding':undefined}>
 <View ref={viewport} testID="experience-visible-body" style={styles.viewport} onLayout={reveal}>
 <ScrollView ref={scroll} testID="experience-scroll" keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" automaticallyAdjustKeyboardInsets={false} onScroll={e=>{offset.current=e.nativeEvent.contentOffset.y;}} scrollEventThrottle={16} onContentSizeChange={reveal} contentContainerStyle={[styles.content,{paddingTop:16,paddingBottom:p.footer?16:insets.bottom+24}]}>
 {p.leading||p.trailing?<View testID="experience-navigation" style={styles.heading}><View style={{flex:1,minWidth:0}}>{p.leading}</View>{p.trailing}</View>:null}<View testID="experience-heading" style={{gap:4}}><Text accessibilityRole="header" style={typography.title}>{p.title}</Text>{p.subtitle?<Text style={typography.label}>{p.subtitle}</Text>:null}</View>
 {p.children}</ScrollView></View>{p.footer?<View testID="experience-footer" style={[styles.footer,{paddingBottom:ime?8:insets.bottom+12}]}>{p.footer}</View>:null}</KeyboardAvoidingView></View></FieldVisibilityContext.Provider>;
}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:palette.canvas},viewport:{flex:1,overflow:'hidden'},content:{flexGrow:1,paddingHorizontal:20,gap:24},heading:{flexDirection:'row',alignItems:'flex-start',gap:12},footer:{gap:8,paddingTop:8,paddingHorizontal:20,backgroundColor:palette.canvas}});
