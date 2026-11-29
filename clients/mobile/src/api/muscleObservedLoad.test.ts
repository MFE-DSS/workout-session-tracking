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
