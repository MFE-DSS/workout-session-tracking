import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import fixture from '../fixtures/lab_fixture.json';
import type {SessionPlan} from '../domain/types';
import {initialState,reduce} from '../domain/workout';
import {TrainingCompleteScreen} from './TrainingCompleteScreen';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:24,bottom:24,left:0,right:0})}));
test('completion opens the existing next destination without inventing a recommendation or server readback',async()=>{
 const state=reduce(initialState,{type:'START',plan:fixture.plans['push-a'] as unknown as SessionPlan,nowMs:1800000000000}),close=jest.fn(),journal=jest.fn(),root=createRoot();
 const p:any={state,performance:{exercises:[],records:[],setsDone:0,setsPlanned:2},history:null,sessionsPerWeek:null,next:null,reducedMotion:true,onClose:close,onOpenLab:journal};
 await act(async()=>root.render(React.createElement(TrainingCompleteScreen,p)));const b=root.container.queryAll(n=>n.props.testID==='training-complete-close')[0];expect(b).toBeDefined();await act(async()=>b.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));expect(close).toHaveBeenCalledTimes(1);expect(journal).not.toHaveBeenCalled();await act(async()=>root.unmount());
});

test('Legacy completion retains the exact received series-detail source on explicit disclosure',async()=>{
 let state=reduce(initialState,{type:'START',plan:fixture.plans['push-a'] as unknown as SessionPlan,nowMs:1800000000000});const id=state.cursorSetId!;state=reduce(state,{type:'VALIDATED',setId:id,performedAt:{epochMs:1800000000000,estimated:true},nowMs:1800000000000});state=reduce(state,{type:'LOCAL_COMMIT',setId:id,ok:true});
 const root=createRoot(),p:any={state,performance:{exercises:[],records:[],setsDone:1,setsPlanned:2},history:null,sessionsPerWeek:null,next:null,reducedMotion:true,serverStateOf:()=> 'synced',onClose(){},onOpenLab(){}};
 await act(async()=>root.render(React.createElement(TrainingCompleteScreen,p)));const details=root.container.queryAll(n=>n.props.accessibilityLabel==='Détails des séries')[0];expect(details).toBeDefined();await act(async()=>details.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));expect(root.container.queryAll(n=>n.props.children==='Reçue par AUREN')).toHaveLength(1);await act(async()=>root.unmount());
});

test.each([
 ['pending','En attente d’envoi ou de confirmation','Sur cet appareil · envoi à vérifier'],
 ['refused','À vérifier — refusée par AUREN','Refusée · conservée sur l’appareil'],
] as const)('completion %s detail owns the fact until close, then restores its exact summary',async(server,detailLabel,summaryLabel)=>{
 let state=reduce(initialState,{type:'START',plan:fixture.plans['push-a'] as unknown as SessionPlan,nowMs:1800000000000});
 const id=state.cursorSetId!;state=reduce(state,{type:'VALIDATED',setId:id,performedAt:{epochMs:1800000000000,estimated:true},nowMs:1800000000000});state=reduce(state,{type:'LOCAL_COMMIT',setId:id,ok:true});
 const root=createRoot(),journal=jest.fn(),serverStateOf=jest.fn((setId:number)=>{expect(setId).toBe(id);return server;});
 const p:any={state,performance:{exercises:[],records:[],setsDone:1,setsPlanned:2},history:null,sessionsPerWeek:null,next:null,reducedMotion:true,serverStateOf,onClose(){},onOpenLab:journal};
 const hasText=(label:string)=>root.container.queryAll(n=>n.type==='Text'&&n.children.includes(label));
 const click=async(label:string)=>{const control=root.container.queryAll(n=>n.props.accessibilityLabel===label)[0];expect(control).toBeDefined();await act(async()=>control.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));};
 await act(async()=>root.render(React.createElement(TrainingCompleteScreen,p)));
 expect(hasText(summaryLabel)).toHaveLength(1);expect(hasText('Série 1')).toHaveLength(1);
 await click('Détails des séries');
 expect(hasText('Série 1')).toHaveLength(1);expect(hasText(detailLabel)).toHaveLength(1);expect(hasText(summaryLabel)).toHaveLength(0);expect(hasText('Reçue par AUREN')).toHaveLength(0);
 await click('Fermer');
 expect(hasText('Série 1')).toHaveLength(1);expect(hasText(summaryLabel)).toHaveLength(1);expect(hasText(detailLabel)).toHaveLength(0);
 await click('Détails des séries');await click('Journal local');
 expect(journal).toHaveBeenCalledTimes(1);expect(hasText(summaryLabel)).toHaveLength(1);expect(serverStateOf).toHaveBeenCalled();
 await act(async()=>root.unmount());
});
