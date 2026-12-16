import React from 'react';
import {StyleSheet,Text,View} from 'react-native';
import {Action} from './Action';
import {palette,typography} from './tokens';
export function SessionOutline(p:{title:string;rows:ReadonlyArray<{id:string;label:string;secondary:string;current:boolean;series:ReadonlyArray<{id:string;label:string;statusLabel:string}>}>;onReturn:()=>void}){return <View style={{gap:20}}><Text accessibilityRole="header" style={typography.title}>{p.title}</Text>{p.rows.map((row,i)=><View key={row.id} style={[styles.row,row.current&&{borderLeftColor:palette.selected}]}><Text style={typography.label}>{String(i+1).padStart(2,'0')}{row.current?' · En cours':''}</Text><Text style={typography.body}>{row.label}</Text><Text style={typography.label}>{row.secondary}</Text>{row.series.map(s=><Text key={s.id} style={typography.label}>{s.label} · {s.statusLabel}</Text>)}</View>)}<Action testID="experience-outline-return" kind="navigation" label="Retour à la série" onPress={p.onReturn}/></View>;}
const styles=StyleSheet.create({row:{gap:6,paddingLeft:16,borderLeftWidth:2,borderLeftColor:palette.edge}});
