import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import {contextualFixture} from '../../../test/contextualHarness';
import {contextTarget} from './referenceModel';
import {ContextualInstrument} from './ContextualInstrument';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:24,bottom:24,left:0,right:0})}));
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
const flush=async()=>{for(let i=0;i<100;i++)await Promise.resolve();};
test('reference is in Action, current fields stay empty, and one explicit confirmation keeps action-time provenance',async()=>{
 const f=contextualFixture(),at=Date.parse('2026-11-24T09:00:00Z'),c:any={state:f.state,loading:false,active:true,localOperations:[],notice:null,eventTime:()=>({epochMs:at,estimated:true}),recordFact:jest.fn(async()=>{}),refreshExecution:async()=>{},beginNext:async()=>{}};
 const reader:any={sessions:async()=>({state:'confirmed',value:f.page}),detail:async()=>({state:'confirmed',value:f.detail})};
 const root=createRoot();const by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0];
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,f.set.set_id)!,reader,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 await act(async()=>by('context-edit-load').props.onClick(event));expect(by('context-load').props.value).toBe('');expect(by('context-reference')).toBeDefined();expect(c.recordFact).not.toHaveBeenCalled();
 await act(async()=>by('context-load').props.onChangeText('18,5'));await act(async()=>by('context-edit-reps').props.onClick(event));expect(by('context-reps').props.value).toBe('');await act(async()=>by('context-reps').props.onChangeText('8'));
 await act(async()=>by('dm-end-editing').props.onClick(event));expect(c.recordFact).not.toHaveBeenCalled();expect(by('context-load')).toBeUndefined();
 await act(async()=>by('context-submit').props.onClick(event));
 expect(c.recordFact).toHaveBeenCalledTimes(1);expect(c.recordFact).toHaveBeenCalledWith(f.set.set_id,18.5,8,new Date(at).toISOString(),true);await act(async()=>root.unmount());
});
test('unavailable reference does not prevent otherwise allowed manual acquisition',async()=>{
 const f=contextualFixture(),c:any={state:f.state,loading:false,active:true,localOperations:[],notice:null};const root=createRoot();
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,f.set.set_id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 expect(root.container.queryAll(n=>n.props.testID==='context-edit-load')).toHaveLength(1);expect(root.container.queryAll(n=>n.props.testID==='context-reference-value')).toHaveLength(0);await act(async()=>root.unmount());
});
test('newer effective server observation is the primary readout after acknowledged local submission',async()=>{
 const f=contextualFixture(),id=f.set.set_id,localFact={completed:true,reps:8,setting:{kind:'MASS_KG',unit:'kg',value:18.5},context:f.exercise.prescription.context,performed_at:'2026-11-24T08:00:00Z',performed_at_estimated:false};
 f.state.local_facts[String(id)]={op_id:'prior-command',fact:localFact as any,local_revision:1,expected_server_revision:0,sync:'acked'};
 f.set.completed=true;f.set.revision=2;f.set.reps=7;f.set.observation={...localFact,reps:7,setting:{kind:'MASS_KG',unit:'kg',value:20}} as any;
 const c:any={state:f.state,loading:false,localOperations:[],notice:null};const root=createRoot();
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,id)!,reader:{sessions:async()=>({state:'confirmed',value:f.page}),detail:async()=>({state:'confirmed',value:f.detail})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';expect(root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ')).toContain('20');expect(root.container.queryAll(n=>n.props.testID==='context-continue')).toHaveLength(1);
 await act(async()=>root.unmount());
});

test('Carnet: a current server readback exposes continuation; an ACK alone remains a receipt',async()=>{
 const f=contextualFixture(),id=f.set.set_id,go=jest.fn(),fact={completed:true,reps:9,setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:f.exercise.prescription.context,performed_at:'2026-11-24T08:00:00Z',performed_at_estimated:false};
 f.state.local_facts[String(id)]={op_id:'same-local-command',fact:fact as any,local_revision:1,expected_server_revision:0,sync:'acked'};
 const c:any={state:f.state,loading:false,active:true,localOperations:[],notice:null},root=createRoot();
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue:go}));await flush();});
 expect(root.container.queryAll(n=>n.props.testID==='context-continue')).toHaveLength(0);
 expect(root.container.queryAll(n=>n.props.testID==='context-verify')).toHaveLength(1);expect(go).not.toHaveBeenCalled();await act(async()=>root.unmount());
});

test.each(['saved_local','acked'] as const)('native receipt %s exposes a single verification control',async sync=>{
 const f=contextualFixture(),id=f.set.set_id,fact:any={completed:true,reps:9,setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:f.exercise.prescription.context,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:false};f.state.local_facts[String(id)]={op_id:'one-operation',fact,local_revision:1,expected_server_revision:0,sync};
 const c:any={state:f.state,active:true,loading:false,localOperations:[],notice:null},root=createRoot();await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 expect(root.container.queryAll(n=>n.props.accessibilityRole==='button'&&n.props.accessibilityLabel==='Vérifier l’enregistrement')).toHaveLength(1);await act(async()=>root.unmount());
});

test.each(['saved_local','acked','failed'] as const)('receipt %s retains readonly value windows without an editing gesture',async sync=>{
 const f=contextualFixture(),id=f.set.set_id,fact:any={completed:true,reps:9,setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:f.exercise.prescription.context,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:false};f.state.local_facts[String(id)]={op_id:'preserved-dm-operation',fact,local_revision:1,expected_server_revision:0,sync};
 const c:any={state:f.state,active:true,loading:false,localOperations:[],notice:null,recordFact:jest.fn()},root=createRoot();await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 for(const field of ['load','reps']){const window=root.container.queryAll(n=>n.props.testID==='context-edit-'+field)[0];expect(window.props.accessibilityRole).toBe('text');expect(window.props.onPress).toBeUndefined();expect(window.props.accessibilityHint).toBeUndefined();}
 expect(c.recordFact).not.toHaveBeenCalled();expect(f.state.local_facts[String(id)].op_id).toBe('preserved-dm-operation');await act(async()=>root.unmount());
});

test('a failed verification is announced with options closed and never submits another fact',async()=>{
 const f=contextualFixture(),id=f.set.set_id;
 f.state.local_facts[String(id)]={op_id:'one-pending-command',fact:{completed:true,reps:9,setting:{kind:'MASS_KG',unit:'kg',value:17.5},context:f.exercise.prescription.context,performed_at:'2026-11-24T09:00:00Z',performed_at_estimated:false} as any,local_revision:1,expected_server_revision:0,sync:'saved_local'};
 const recordFact=jest.fn(),c:any={state:f.state,active:true,loading:false,localOperations:[],notice:null,recordFact,refreshExecution:async()=>{}},root=createRoot();
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{throw Error('synthetic unavailable');},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 const verify=root.container.queryAll(n=>n.props.testID==='context-verify')[0];
 await act(async()=>{verify.props.onClick(event);await flush();});
 expect(root.container.queryAll(n=>n.props.children==='Vérification indisponible · fait conservé'&&n.props.accessibilityLiveRegion==='polite')).toHaveLength(1);
 expect(recordFact).not.toHaveBeenCalled();
 await act(async()=>root.unmount());
});

test('controller notice stays readable without opening the secondary options',async()=>{
 const f=contextualFixture(),c:any={state:f.state,active:true,loading:false,localOperations:[],notice:'Lecture indisponible · témoin synthétique'},root=createRoot();
 await act(async()=>{root.render(React.createElement(ContextualInstrument,{controller:c,target:contextTarget(f.state,f.set.set_id)!,reader:{sessions:async()=>({state:'unknown'})} as any,revision:1,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}}));await flush();});
 expect(root.container.queryAll(n=>n.props.children==='Lecture indisponible · témoin synthétique'&&n.props.accessibilityLiveRegion==='polite')).toHaveLength(1);
 await act(async()=>root.unmount());
});
