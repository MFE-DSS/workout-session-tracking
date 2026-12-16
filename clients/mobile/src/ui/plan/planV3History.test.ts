import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import {PlanV3ExecutionScreen} from './PlanV3ExecutionScreen';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:47,bottom:34,left:0,right:0})}));
test('completed native session exposes actual typed history, synchronization and explicit correction',async()=>{
 const root=createRoot(),fact={setting:{kind:'MASS_KG',value:14,unit:'kg'},context:{load_semantics:'PER_IMPLEMENT',context_ref:'room-A',equipment_ref:'device-A'},reps:9,completed:true,performed_at:'2026-11-08T12:00:00Z',performed_at_estimated:true};
 const c:any={loading:false,notice:null,localOperations:[],capabilities:{supported_realizations:[{candidate_id:'rdl',display_name:'Soulevé de terre roumain'}]},state:{phase:'COMPLETE',source:{},local_facts:{},execution:{session_id:2,status:'completed',exercises:[{canonical_exercise_id:'rdl',se_id:3,prescription:fact,sets:[{set_id:4,set_index:1,revision:2,completed:true,reps:9,completed_at:fact.performed_at,observation:fact}]}]}}};
 await act(async()=>root.render(React.createElement(PlanV3ExecutionScreen,{controller:c,serverNowMs:0,onSync:async()=>{},onExit(){}})));
 const read=root.container.queryAll(n=>n.props.testID==='plan-v3-read-journal')[0];expect(read).toBeDefined();
 await act(async()=>read.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));
 expect(root.container.queryAll(n=>n.children.filter(x=>typeof x==='string').join('').includes('14 kg par élément')).length).toBeGreaterThan(0);
 const source=root.container.queryAll(n=>n.props.testID==='experience-fact-sources')[0];await act(async()=>source.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));expect(root.container.queryAll(n=>n.children.filter(x=>typeof x==='string').join('').includes('Date estimée')).length).toBeGreaterThan(0);
 expect(root.container.queryAll(n=>n.props.testID==='plan-v3-correct-4')).toHaveLength(1);
 await act(async()=>root.unmount());
});

import {PlanV3JournalScreen} from './PlanV3JournalScreen';
import {contextualFixture} from '../../../test/contextualHarness';
test.each(['saved_local','acked'] as const)('Carnet journal does not promote %s into a verified current fact',async sync=>{
 const f=contextualFixture(),id=f.set.set_id,fact:any={setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:f.exercise.prescription.context,reps:9,completed:true,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:true};
 f.state.local_facts[String(id)]={op_id:'kept-operation',fact,local_revision:1,expected_server_revision:0,sync};
 const root=createRoot(),c:any={state:f.state,localOperations:[],loading:false,notice:null};await act(async()=>root.render(React.createElement(PlanV3JournalScreen,{controller:c,onBack(){},onSync:async()=>{}})));
 expect(root.container.queryAll(n=>n.props.testID===`experience-receipt-${sync}`)).toHaveLength(1);
 const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';const shown=root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
 expect(shown).not.toContain('Enregistrée et relue');expect(shown).toContain('17,5 kg affichés');expect(shown).not.toContain('Réalisation confirmée');await act(async()=>root.unmount());
});

test('asynchronous journal verification failure retains a polite announcement',async()=>{
 const f=contextualFixture(),root=createRoot(),c:any={state:f.state,localOperations:[],loading:false,notice:null,refreshExecution:async()=>{throw Error('synthetic-offline');}};
 await act(async()=>root.render(React.createElement(PlanV3JournalScreen,{controller:c,onBack(){},onSync:async()=>{}})));
 const button=root.container.queryAll(n=>n.props.accessibilityLabel==='Synchroniser et relire')[0];await act(async()=>button.props.onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1}));
 expect(root.container.queryAll(n=>n.props.accessibilityLiveRegion==='polite'&&typeof n.props.children==='string'&&n.props.children.includes('réponse reste à vérifier'))).toHaveLength(1);await act(async()=>root.unmount());
});

// I5 native counterexample: a server snapshot may contain a prescribed set with no performed fact.
test.each([true,false])('journal separates a retained observation (completed=%s) from an unrecorded series',async completed=>{
 const f=contextualFixture(),first=f.exercise.sets[0],fact:any={setting:{kind:'MASS_KG',unit:'kg',value:0},context:f.exercise.prescription.context,reps:completed?9:null,completed,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:true};
 first.observation=fact;first.completed=completed;first.revision=1;first.completed_at=fact.performed_at;
 f.state.execution!.exercises=[f.exercise];f.exercise.sets=[first,{...first,set_id:first.set_id+1,set_index:2,observation:null,completed:false,completed_at:null,revision:0,reps:null}];
 const root=createRoot(),recordFact=jest.fn(),refreshExecution=jest.fn(),c:any={state:f.state,localOperations:[],loading:false,notice:null,recordFact,refreshExecution};
 await act(async()=>root.render(React.createElement(PlanV3JournalScreen,{controller:c,onBack(){},onSync:async()=>{}})));
 expect(root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(1);
 const absent=root.container.queryAll(n=>n.props.testID==='experience-receipt-unrecorded');expect(absent).toHaveLength(1);expect(absent[0].props.accessibilityLabel).toBe('Aucun fait enregistré');
 expect(root.container.queryAll(n=>n.props.accessibilityLabel==='Fait serveur conservé')).toHaveLength(1);
 expect(recordFact).not.toHaveBeenCalled();expect(refreshExecution).not.toHaveBeenCalled();
 await act(async()=>root.unmount());
});
