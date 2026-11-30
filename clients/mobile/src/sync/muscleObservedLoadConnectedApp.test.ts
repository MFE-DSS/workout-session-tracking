/** Full ConnectedApp + real NUT clients/resources + file SQLite. Only OS/RPC boundaries are synthetic. */
import React,{act} from 'react';
import {createRoot,type Root} from 'test-renderer';
import {DatabaseSync} from 'node:sqlite';
import {createHash} from 'node:crypto';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {nutritionCanonical,NUT_FIELDS} from '../domain/nutritionCommand';
import {firstUse,historical,negotiatedReply} from '../../test/missionActionHarness';
import {historyPage} from '../../test/trainingHistoryHarness';

const mockConnections=new Map<string,DatabaseSync>();let mockDir:string,mockCredential:string|null='rt1.body-device.secret';
let mockOperation=0;
jest.mock('expo-sqlite',()=>({openDatabaseAsync:async(name:string)=>{
 if(!mockConnections.has(name))mockConnections.set(name,new(require('node:sqlite').DatabaseSync)(require('node:path').join(mockDir,name)));
 const db=mockConnections.get(name)!;const h:any={execAsync:async(s:string)=>db.exec(s),runAsync:async(s:string,...a:any[])=>db.prepare(s).run(...(Array.isArray(a[0])?a[0]:a)),getFirstAsync:async(s:string,...a:any[])=>db.prepare(s).get(...(Array.isArray(a[0])?a[0]:a))??null,getAllAsync:async(s:string,...a:any[])=>db.prepare(s).all(...(Array.isArray(a[0])?a[0]:a)),withExclusiveTransactionAsync:async(f:any)=>{db.exec('BEGIN IMMEDIATE');try{await f(h);db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}}};return h;
}}));
jest.mock('expo-crypto',()=>({randomUUID:()=>`nut-ui-${++mockOperation}`,CryptoDigestAlgorithm:{SHA256:'SHA256'},digestStringAsync:async(_algorithm:string,s:string)=>require('node:crypto').createHash('sha256').update(s).digest('hex')}));
jest.mock('../auth/credentialStore',()=>({credentialStore:{read:async()=>mockCredential,write:async(v:string)=>{mockCredential=v;},clear:async()=>{mockCredential=null;}}}));
jest.mock('../storage/ownershipStore',()=>({openOwnershipBook:async()=>jest.requireActual('../storage/ownershipStore').createOwnershipBook(await require('expo-sqlite').openDatabaseAsync('auren-owners-v1.db'))}));
jest.mock('../storage/legacyInspection',()=>({inspectLegacyJournal:async()=>({snapshot:null,sets:[],outbox:[]})}));
jest.mock('../native/restNotification',()=>({restNotification:{onDelivery:()=>()=>{},cancel:async()=>{},prepare:async()=>false,schedule:async()=>null}}));
jest.mock('../native/keepAwake',()=>({keepAwake:{enable:()=>{},disable:()=>{}}}));
jest.mock('../native/motion',()=>({useReducedMotion:()=>true,announce:()=>{}}));
jest.mock('../native/feedback',()=>({feedback:new Proxy({},{get:()=>()=>{}})}));
jest.mock('../shell/routeContext',()=>({shellRoutes:{}}));
jest.mock('react-native-safe-area-context',()=>({SafeAreaView:({children,...props}:any)=>require('react').createElement(require('react-native').View,props,children),useSafeAreaInsets:()=>({top:47,bottom:34,left:0,right:0}),useSafeAreaFrame:()=>({width:390,height:844}),SafeAreaProvider:({children}:any)=>children}));
jest.mock('expo-router',()=>({useFocusEffect:(fn:any)=>require('react').useEffect(fn,[fn]),ExpoRoot:()=>{
 const React=require('react'),{Pressable,Text,View}=require('react-native'),shell=require('../shell/ShellContext').useShell();
 const [tab,setTab]=React.useState('today');return React.createElement(View,null,...['profil','progres'].map(t=>React.createElement(Pressable,{key:t,testID:`nutrition-tab-${t}`,onPress:()=>setTab(t)},React.createElement(Text,null,t))),tab==='today'?shell.today:tab==='profil'?shell.account:shell.progress);
}}));

import {muscleFixture} from '../../test/muscleObservedLoadFixtures';
const originalTarget=process.env.EXPO_PUBLIC_API_URL;let App:React.ComponentType,root:Root;let mockOwner=1;let historicalMode=false,holdMission:((v:Response)=>void)|null=null;const requests:{path:string;method:string}[]=[];
const reply=(v:any,headers:any={})=>({ok:true,status:200,json:async()=>v,text:async()=>JSON.stringify(v),headers:{get:(k:string)=>headers[k.toLowerCase()]??null}}) as Response;
beforeAll(()=>{process.env.EXPO_PUBLIC_API_URL='https://muscle-synthetic.invalid';jest.spyOn(global,'fetch').mockImplementation(async(input,init)=>{const u=new URL(String(input)),path=u.pathname.replace('/api/mobile/v1','');requests.push({path,method:init?.method??'GET'});if(path==='/auth/me')return reply({id:mockOwner,username:'synthetic',server_now:new Date().toISOString()});if(path==='/auth/logout')return reply({});if(path==='/auth/refresh'||path==='/auth/login')return reply({access_token:'synthetic',refresh_token:'rt1.body-device.secret',access_expires_in:900,server_now:new Date().toISOString()});if(path==='/mission-action'){if(holdMission)return await new Promise<Response>(resolve=>{holdMission=resolve;});const h=historical();h.owner_id=1;return negotiatedReply(historicalMode?h:firstUse(1),200,false);}if(path==='/me/muscle-observed-load'){const r=muscleFixture();r.window={from:u.searchParams.get('from'),until:u.searchParams.get('until'),time_zone:'UTC'};r.as_of=new Date(Date.now()+1000).toISOString();r.facts[0].completed_at=new Date(Date.parse(r.window.from)+1000).toISOString();return reply(r,{'cache-control':'no-store'});}return{...reply({}),ok:false,status:404};});App=require('../../ConnectedApp').default;});
beforeEach(()=>{mockDir=mkdtempSync(join(tmpdir(),'auren-muscle-connected-'));mockCredential='rt1.body-device.secret';requests.length=0;mockOwner=1;historicalMode=false;holdMission=null;root=createRoot();});
afterEach(async()=>{await act(async()=>root.unmount());for(const db of mockConnections.values())db.close();mockConnections.clear();rmSync(mockDir,{recursive:true,force:true});});
afterAll(()=>{jest.restoreAllMocks();if(originalTarget===undefined)delete process.env.EXPO_PUBLIC_API_URL;else process.env.EXPO_PUBLIC_API_URL=originalTarget;});
const flush=async()=>{for(let i=0;i<450;i++)await Promise.resolve();};const node=(id:string)=>root.container.queryAll((n:any)=>n.props.testID===id)[0]?.props;
async function press(id:string){expect(node(id)).toBeDefined();await act(async()=>{node(id).onClick({nativeEvent:{},stopPropagation(){},currentTarget:1,target:1});await flush();});}
test('real ConnectedApp exploration preserves mounted Mission and durable mutation rows without any business POST',async()=>{await act(async()=>{root.render(React.createElement(App));await flush();});await press('mission-action-details');const snapshot=()=>[...mockConnections.values()].map(db=>db.prepare("SELECT name,sql FROM sqlite_master WHERE type='table'").all());const before=snapshot();await press('mission-work-open');expect(node('muscle-instrument')).toBeDefined();expect(node('muscle-mission-preserved').importantForAccessibility).toBe('no-hide-descendants');await press('muscle-sources');await press('muscle-back');await press('muscle-back');expect(node('mission-action-detail')).toBeDefined();expect(snapshot()).toEqual(before);expect(requests.filter(r=>r.method!=='GET'&&!r.path.startsWith('/auth/'))).toEqual([]);expect(requests.filter(r=>r.path==='/me/muscle-observed-load')).toHaveLength(1);});

test('prepared historical mission survives a foreground refresh while the reader is open',async()=>{historicalMode=true;await act(async()=>{root.render(React.createElement(App));await flush();});await press('mission-action-other');await press('mission-prepare');await press('mission-work-open');holdMission=()=>{};const rn=require('react-native'),registration=rn.AppState.addEventListener.mock.calls.filter((x:any)=>x[0]==='change').at(-1);await act(async()=>{registration[1]('active');await flush();});expect(node('mission-prepare')?.accessibilityState.expanded).toBe(true);const h=historical();h.owner_id=1;const resolve=holdMission as unknown as (v:Response)=>void;holdMission=null;await act(async()=>{resolve(negotiatedReply(h,200,false));await flush();});await press('muscle-back');expect(node('mission-prepare').accessibilityState.expanded).toBe(true);expect(requests.filter(r=>r.method!=='GET'&&!r.path.startsWith('/auth/'))).toEqual([]);});

test('a new owner never inherits the frozen historical Mission while its own read is pending',async()=>{historicalMode=true;await act(async()=>{root.render(React.createElement(App));await flush();});await press('mission-action-other');await press('mission-prepare');await press('mission-work-open');await press('muscle-back');await press('nutrition-tab-profil');await press('settings-signout');for(const [label,value] of [['Identifiant','owner-b'],['Mot de passe','synthetic-password']]){const field=root.container.queryAll((n:any)=>n.props.accessibilityLabel===label&&n.props.onChangeText)[0];await act(async()=>field.props.onChangeText(value));}mockOwner=2;holdMission=()=>{};await press('login');expect(node('mission-prepare')).toBeUndefined();const h=historical();h.owner_id=2;const resolve=holdMission as unknown as(v:Response)=>void;holdMission=null;await act(async()=>{resolve(negotiatedReply({...h,requested_path:'FIRST_USE',state:'UNAVAILABLE',source:'OWNED_FIRST_USE',primary_action:null,payload:null,reason:'EXECUTION_PROFILE_REQUIRED'},200,false));await flush();});});
