import type {AuthSession} from '../auth/authSession';
import {muscleFixture,FIXTURE_WINDOW} from '../../test/muscleObservedLoadFixtures';
declare const require:(path:string)=>any;
const Resource=(()=>{try{return require('./muscleObservedLoadResource').MuscleObservedLoadResource;}catch(e:any){if(e.code!=='MODULE_NOT_FOUND')throw e;return null;}})();
const a=()=>({revision:1,signedIn:true}) as unknown as AuthSession;
test('marks previous with original window/read identity after failed refresh',async()=>{
 expect(Resource).not.toBeNull();if(!Resource)return;let fail=false;const read=muscleFixture();const r=new Resource(a(),{read:async()=>fail?{state:'unknown'}:{state:'confirmed',value:read}},'https://a.invalid');
 await r.refresh(FIXTURE_WINDOW);expect(r.state.previous).toBe(false);fail=true;
 await r.refresh({...FIXTURE_WINDOW,from:'2026-11-02T00:00:00Z'});expect(r.state.status).toBe('unknown');expect(r.state.previous).toBe(true);expect(r.state.reading.window).toEqual(FIXTURE_WINDOW);expect(r.state.reading.read_id).toBe(read.read_id);
});
test('drops late A after account B and purges synchronously before state read',async()=>{
 expect(Resource).not.toBeNull();if(!Resource)return;const auth=a();let resolve:any;const r=new Resource(auth,{read:()=>new Promise(f=>{resolve=f;})},'https://a.invalid');const p=r.refresh(FIXTURE_WINDOW);
 (auth as any).revision++;expect(r.state.reading).toBeNull();resolve({state:'confirmed',value:muscleFixture()});await p;expect(r.state.status).toBe('idle');expect(r.state.reading).toBeNull();
});
test('old window response cannot replace newer request',async()=>{
 expect(Resource).not.toBeNull();if(!Resource)return;const pending:any[]=[];const r=new Resource(a(),{read:()=>new Promise(f=>pending.push(f))},'https://a.invalid');const first=r.refresh(FIXTURE_WINDOW),second=r.refresh({...FIXTURE_WINDOW,from:'2026-11-03T00:00:00Z'});
 pending[1]({state:'unknown'});await second;pending[0]({state:'confirmed',value:muscleFixture()});await first;expect(r.state.reading).toBeNull();expect(r.state.status).toBe('unknown');
});
test('backend instances never share readings; close and401 purge cached result',async()=>{
 expect(Resource).not.toBeNull();if(!Resource)return;let status=200;const auth=a();const client={read:async()=>status===200?{state:'confirmed',value:muscleFixture()}:{state:'rejected',status:401,code:'auth'}};const r=new Resource(auth,client,'https://a.invalid');await r.refresh(FIXTURE_WINDOW);
 expect(new Resource(auth,client,'https://b.invalid').state.reading).toBeNull();status=401;await r.refresh(FIXTURE_WINDOW);expect(r.state.reading).toBeNull();r.invalidate();expect(r.state.status).toBe('idle');
});
