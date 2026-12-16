import React from 'react';
import {StyleSheet,Text,View} from 'react-native';
import {palette} from './tokens';
export function ReceiptStatus(p:{code:string;label:string;detail?:string;announcement?:string}){return <View testID={`experience-receipt-${p.code}`} accessible accessibilityRole="text" accessibilityLiveRegion="polite" accessibilityLabel={p.announcement??[p.label,p.detail].filter(Boolean).join('. ')} style={styles.root}><Text style={styles.label}>{p.label}</Text>{p.detail?<Text style={styles.detail}>{p.detail}</Text>:null}</View>;}
const styles=StyleSheet.create({root:{borderLeftWidth:3,borderColor:palette.edge,paddingLeft:12,gap:4},label:{color:palette.ink,fontSize:17,lineHeight:25,fontWeight:'600'},detail:{color:palette.muted,fontSize:14,lineHeight:21}});
