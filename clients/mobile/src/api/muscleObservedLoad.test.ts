import {AuthSession} from '../auth/authSession';
import {ApiFailure} from './http';
import {muscleFixture,FIXTURE_WINDOW} from '../../test/muscleObservedLoadFixtures';
declare const require:(path:string)=>any;
const api=(()=>{try{return require('./muscleObservedLoad');}catch(e:any){if(e.code!=='MODULE_NOT_FOUND')throw e;return{};}})();
function auth(){let stored:string|null='rt1.test.synthetic';const call:any=async(path:string)=>path==='/auth/me'?{id:1}:{token_type:'Bearer',access_token:'synthetic',refresh_token:stored,access_expires_in:900,server_now:'2026-11-25T00:00:00Z'};return{call,auth:new AuthSession(call,{read:async()=>stored,write:async x=>{stored=x;},clear:async()=>{stored=null;}},()=>0)};}
test('GET negotiates fixed header and identity without mutation',async()=>{
 expect(typeof api.createMuscleObservedLoadTransport).toBe('function');if(!api.createMuscleObservedLoadTransport)return;
 const calls:any[]=[];const fetcher=async(url:any,init:any)=>{calls.push({url,init});return{status:200,ok:true,headers:{get:(k:string)=>k.toLowerCase()==='cache-control'?'no-store':null},text:async()=>JSON.stringify(muscleFixture())};};
 const read=api.createMuscleObservedLoadTransport('https://synthetic.invalid/',fetcher);const a=auth();const client=new api.MuscleObservedLoadClient(a.auth,a.call,read);
 expect((await client.read(FIXTURE_WINDOW)).state).toBe('confirmed');expect(calls).toHaveLength(1);expect(calls[0].init.method).toBe('GET');
 expect(calls[0].init.headers['X-Auren-Muscle-Observed-Load-Contract']).toBe('muscle-observed-load/1.0.0');expect(calls[0].init.credentials).toBe('omit');expect(calls[0].url).toContain('/api/mobile/v1/me/muscle-observed-load?from=');
});
test.each([401,406,422,503])('preserves refusal %s',async(status)=>{
 expect(typeof api.MuscleObservedLoadClient).toBe('function');if(!api.MuscleObservedLoadClient)return;
 const a=auth(),client=new api.MuscleObservedLoadClient(a.auth,a.call,async()=>{throw new ApiFailure('http',status,'synthetic_refusal');});const out=await client.read(FIXTURE_WINDOW);
 expect(out.status).toBe(status);expect(out.state).toBe(status===503?'unavailable':'rejected');
});
test('bounds body and rejects cacheable response',async()=>{
 expect(typeof api.createMuscleObservedLoadTransport).toBe('function');if(!api.createMuscleObservedLoadTransport)return;
 for(const [body,cache] of [[' '.repeat(1048577),'no-store'],[JSON.stringify(muscleFixture()),'public']]){
  const read=api.createMuscleObservedLoadTransport('https://synthetic.invalid',async()=>({ok:true,status:200,headers:{get:()=>cache},text:async()=>body}));await expect(read(FIXTURE_WINDOW,'synthetic')).rejects.toThrow();
 }
});
test('timeout also covers delayed response body',async()=>{
 expect(typeof api.createMuscleObservedLoadTransport).toBe('function');if(!api.createMuscleObservedLoadTransport)return;
 jest.useFakeTimers();try{
  const read=api.createMuscleObservedLoadTransport('https://synthetic.invalid',async()=>({ok:true,status:200,headers:{get:()=> 'no-store'},text:()=>new Promise(()=>{})}));const p=read(FIXTURE_WINDOW,'synthetic');const result=expect(p).rejects.toBeInstanceOf(ApiFailure);await jest.advanceTimersByTimeAsync(10001);await result;
 }finally{jest.useRealTimers();}
});

function periodAuth(serverNow:unknown='2026-11-25T00:00:00Z') {
 const a=auth();const call=jest.fn(async(path:string)=>path==='/auth/me'?{id:1,server_now:serverNow}:a.call(path));return {...a,call};
}
function periodResponse(window:any) {return {...muscleFixture('empty'),window:{...window},as_of:new Date(Date.parse(window.until)+1000).toISOString()};}
test.each(['2026-11-25T00:00:00.250Z','2036-02-28T23:59:59Z','2020-01-01T00:00:00Z'])('period ignores device wall time %s',async(wall)=>{
 jest.useFakeTimers({now:Date.parse(wall)});try {
  const a=periodAuth(),reader=jest.fn(async(w:any)=>periodResponse(w)),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);
  expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
  const result=await client.readPeriod(14);expect(result.outcome.state).toBe('confirmed');expect(result.window).toEqual({from:'2026-11-11T00:00:00Z',until:'2026-11-25T00:00:00Z',time_zone:'UTC'});
  expect(reader).toHaveBeenCalledTimes(1);expect(reader.mock.calls[0][0]).toEqual(result.window);expect(a.call.mock.calls.map(x=>x[0])).toEqual(['/auth/me']);expect(jest.getTimerCount()).toBe(0);
 }finally{jest.useRealTimers();}
});
test.each([7,14,28])('period %s uses declared server millisecond precision across UTC year boundary',async(days)=>{
 const server='2027-01-01T00:00:00.123Z',a=periodAuth(server),reader=jest.fn(async(w:any)=>periodResponse(w)),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);
 expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 const result=await client.readPeriod(days);expect(result.outcome.state).toBe('confirmed');expect(result.window.until).toBe(server);expect(result.window.from).toMatch(/\.123Z$/);expect(Date.parse(result.window.until)-Date.parse(result.window.from)).toBe(days*86400000);
});
test.each([undefined,null,'not-a-date','2026-02-30T00:00:00Z','2026-11-25T00:00:00','2026-11-25T00:00:00.'+'1'.repeat(30)+'Z'])('missing or invalid server observation is unknown without SCI call',async(serverNow)=>{
 const a=periodAuth(serverNow),reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 if(serverNow===undefined)a.call.mockImplementation(async()=>({id:1}) as any);
 expect(await client.readPeriod(14)).toEqual({outcome:{state:'unknown'},window:null});expect(reader).not.toHaveBeenCalled();
});
test.each([0,-1,1.5,Number.MAX_SAFE_INTEGER+1])('invalid owner %s cannot establish a period',async(id)=>{
 const a=periodAuth();a.call.mockImplementation(async()=>({id,server_now:'2026-11-25T00:00:00Z'}) as any);const reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 expect(await client.readPeriod(14)).toEqual({outcome:{state:'unknown'},window:null});expect(reader).not.toHaveBeenCalled();
});
test('explicit window keeps its exact supplied bounds even with a different server clock',async()=>{
 const a=periodAuth('2027-01-01T00:00:00Z'),reader=jest.fn(async(_w:any)=>muscleFixture()),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);
 expect((await client.read(FIXTURE_WINDOW)).state).toBe('confirmed');expect(reader.mock.calls[0][0]).toEqual(FIXTURE_WINDOW);
});
test('owner lookup timeout never emits a late SCI request',async()=>{
 jest.useFakeTimers();try{
  const a=periodAuth();let resolve!:(v:any)=>void;a.call.mockImplementation(()=>new Promise(r=>{resolve=r;}) as any);const reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
  const pending=client.readPeriod(14);for(let i=0;i<25;i++)await Promise.resolve();await jest.advanceTimersByTimeAsync(10001);expect(await pending).toEqual({outcome:{state:'unknown'},window:null});resolve({id:1,server_now:'2026-11-25T00:00:00Z'});await Promise.resolve();expect(reader).not.toHaveBeenCalled();expect(jest.getTimerCount()).toBe(0);
 }finally{jest.useRealTimers();}
});
test.each([10001,-1,NaN])('elapsed monotonic discontinuity %s discards stale authority',async(elapsed)=>{
 let mono=0;const a=periodAuth();a.call.mockImplementation(async()=>{mono=elapsed;return {id:1,server_now:'2026-11-25T00:00:00Z'};});const reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>mono);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 expect(await client.readPeriod(14)).toEqual({outcome:{state:'unknown'},window:null});expect(reader).not.toHaveBeenCalled();
});
test('owner replacement before observation resolves cancels without a period or SCI read',async()=>{
 const a=periodAuth();let resolve!:(v:any)=>void;a.call.mockImplementation(()=>new Promise(r=>{resolve=r;}) as any);const reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 const pending=client.readPeriod(14);for(let i=0;i<25;i++)await Promise.resolve();await a.auth.logout();resolve({id:1,server_now:'2026-11-25T00:00:00Z'});expect(await pending).toEqual({outcome:{state:'cancelled'},window:null});expect(reader).not.toHaveBeenCalled();
});
test('SCI refusal retains established server window without a second request',async()=>{
 const a=periodAuth(),reader=jest.fn(async()=>{throw new ApiFailure('http',422,'invalid_muscle_observed_load_query');}),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(typeof client.readPeriod).toBe('function');if(!client.readPeriod)return;
 const result=await client.readPeriod(14);expect(result.outcome).toEqual({state:'rejected',status:422,code:'invalid_muscle_observed_load_query'});expect(result.window.until).toBe('2026-11-25T00:00:00Z');expect(reader).toHaveBeenCalledTimes(1);
});

test('expired authorization cannot dispatch SCI after the consultation deadline',async()=>{
 let mono=0,renewals=0,release!:(v:any)=>void;let stored:string|null='rt1.test.synthetic';const pair={token_type:'Bearer',access_token:'synthetic',refresh_token:'rt1.test.synthetic',access_expires_in:900,server_now:'2026-11-25T00:00:00Z'};
 const call:any=async(path:string)=>{if(path==='/auth/me'){mono=870000;return{id:1,server_now:'2026-11-25T00:00:00Z'};}if(++renewals===2)return new Promise(resolve=>{release=resolve;});return pair;};
 const session=new AuthSession(call,{read:async()=>stored,write:async t=>{stored=t;},clear:async()=>{stored=null;}},()=>mono);await session.refresh();mono=869999;
 const reader=jest.fn(async(w:any)=>periodResponse(w)),client=new api.MuscleObservedLoadClient(session,call,reader,()=>mono);const pending=client.readPeriod(14);for(let i=0;i<30;i++)await Promise.resolve();expect(renewals).toBe(2);expect(reader).not.toHaveBeenCalled();mono=885001;release(pair);expect(await pending).toEqual({outcome:{state:'unknown'},window:null});expect(reader).not.toHaveBeenCalled();
});
test('a scientific401 is observed once without automatic auth replay of SCI',async()=>{
 const a=periodAuth(),reader=jest.fn(async()=>{throw new ApiFailure('http',401,'unauthorized');}),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);const result=await client.readPeriod(14);expect(result.outcome).toEqual({state:'rejected',status:401,code:'unauthorized'});expect(reader).toHaveBeenCalledTimes(1);
});
test.each(['from','until'])('submillisecond divergence of echoed %s is not the requested observation',async(bound)=>{
 const a=periodAuth('2027-01-01T00:00:00.123Z'),reader=jest.fn(async(w:any)=>{const v=periodResponse(w);v.window[bound]=v.window[bound].replace('.123Z','.123111Z');return v;}),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);const result=await client.readPeriod(14);expect(result.outcome.state).toBe('unknown');expect(result.window.until).toBe('2027-01-01T00:00:00.123Z');
});
test('an owner observation finer than the declared millisecond clock is unknown, never silently rounded',async()=>{
 const a=periodAuth('2027-01-01T00:00:00.123456Z'),reader=jest.fn(),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect(await client.readPeriod(14)).toEqual({outcome:{state:'unknown'},window:null});expect(reader).not.toHaveBeenCalled();
});
test.each(['2027-01-01T00:00:00.123000Z','2027-01-01T00:00:00.000000Z'])('equivalent trailing zeros of the millisecond observation %s remain admissible',async(server)=>{
 const a=periodAuth(server),reader=jest.fn(async(w:any)=>{const v=periodResponse(w);v.window.from=new Date(Date.parse(w.from)).toISOString();v.window.until=new Date(Date.parse(w.until)).toISOString();return v;}),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect((await client.readPeriod(14)).outcome.state).toBe('confirmed');
});
test('a real fixture fact below the millisecond end remains admitted without changing the protected decoder',async()=>{
 const a=periodAuth('2026-11-02T00:00:00.123Z'),reader=jest.fn(async(w:any)=>{const v=muscleFixture();v.window=w;v.facts[0].completed_at='2026-11-02T00:00:00.122999Z';return v;}),client=new api.MuscleObservedLoadClient(a.auth,a.call,reader,()=>0);expect((await client.readPeriod(14)).outcome.state).toBe('confirmed');
});
