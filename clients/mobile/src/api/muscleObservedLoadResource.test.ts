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

test('period stores only the effective server window and never calls the explicit-window port',async()=>{
 const window={from:'2026-11-11T00:00:00Z',until:'2026-11-25T00:00:00Z',time_zone:'UTC'},value={...muscleFixture('empty'),window},read=jest.fn(),readPeriod=jest.fn(async()=>({outcome:{state:'confirmed',value},window}));const r=new Resource(a(),{read,readPeriod},'https://a.invalid');
 expect(typeof r.refreshPeriod).toBe('function');if(!r.refreshPeriod)return;
 await r.refreshPeriod(14);expect(readPeriod).toHaveBeenCalledWith(14);expect(read).not.toHaveBeenCalled();expect(r.state.requested).toEqual(window);expect(r.state.reading.window).toEqual(window);expect(r.state.previous).toBe(false);
});
test('unestablished clock keeps previous reading and its window;401 still purges',async()=>{
 let denied=false;const read=muscleFixture();const r=new Resource(a(),{read:async()=>({state:'confirmed',value:read}),readPeriod:async()=>({outcome:denied?{state:'rejected',status:401,code:'auth'}:{state:'unknown'},window:null})},'https://a.invalid');await r.refresh(FIXTURE_WINDOW);
 expect(typeof r.refreshPeriod).toBe('function');if(!r.refreshPeriod)return;
 await r.refreshPeriod(7);expect(r.state.status).toBe('unknown');expect(r.state.previous).toBe(true);expect(r.state.requested).toBeNull();expect(r.state.reading.window).toEqual(FIXTURE_WINDOW);denied=true;await r.refreshPeriod(14);expect(r.state.reading).toBeNull();expect(r.state.previous).toBe(false);
});
test('late old period cannot replace a newer period or another owner',async()=>{
 const auth=a(),pending:any[]=[];const r=new Resource(auth,{read:jest.fn(),readPeriod:()=>new Promise(f=>pending.push(f))},'https://a.invalid');expect(typeof r.refreshPeriod).toBe('function');if(!r.refreshPeriod)return;
 const first=r.refreshPeriod(14),second=r.refreshPeriod(7);pending[1]({outcome:{state:'unknown'},window:null});await second;pending[0]({outcome:{state:'confirmed',value:muscleFixture()},window:FIXTURE_WINDOW});await first;expect(r.state.status).toBe('unknown');expect(r.state.reading).toBeNull();
 const third=r.refreshPeriod(28);(auth as any).revision++;pending[2]({outcome:{state:'confirmed',value:muscleFixture()},window:FIXTURE_WINDOW});await third;expect(r.state.status).toBe('idle');expect(r.state.reading).toBeNull();
});
test('legacy explicit-only port cannot fall back to a fabricated period window',async()=>{
 const read=jest.fn(async()=>({state:'confirmed',value:muscleFixture()})),r=new Resource(a(),{read},'https://a.invalid');expect(typeof r.refreshPeriod).toBe('function');if(!r.refreshPeriod)return;
 await r.refreshPeriod(14);expect(r.state.status).toBe('unknown');expect(r.state.requested).toBeNull();expect(read).not.toHaveBeenCalled();
});
