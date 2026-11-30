import {AuthSession} from '../auth/authSession';
import {ApiFailure,type Transport} from './http';
import {decodeMuscleObservedLoad,validMuscleInstant,type MuscleObservedLoadRead,type MuscleObservedLoadWindow} from './muscleObservedLoadDTO';
export const MUSCLE_OBSERVED_LOAD_VERSION='muscle-observed-load/1.0.0';
export type MuscleObservedLoadReader=(window:MuscleObservedLoadWindow,token:string)=>Promise<unknown>;
export type MuscleObservedLoadOutcome={state:'confirmed';value:MuscleObservedLoadRead}|{state:'cancelled'|'unknown'}|{state:'unavailable'|'rejected';status:number;code:string|null};
export type MuscleObservedLoadPeriod=7|14|28;
export type MuscleObservedLoadPeriodOutcome={outcome:MuscleObservedLoadOutcome;window:MuscleObservedLoadWindow|null};
const validWindow=(w:MuscleObservedLoadWindow)=>w.time_zone==='UTC'&&validMuscleInstant(w.from)&&validMuscleInstant(w.until)&&Date.parse(w.from)<Date.parse(w.until);
// Compare validated UTC instants without collapsing distinct decimal fractions.
const instantKey=(v:string)=>{const [seconds,fraction='']=v.slice(0,-1).split('.');return seconds+'.'+fraction.replace(/0+$/,'');};
function bytes(text:string){let total=0;for(const c of text){const p=c.codePointAt(0)!;total+=p<128?1:p<2048?2:p<65536?3:4;if(total>1048576)return total;}return total;}
export function createMuscleObservedLoadTransport(baseUrl:string,fetchImpl:typeof fetch=fetch):MuscleObservedLoadReader {
 const base=baseUrl.replace(/\/+$/,'');
 return async(window,token)=>{
  if(!validWindow(window))throw new ApiFailure('http',422,'invalid_muscle_observed_load_query');
  const abort=new AbortController();let timer:ReturnType<typeof setTimeout>|undefined;
  const deadline=new Promise<never>((_,reject)=>{timer=setTimeout(()=>{abort.abort();reject(new ApiFailure('network'));},10000);});
  const work=async()=>{
   const query=`from=${encodeURIComponent(window.from)}&until=${encodeURIComponent(window.until)}&time_zone=UTC`;
   const response=await fetchImpl(`${base}/api/mobile/v1/me/muscle-observed-load?${query}`,{method:'GET',credentials:'omit',signal:abort.signal,headers:{Accept:'application/json',Authorization:`Bearer ${token}`,'X-Auren-Muscle-Observed-Load-Contract':MUSCLE_OBSERVED_LOAD_VERSION}});
   if(Number(response.headers.get('Content-Length'))>1048576)throw new ApiFailure('network');
   const text=await response.text();if(bytes(text)>1048576)throw new ApiFailure('network');
   const raw=JSON.parse(text);
   if(!response.ok)throw new ApiFailure('http',response.status,typeof raw?.detail?.error==='string'?raw.detail.error:null);
   if(!/\bno-store\b/i.test(response.headers.get('Cache-Control')??''))throw new ApiFailure('network');
   return raw;
  };
  try{return await Promise.race([work(),deadline]);}catch(e){if(e instanceof ApiFailure)throw e;throw new ApiFailure('network');}finally{if(timer!==undefined)clearTimeout(timer);}
 };
}
export class MuscleObservedLoadClient {
 constructor(private readonly auth:AuthSession,private readonly call:Transport,private readonly reader:MuscleObservedLoadReader,private readonly mono:()=>number=()=>performance.now()){}
 async readPeriod(days:MuscleObservedLoadPeriod):Promise<MuscleObservedLoadPeriodOutcome>{
  const revision=this.auth.revision;let window:MuscleObservedLoadWindow|null=null,timer:ReturnType<typeof setTimeout>|undefined;
  try{
   if(![7,14,28].includes(days))return{outcome:{state:'rejected',status:422,code:'invalid_muscle_observed_load_query'},window:null};
   const started=this.mono();if(!Number.isFinite(started))return{outcome:{state:'unknown'},window:null};
   const owner=await Promise.race([
    this.auth.authorized(token=>this.call<{id:number;server_now:unknown}>('/auth/me',{token})),
    new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new ApiFailure('network')),10000);}),
   ]);
   if(timer!==undefined)clearTimeout(timer);
   if(revision!==this.auth.revision)return{outcome:{state:'cancelled'},window:null};
   const elapsed=this.mono()-started;
   if(!Number.isFinite(elapsed)||elapsed<0||elapsed>=10000||!owner||!Number.isSafeInteger(owner.id)||owner.id<=0||typeof owner.server_now!=='string'||owner.server_now.length>40||!validMuscleInstant(owner.server_now))return{outcome:{state:'unknown'},window:null};
   // The new observation has declared millisecond resolution. Equivalent
   // trailing zeroes are allowed; finer observations are never silently rounded.
   if(instantKey(owner.server_now)!==instantKey(new Date(Date.parse(owner.server_now)).toISOString()))return{outcome:{state:'unknown'},window:null};
   const suffix=/(\.\d+)?Z$/.exec(owner.server_now)![0];
   window={from:new Date(Date.parse(owner.server_now)-days*86400000).toISOString().replace(/\.\d{3}Z$/,suffix),until:owner.server_now,time_zone:'UTC'};
   if(!validWindow(window))return{outcome:{state:'unknown'},window:null};
   const raw=await this.auth.authorized(token=>{
    const age=this.mono()-started;
    if(revision!==this.auth.revision||!Number.isFinite(age)||age<0||age>=10000){window=null;throw new ApiFailure('network');}
    return this.reader({...window!},token);
   },{retryUnauthorized:false});
   if(revision!==this.auth.revision)return{outcome:{state:'cancelled'},window:null};
   const value=decodeMuscleObservedLoad(raw,owner.id,window);
   const associated=value&&instantKey(value.window.from)===instantKey(window.from)&&instantKey(value.window.until)===instantKey(window.until);
   return{outcome:associated?{state:'confirmed',value}:{state:'unknown'},window};
  }catch(e){
   if(revision!==this.auth.revision)return{outcome:{state:'cancelled'},window:null};
   if(e instanceof ApiFailure&&e.kind==='http')return{outcome:{state:e.status===503||e.status===429?'unavailable':'rejected',status:e.status,code:e.code},window};
   return{outcome:{state:'unknown'},window};
  }finally{if(timer!==undefined)clearTimeout(timer);}
 }
 async read(window:MuscleObservedLoadWindow):Promise<MuscleObservedLoadOutcome>{
  const revision=this.auth.revision;
  if(!validWindow(window))return{state:'rejected',status:422,code:'invalid_muscle_observed_load_query'};
  try{
   const owner=await this.auth.authorized(token=>this.call<{id:number}>('/auth/me',{token}));
   if(revision!==this.auth.revision)return{state:'cancelled'};
   if(!Number.isSafeInteger(owner.id)||owner.id<=0)return{state:'unknown'};
   const raw=await this.auth.authorized(token=>this.reader(window,token));
   if(revision!==this.auth.revision)return{state:'cancelled'};
   const value=decodeMuscleObservedLoad(raw,owner.id,window);return value?{state:'confirmed',value}:{state:'unknown'};
  }catch(e){
   if(revision!==this.auth.revision)return{state:'cancelled'};
   if(e instanceof ApiFailure&&e.kind==='http')return{state:e.status===503||e.status===429?'unavailable':'rejected',status:e.status,code:e.code};
   return{state:'unknown'};
  }
 }
}
