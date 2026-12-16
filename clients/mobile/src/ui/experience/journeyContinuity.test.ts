/** Consumer parity witness: real controller + durable SQLite + existing outbox dispatcher.
 * HTTP is a synthetic boundary; this is neither native nor a physical acceptance run. */
import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import {SqliteFile} from '../../../test/sqliteFile';
import {contextualFixture} from '../../../test/contextualHarness';
import {openJournal} from '../../storage/journal';
import {SyncEngine} from '../../sync/syncEngine';
let mockDatabasePort:any;
jest.mock('expo-sqlite',()=>({openDatabaseAsync:async()=>mockDatabasePort}));
import {createSerialQueue} from '../../storage/serial';
import {FirstUseV3Controller} from '../../api/firstUseV3';
import {sendPlanV3Outbox} from '../../sync/planV3Sync';
import {ContextualInstrument} from '../contextual/ContextualInstrument';
import {contextTarget} from '../contextual/referenceModel';
import {PlanV3JournalScreen} from '../plan/PlanV3JournalScreen';
import {LibraryScreen} from '../library/LibraryScreen';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:24,bottom:24,left:0,right:0})}));
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
const flush=async()=>{for(let i=0;i<100;i++)await Promise.resolve();};
test('resume → performed entry → pending → cold restore → same operation ACK → exact readback → same journal fact',async()=>{
 const f=contextualFixture(),file=new SqliteFile(),root=createRoot(),owner=7,id=f.set.set_id;
 file.db.exec('CREATE TABLE active_session(id INTEGER PRIMARY KEY,snapshot TEXT NOT NULL,updated_at_ms INTEGER NOT NULL);CREATE TABLE outbox(op_id TEXT PRIMARY KEY,kind TEXT,target TEXT,payload TEXT,created_at_ms INTEGER,attempts INTEGER,state TEXT);');
 let outer:Awaited<ReturnType<typeof openJournal>>;
 const attach=async()=>{const p=file.port();p.getAllAsync=async(sql:string,...args:unknown[])=>file.db.prepare(sql).all(...args);p.runAsync=async(sql:string,...args:any[])=>file.db.prepare(sql).run(...(Array.isArray(args[0])?args[0]:args));mockDatabasePort=p;outer=await openJournal('synthetic-journey',{planV3OwnerId:owner});return outer.planV3!;};
 const clock=jest.spyOn(Date,'now').mockReturnValue(Date.parse(f.execution.server_now));
 let journal=await attach();await journal.claim(f.state,()=>true);
 let delivery:'unknown'|'confirmed'='unknown',transports=0,logicalApplications=0;const applied=new Set<string>();
 const sessions:any={execution:async()=>({state:'confirmed',value:structuredClone(f.execution)}),recordSet:async(session:number,set:number,uuid:string,revision:number,observation:any)=>{
  transports++;expect(session).toBe(f.execution.session_id);expect(set).toBe(id);expect(revision).toBe(0);
  if(delivery==='unknown')return {state:'unknown'};
  if(!applied.has(uuid)){applied.add(uuid);logicalApplications++;f.set.completed=true;f.set.reps=observation.reps;f.set.revision=1;f.set.observation=observation;}
  return {state:'confirmed',value:{state:'APPLIED'}};
 }};
 const newId=jest.fn(()=> '9b2c3462-cad8-4458-9b20-65d766540a01');
 const controller=()=>new FirstUseV3Controller({ownerId:owner,journal,sessions,plan:{},blueprint:{},calibration:{},newId,current:()=>true} as any);
 let c=controller();await c.restore();const reader:any={sessions:async()=>({state:'confirmed',value:f.page}),detail:async()=>({state:'confirmed',value:f.detail})};let revision=1,resumes=0;
 const by=(key:string)=>root.container.queryAll(n=>n.props.testID===key)[0];
 const press=async(key:string)=>act(async()=>{expect(by(key)).toBeDefined();by(key).props.onClick(event);await flush();});
 const instrument=()=>React.createElement(ContextualInstrument,{controller:c,target:contextTarget(c.state!,id)!,reader,revision:revision++,current:()=>true,serverNowMs:Date.now(),onSync:async()=>{},onExit(){},onJournal(){},onSubmitted(){},onContinue(){}});
 try{
  await act(async()=>root.render(React.createElement(LibraryScreen,{state:{index:{status:'unavailable',previous:false},detail:{status:'idle',previous:false},view:'INDEX',selectedRef:null},opening:{phase:'idle'},query:{section:'all',zone:null},existingSession:{session_id:f.execution.session_id,session_profile:'PLAN_V3'},existingSessionPresentation:{ownerId:owner,sessionId:f.execution.session_id,sessionProfile:'PLAN_V3',name:'Séance synthétique'},onResumeExisting:()=>{resumes++;},onFilter(){},onRefresh(){},onMore(){},onSelect(){},onBack(){},onAskStart(){},onConfirm(){},onVerify(){},onResume(){},onCancel(){}})));
  await press('library-resume-existing');expect(resumes).toBe(1);expect(newId).not.toHaveBeenCalled();
  await act(async()=>{root.render(instrument());await flush();});await press('context-edit-load');await act(async()=>by('context-load').props.onChangeText('17,5'));await press('context-edit-reps');await act(async()=>by('context-reps').props.onChangeText('9'));await press('context-submit');
  expect(newId).toHaveBeenCalledTimes(1);const durable=await journal.read(),op=durable!.local_facts[String(id)];expect(op.fact.setting?.value).toBe(17.5);expect(op.fact.reps).toBe(9);expect(op.sync).toBe('saved_local');
  let row=file.db.prepare('SELECT * FROM outbox').get();expect(row.op_id).toBe(op.op_id);const firstEngine=new SyncEngine(outer!,r=>sendPlanV3Outbox(r,sessions,journal,()=>true),()=>{});await firstEngine.kick();firstEngine.stop();expect((await journal.history(f.execution.session_id))[0].state).toBe('pending');
  await act(async()=>root.unmount());file.reopen();journal=await attach();c=controller();await c.restore();expect(c.state!.local_facts[String(id)].op_id).toBe(op.op_id);expect(newId).toHaveBeenCalledTimes(1);
  delivery='confirmed';row=file.db.prepare('SELECT * FROM outbox').get();const restoredEngine=new SyncEngine(outer!,r=>sendPlanV3Outbox(r,sessions,journal,()=>true),()=>{});await restoredEngine.kick();restoredEngine.stop();await c.refreshExecution();
  const next=createRoot();try{
   await act(async()=>{next.render(instrument());await flush();});expect(next.container.queryAll(n=>n.props.testID==='experience-receipt-readback')).toHaveLength(1);
   await act(async()=>next.render(React.createElement(PlanV3JournalScreen,{controller:c,onBack(){},onSync:async()=>{}})));
   const facts=next.container.queryAll(n=>n.props.accessibilityLabel?.includes('17,5 kg affichés'));expect(facts.length).toBeGreaterThan(0);
   expect((await journal.history(f.execution.session_id))[0]).toEqual(expect.objectContaining({owner_id:owner,session_id:f.execution.session_id,set_id:id,op_id:op.op_id,local_revision:1,state:'acked'}));
   expect(file.db.prepare('SELECT COUNT(*) AS n FROM outbox').get().n).toBe(1);expect(transports).toBe(2);expect(logicalApplications).toBe(1);expect(newId).toHaveBeenCalledTimes(1);
  }finally{await act(async()=>next.unmount());}
 }finally{await act(async()=>root.unmount());file.close();clock.mockRestore();}
});
