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

// L1 readback amendment. These cases catch masking a decoded server fact with
// an ACK, or falsely treating absent/contradictory readback as that fact.
function journalReadbackFixture(){
 const f=contextualFixture(),set=f.set,exercise=f.exercise;
 const fact:any={setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:{...exercise.prescription.context},reps:9,completed:true,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:true};
 Object.assign(set,{completed:true,reps:9,completed_at:fact.performed_at,observation:structuredClone(fact),revision:1});
 exercise.sets=[set];f.execution.exercises=[exercise];
 f.state.local_facts[String(set.set_id)]={op_id:'kept-l1-op',fact:structuredClone(fact),local_revision:1,expected_server_revision:0,sync:'acked'};
 const op:any={owner_id:7,session_id:f.execution.session_id,se_id:exercise.se_id,set_id:set.set_id,op_id:'kept-l1-op',local_revision:1,expected_server_revision:0,fact:structuredClone(fact),performed_at_estimated:true,recorded_at_ms:1,state:'acked'};
 const c:any={state:f.state,localOperations:[op],loading:false,notice:null,recordFact:jest.fn(),refreshExecution:jest.fn(),resolveRefusal:jest.fn()};
 return {...f,op,c};
}
const journalText=(x:any):string=>Array.isArray(x)?x.map(journalText).join(' '):typeof x==='string'||typeof x==='number'?String(x):x?.children?journalText(x.children):'';
async function renderJournal(f:ReturnType<typeof journalReadbackFixture>){
 const root=createRoot(),before=JSON.stringify(f.state),history=JSON.stringify(f.c.localOperations);
 await act(async()=>root.render(React.createElement(PlanV3JournalScreen,{controller:f.c,onBack(){},onSync:async()=>{}})));
 return {root,text:()=>journalText(root.container).replace(/\s+/g,' '),close:async()=>{
  expect(JSON.stringify(f.state)).toBe(before);expect(JSON.stringify(f.c.localOperations)).toBe(history);
  expect(f.c.recordFact).not.toHaveBeenCalled();expect(f.c.refreshExecution).not.toHaveBeenCalled();expect(f.c.resolveRefusal).not.toHaveBeenCalled();
  await act(async()=>root.unmount());
 }};
}
test('L1 Journal shows the reread revision1 while retaining its separate ACK operation',async()=>{
 const f=journalReadbackFixture(),v=await renderJournal(f);try{
  expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(1);
  expect(v.text()).toContain('Réalisation serveur confirmée');expect(v.text()).toContain('17,5 kg affichés par l’appareil · 9 reps faites');
  const sources=v.root.container.queryAll(n=>n.props.testID==='experience-fact-sources')[0];await act(async()=>sources.props.onClick({nativeEvent:{},stopPropagation(){}}));
  expect(v.text()).toContain('kept-l1-op');expect(v.text()).toContain('Reçu par le serveur · lecture à vérifier');
 }finally{await v.close();}
});
test('L1 Journal presents a newer server correction without rewriting the retained local operation',async()=>{
 const f=journalReadbackFixture();Object.assign(f.set,{revision:2,reps:10});f.set.observation!.setting!.value=18;f.set.observation!.reps=10;
 const v=await renderJournal(f);try{
  expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(1);
  expect(v.text()).toContain('18 kg affichés par l’appareil · 10 reps faites');expect(v.text()).not.toContain('17,5 kg affichés par l’appareil · 9 reps faites');
 }finally{await v.close();}
});
test.each([
 ['no observation',(f:any)=>{f.set.observation=null;}],
 ['unknown setting',(f:any)=>{f.set.observation.setting=null;}],
 ['non-finite setting',(f:any)=>{f.set.observation.setting.value=Infinity;}],
 ['unknown unit',(f:any)=>{f.set.observation.setting.unit='setting';}],
 ['wrong canonical exercise',(f:any)=>{f.set.observation.context.canonical_exercise_id='another-exercise';}],
 ['wrong equipment',(f:any)=>{f.set.observation.context.equipment_ref='another-device';}],
 ['unknown context',(f:any)=>{f.set.observation.context.context_ref=null;}],
 ['wrong side',(f:any)=>{f.set.observation.context.side='LEFT';}],
 ['wrong semantics',(f:any)=>{f.set.observation.context.load_semantics='PER_IMPLEMENT';}],
 ['malformed time',(f:any)=>{f.set.observation.performed_at='not-a-date';}],
 ['contradictory completion',(f:any)=>{f.set.observation.completed=false;}],
 ['contradictory reps',(f:any)=>{f.set.observation.reps=10;}],
 ['insufficient revision',(f:any)=>{f.set.revision=0;}],
 ['foreign operation owner',(f:any)=>{f.op.owner_id=8;}],
 ['foreign operation session',(f:any)=>{f.op.session_id+=1;}],
 ['foreign operation exercise',(f:any)=>{f.op.se_id+=1;}],
 ['duplicate set identity',(f:any)=>{f.exercise.sets.push({...f.set});}],
 ['unknown owner',(f:any)=>{f.state.owner_id=0;}],
] as const)('L1 Journal does not promote ACK with %s',(async(_name:string,mutate:(f:any)=>void)=>{
 const f=journalReadbackFixture();mutate(f);const v=await renderJournal(f);try{
  expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(0);
  expect(v.text()).not.toContain('Réalisation serveur confirmée');
 }finally{await v.close();}
}));
test.each(['saved_local','failed'] as const)('L1 Journal retains %s without claiming that the operation was re-read',async sync=>{
 const f=journalReadbackFixture();f.state.local_facts[String(f.set.set_id)].sync=sync;f.op.state=sync==='saved_local'?'pending':'failed';
 // No observation was obtained; a receipt or a refused operation cannot fill it.
 f.set.observation=null;f.set.revision=0;f.set.completed=false;f.set.reps=null;f.set.completed_at=null;
 const v=await renderJournal(f);try{expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(0);expect(v.text()).not.toContain('Réalisation serveur confirmée');if(sync==='failed')expect(v.text()).toContain('Refusé');}finally{await v.close();}
});
test('L1 Journal keeps a re-read non-completed observation distinct from a performed series',async()=>{
 const f=journalReadbackFixture();f.set.completed=false;f.set.reps=null;f.set.observation!.completed=false;f.set.observation!.reps=null;
 const v=await renderJournal(f);try{expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(1);expect(v.text()).toContain('Réalisation non confirmée');expect(v.text()).toContain('Répétitions inconnues');}finally{await v.close();}
});
test('L1 Journal preserves PER_IMPLEMENT without converting it into a total mass',async()=>{
 const f=journalReadbackFixture();f.exercise.canonical_exercise_id='romanian-deadlift-halteres';
 for(const c of [f.exercise.prescription.context,f.set.observation!.context,f.op.fact.context,f.state.local_facts[String(f.set.set_id)].fact.context]){c.canonical_exercise_id='romanian-deadlift-halteres';c.load_semantics='PER_IMPLEMENT';}
 const v=await renderJournal(f);try{expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(1);expect(v.text()).toContain('17,5 kg par élément');expect(v.text()).not.toContain('35 kg');}finally{await v.close();}
});

test.each(['missing setting','foreign equipment'] as const)('L1 later revision still needs qualified readback: %s',async broken=>{
 const f=journalReadbackFixture();f.set.revision=2;
 if(broken==='missing setting')f.set.observation!.setting=null;else f.set.observation!.context.equipment_ref='foreign-device';
 const v=await renderJournal(f);try{
  expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-server')).toHaveLength(0);
  expect(v.root.container.queryAll(n=>n.props.testID==='experience-receipt-acked')).toHaveLength(1);
  expect(v.text()).not.toContain('Réalisation serveur confirmée');
 }finally{await v.close();}
});
