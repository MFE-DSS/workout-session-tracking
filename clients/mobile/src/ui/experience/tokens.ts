import {StyleSheet} from 'react-native';
/** Carnet R2: one scoped presentation family. No business meaning is inferred from a color. */
export const palette = {canvas:'#121418',surface:'#1D2026',surface2:'#282D35',ink:'#F4F1EB',muted:'#B2B6BE',paper:'#F1EFEA',onPaper:'#181B20',subPaper:'#535B67',action:'#BAD7F2',onAction:'#121418',edge:'#707887',edit:'#225984',selected:'#C4C9D1',pending:'#F1C788',error:'#F2B3AD',confirmed:'#B9D8BF'} as const;
export const rhythm={xs:4,s:8,m:12,l:16,xl:24,xxl:32};
export const typography=StyleSheet.create({title:{fontSize:28,lineHeight:34,fontWeight:'700',color:palette.ink},body:{fontSize:17,lineHeight:25,color:palette.ink},label:{fontSize:14,lineHeight:21,color:palette.muted},value:{fontSize:44,lineHeight:54,fontWeight:'600',fontVariant:['tabular-nums'],color:palette.onPaper}});
