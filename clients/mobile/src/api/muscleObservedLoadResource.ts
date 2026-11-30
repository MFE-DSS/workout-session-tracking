import type {AuthSession} from '../auth/authSession';
import type {MuscleObservedLoadClient,MuscleObservedLoadPeriod,MuscleObservedLoadPeriodOutcome} from './muscleObservedLoad';
import type {MuscleObservedLoadRead,MuscleObservedLoadWindow} from './muscleObservedLoadDTO';
export type MuscleObservedLoadResourceState={status:'idle'|'pending'|'confirmed'|'unknown'|'unavailable'|'rejected';reading:MuscleObservedLoadRead|null;requested:MuscleObservedLoadWindow|null;previous:boolean;backendScope:string;statusCode?:number;code?:string|null};
const copy=<T>(x:T):T=>JSON.parse(JSON.stringify(x));
export class MuscleObservedLoadResource {
 private value:MuscleObservedLoadResourceState;
 private revision:number;private sequence=0;
 constructor(private readonly auth:AuthSession,private readonly client:Pick<MuscleObservedLoadClient,'read'>&Partial<Pick<MuscleObservedLoadClient,'readPeriod'>>,private readonly backendScope:string){this.revision=auth.revision;this.value=this.empty();}
 private empty():MuscleObservedLoadResourceState{return{status:'idle',reading:null,requested:null,previous:false,backendScope:this.backendScope};}
 invalidate(){this.sequence++;this.value=this.empty();}
 get state(){if(this.revision!==this.auth.revision||!this.auth.signedIn){this.revision=this.auth.revision;this.invalidate();}return copy(this.value);}
 async refreshPeriod(days:MuscleObservedLoadPeriod):Promise<MuscleObservedLoadResourceState>{
  const previous=this.state.reading,revision=this.auth.revision,sequence=++this.sequence;
  this.value={...this.empty(),status:'pending',reading:previous,previous:previous!==null};
  const current=()=>sequence===this.sequence&&revision===this.auth.revision;
  try{
   const packet:MuscleObservedLoadPeriodOutcome=this.client.readPeriod?await this.client.readPeriod(days):{outcome:{state:'unknown'},window:null};
   if(!current())return this.state;
   const result=packet.outcome,requested=packet.window?copy(packet.window):null;
   if(result.state==='confirmed'&&requested)this.value={...this.empty(),status:'confirmed',reading:copy(result.value),requested};
   else if(result.state==='cancelled')this.invalidate();
   else if(result.state==='rejected'&&result.status===401)this.value={...this.empty(),status:'rejected',requested,statusCode:401,code:result.code};
   else this.value={...this.value,status:result.state==='confirmed'?'unknown':result.state,requested,previous:previous!==null,...('status'in result?{statusCode:result.status,code:result.code}:{})};
  }catch{if(current())this.value={...this.value,status:'unknown',previous:previous!==null};}
  return this.state;
 }
 async refresh(window:MuscleObservedLoadWindow):Promise<MuscleObservedLoadResourceState>{
  const previous=this.state.reading,revision=this.auth.revision,sequence=++this.sequence;
  this.value={...this.empty(),status:'pending',reading:previous,previous:previous!==null,requested:copy(window)};
  const current=()=>sequence===this.sequence&&revision===this.auth.revision;
  try{
   const result=await this.client.read(copy(window));if(!current())return this.state;
   if(result.state==='confirmed')this.value={...this.empty(),status:'confirmed',reading:copy(result.value),requested:copy(window)};
   else if(result.state==='cancelled')this.invalidate();
   else if(result.state==='rejected'&&result.status===401)this.value={...this.empty(),status:'rejected',requested:copy(window),statusCode:401,code:result.code};
   else this.value={...this.value,status:result.state,previous:previous!==null,...('status'in result?{statusCode:result.status,code:result.code}:{})};
  }catch{if(current())this.value={...this.value,status:'unknown',previous:previous!==null};}
  return this.state;
 }
}
