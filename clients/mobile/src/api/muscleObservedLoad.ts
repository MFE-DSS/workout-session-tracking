import {AuthSession} from '../auth/authSession';
import {ApiFailure,type Transport} from './http';
import {decodeMuscleObservedLoad,validMuscleInstant,type MuscleObservedLoadRead,type MuscleObservedLoadWindow} from './muscleObservedLoadDTO';
export const MUSCLE_OBSERVED_LOAD_VERSION='muscle-observed-load/1.0.0';
export type MuscleObservedLoadReader=(window:MuscleObservedLoadWindow,token:string)=>Promise<unknown>;
export type MuscleObservedLoadOutcome={state:'confirmed';value:MuscleObservedLoadRead}|{state:'cancelled'|'unknown'}|{state:'unavailable'|'rejected';status:number;code:string|null};
const validWindow=(w:MuscleObservedLoadWindow)=>w.time_zone==='UTC'&&validMuscleInstant(w.from)&&validMuscleInstant(w.until)&&Date.parse(w.from)<Date.parse(w.until);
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
 constructor(private readonly auth:AuthSession,private readonly call:Transport,private readonly reader:MuscleObservedLoadReader){}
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
