import {muscleFixture,FIXTURE_WINDOW} from '../../test/muscleObservedLoadFixtures';
declare const require:(path:string)=>any;
const decoder=(()=>{try{return require('./muscleObservedLoadDTO').decodeMuscleObservedLoad;}catch(e:any){if(e.code!=='MODULE_NOT_FOUND')throw e;return()=>null;}})();
test('decodes canonical producer fixture without promoting its temporal uncertainty',()=>{
 const x=decoder(muscleFixture(),1,FIXTURE_WINDOW);expect(x).not.toBeNull();expect(x?.state).toBe('PARTIAL');
 expect(x?.bodymap_projection.targets[0].window_result.bound).toBe('EXACT');expect(x?.facts[0].weight_kg).toBeNull();
});
test.each(['owner','window','extra','unsafe','duplicate','mapping','zero','date','revision','latest','composite'])('rejects contradiction %s',kind=>{
 const x=muscleFixture();
 if(kind==='owner')x.owner_id=2;
 if(kind==='window')x.window.until='2026-11-24T00:00:00Z';
 if(kind==='extra')x.recovery=100;
 if(kind==='unsafe')x.facts[0].key.set_log_id=Number.MAX_SAFE_INTEGER+1;
 if(kind==='duplicate')x.facts.push(x.facts[0]);
 if(kind==='mapping')x.bodymap_projection.not_represented=['pecs','adductors','hip_flexors'];
 if(kind==='zero')x.bodymap_projection.targets[0].window_result={state:'UNKNOWN',documented_sets:0,resolved_credit:0,bound:'EXACT',reasons:[]};
 if(kind==='date')x.as_of='2026-02-30T00:00:00Z';
 if(kind==='revision')x.facts[0].provenance.effective_operation={op_id:'x',expected_revision:2,applied_revision:5,body_digest:'a'.repeat(64),recorded_at:null};
 if(kind==='latest')x.bodymap_projection.targets[0].last_qualified_observation={key:x.facts[0].key,completed_at:x.facts[0].completed_at,source_zone:'pecs',qualification:'DOCUMENTARY_PROVENANCE_QUALIFIED'};
 if(kind==='composite')x.bodymap_projection.targets.find((t:any)=>t.bodymap_zone==='posterior').window_result.resolved_credit=2;
 expect(decoder(x,1,FIXTURE_WINDOW)).toBeNull();
});
test.each(['exact','minimum','empty','unknown'] as const)('preserves producer state %s',name=>{
 const x=muscleFixture(name);expect(decoder(x,1,FIXTURE_WINDOW)).toEqual(x);
});
