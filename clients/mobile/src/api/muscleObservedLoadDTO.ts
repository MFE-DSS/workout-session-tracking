/** Wire types derived from canonical _SCHEMA at4abe0c1c; no scientific calculation. */
import schema from "./muscleObservedLoad.contract.json";
export type Reasons=("SCAN_TRUNCATED"|"GRAPH_TRUNCATED"|"RECEIPT_CHAIN_TRUNCATED"|"NULL_EVENT_TIME"|"INVALID_EVENT_TIME"|"FUTURE_EVENT_TIME"|"CONTRADICTORY_EPISODE"|"ESTIMATED_ORIGIN"|"ADJUSTED_ORIGIN"|"UNKNOWN_ACQUISITION_SOURCE"|"UNKNOWN_IDENTITY"|"UNKNOWN_ROLE"|"EFFECTIVE_CATALOGUE_UNAVAILABLE"|"SOURCE_DIGEST_MISMATCH"|"PROFILE_MISMATCH"|"CONTENT_EXECUTION_MISMATCH"|"TEXT_LIMIT"|"JSON_LIMIT"|"SQL_LIMIT"|"TIME_LIMIT"|"MEMORY_LIMIT"|"OUTPUT_LIMIT"|"COMPOSITE_NO_CREDIT_AGGREGATION"|"NOT_REPRESENTED"|"OUTSIDE_WINDOW"|"SESSION_NOT_ELIGIBLE"|"LEGACY_PROVENANCE_NOT_PERSISTED"|"NO_DOCUMENTED_FACTS")[];
export type Key={"session_id":number;"session_exercise_id":number;"set_log_id":number};
export type Window={"from":string;"until":string;"time_zone":"UTC"};
export type Evidence={"primary_sets":number;"secondary_sets":number;"minor_sets":number;"unknown_sets":number;"unknown_identity_sets":number;"execution_uncertain_sets":number;"resolved_credit":number;"bound":"EXACT"|"MINIMUM";"policy_id":"sci-exposure-credit-v1";"exact_evidence":boolean;"scope":"INSPECTED_ROLE_VECTOR"};
export type Quantity={"state":"OBSERVED"|"PARTIAL"|"UNKNOWN"|"EMPTY";"documented_sets":(number|null);"resolved_credit":(number|null);"bound":("EXACT"|"MINIMUM"|null);"reasons":Reasons};
export type Last={"key":Key;"completed_at":string;"source_zone":"pecs"|"lats"|"upper_back"|"anterior_delts"|"lateral_delts"|"rear_delts"|"biceps"|"triceps"|"quads"|"hamstrings"|"glutes"|"adductors"|"calves"|"abs"|"hip_flexors";"qualification":"DOCUMENTARY_PROVENANCE_QUALIFIED"};
export type Zone={"zone":"pecs"|"lats"|"upper_back"|"anterior_delts"|"lateral_delts"|"rear_delts"|"biceps"|"triceps"|"quads"|"hamstrings"|"glutes"|"adductors"|"calves"|"abs"|"hip_flexors";"evidence":(Evidence|null);"window_result":Quantity;"last_qualified_observation":(Last|null)};
export type BodymapTarget={"bodymap_zone":"pecs"|"lats"|"upper_back"|"delt_lat"|"delt_post"|"biceps"|"triceps"|"quads"|"posterior"|"calves"|"core";"components":("pecs"|"lats"|"upper_back"|"anterior_delts"|"lateral_delts"|"rear_delts"|"biceps"|"triceps"|"quads"|"hamstrings"|"glutes"|"adductors"|"calves"|"abs"|"hip_flexors")[];"window_result":Quantity;"last_qualified_observation":(Last|null)};
export type Bodymap={"mapping_version":"sci-p07-bodymap-projection/0.1.0";"targets":(BodymapTarget)[];"not_represented":("anterior_delts"|"adductors"|"hip_flexors")[]};
export type Coverage={"scan":"COMPLETE"|"TRUNCATED";"temporal":"COMPLETE"|"PARTIAL";"mapping":"COMPLETE"|"PARTIAL";"scope":"CURRENT_DOCUMENTED_ELIGIBLE_SUBSET_NOT_REAL_TRAINING_COMPLETENESS";"reasons":Reasons};
export type Budgets={"sessions":200;"exercises":200;"work_sets":500;"operations":1000;"graph_rows":500;"statements":4096};
export type Usage={"sessions":number;"exercises":number;"work_sets":number;"operations":number;"graph_rows":number;"statements":number;"sentinels":number;"db_input_bytes":number;"unvisited_frontiers":number};
export type Scan={"strategy":"OWNER_ID_ASC_NESTED";"limits":Budgets;"usage":Usage;"truncated":boolean;"reasons":Reasons};
export type Pin={"source_ref":string;"sha256":string};
export type Catalogue={"catalogue_version":string;"source_kind":"LEGACY_PINNED_READ_CLASSIFICATION"|"V3_CAPTURED_EFFECTIVE_BUNDLE";"digest":string};
export type Consistency={"kind":"READ_TRANSACTION";"runtime_profile_digest":string;"result_digest":string;"source_digests":(Pin)[]};
export type Resolution={"status":"RESOLVED"|"UNKNOWN_IDENTITY";"query":(string|null);"step":(number|null);"variant_key":(string|null);"scientific_identity_id":(string|null);"canonical_exercise_id":(string|null);"catalogue_version":(string|null);"reason":("SCAN_TRUNCATED"|"GRAPH_TRUNCATED"|"RECEIPT_CHAIN_TRUNCATED"|"NULL_EVENT_TIME"|"INVALID_EVENT_TIME"|"FUTURE_EVENT_TIME"|"CONTRADICTORY_EPISODE"|"ESTIMATED_ORIGIN"|"ADJUSTED_ORIGIN"|"UNKNOWN_ACQUISITION_SOURCE"|"UNKNOWN_IDENTITY"|"UNKNOWN_ROLE"|"EFFECTIVE_CATALOGUE_UNAVAILABLE"|"SOURCE_DIGEST_MISMATCH"|"PROFILE_MISMATCH"|"CONTENT_EXECUTION_MISMATCH"|"TEXT_LIMIT"|"JSON_LIMIT"|"SQL_LIMIT"|"TIME_LIMIT"|"MEMORY_LIMIT"|"OUTPUT_LIMIT"|"COMPOSITE_NO_CREDIT_AGGREGATION"|"NOT_REPRESENTED"|"OUTSIDE_WINDOW"|"SESSION_NOT_ELIGIBLE"|"LEGACY_PROVENANCE_NOT_PERSISTED"|"NO_DOCUMENTED_FACTS"|null)};
export type Contribution={"zone":"pecs"|"lats"|"upper_back"|"anterior_delts"|"lateral_delts"|"rear_delts"|"biceps"|"triceps"|"quads"|"hamstrings"|"glutes"|"adductors"|"calves"|"abs"|"hip_flexors";"raw_role":"PRIMARY"|"SECONDARY"|"MINOR"|"UNKNOWN";"role_basis":(string|null);"evidence_refs":(string)[];"execution_uncertain":boolean};
export type Setting={"kind":string;"value":number;"unit":string};
export type Context={"context_ref":(string|null);"equipment_ref":(string|null);"realization_ref":(string|null);"side":(string|null);"load_semantics":(string|null)};
export type Operation={"op_id":(string|null);"expected_revision":(number|null);"applied_revision":(number|null);"body_digest":(string|null);"recorded_at":(string|null)};
export type Temporal={"membership":"IN_WINDOW"|"UNKNOWN";"status":"DOCUMENTARY_PROVENANCE_QUALIFIED"|"CANONICAL_DATE_PARTIAL_ORIGIN"|"UNKNOWN_MEMBERSHIP"|"FUTURE"|"CONTRADICTORY_EPISODE";"performed_at":(string|null);"performed_at_estimated":(boolean|null);"performed_at_adjusted":(boolean|null);"reasons":Reasons};
export type Provenance={"profile":"LEGACY"|"V3"|"UNKNOWN";"execution_profile_version":(string|null);"evaluation_id":(string|null);"binding_digest":(string|null);"effective_science_digest":(string|null);"origin_operation":(Operation|null);"effective_operation":(Operation|null);"source_status":"QUALIFIED"|"UNKNOWN";"reasons":Reasons};
export type Fact={"key":Key;"kind":"work";"completed":true;"completed_at":(string|null);"reps":(number|null);"weight_kg":(number|null);"prescribed_name":(string|null);"executed_name":(string|null);"resolution":Resolution;"contributions":(Contribution)[];"context":(Context|null);"setting":(Setting|null);"temporal":Temporal;"provenance":Provenance;"set_index":number};
export type Exclusion={"reason":"SCAN_TRUNCATED"|"GRAPH_TRUNCATED"|"RECEIPT_CHAIN_TRUNCATED"|"NULL_EVENT_TIME"|"INVALID_EVENT_TIME"|"FUTURE_EVENT_TIME"|"CONTRADICTORY_EPISODE"|"ESTIMATED_ORIGIN"|"ADJUSTED_ORIGIN"|"UNKNOWN_ACQUISITION_SOURCE"|"UNKNOWN_IDENTITY"|"UNKNOWN_ROLE"|"EFFECTIVE_CATALOGUE_UNAVAILABLE"|"SOURCE_DIGEST_MISMATCH"|"PROFILE_MISMATCH"|"CONTENT_EXECUTION_MISMATCH"|"TEXT_LIMIT"|"JSON_LIMIT"|"SQL_LIMIT"|"TIME_LIMIT"|"MEMORY_LIMIT"|"OUTPUT_LIMIT"|"COMPOSITE_NO_CREDIT_AGGREGATION"|"NOT_REPRESENTED"|"OUTSIDE_WINDOW"|"SESSION_NOT_ELIGIBLE"|"LEGACY_PROVENANCE_NOT_PERSISTED"|"NO_DOCUMENTED_FACTS";"inspected_count":(number|null)};
export type ReadResponse={"contract_version":"muscle-observed-load/1.0.0";"availability":"AVAILABLE";"state":"OBSERVED"|"PARTIAL"|"UNKNOWN"|"EMPTY";"owner_id":number;"read_id":string;"as_of":string;"window":Window;"membership":"LIVE_BOUNDED_MEMBERSHIP";"policy_id":"sci-exposure-credit-v1";"catalogue_versions":(Catalogue)[];"mapping_version":"sci-p07-bodymap-projection/0.1.0";"coverage":Coverage;"scan":Scan;"consistency":Consistency;"zones":(Zone)[];"bodymap_projection":Bodymap;"facts":(Fact)[];"exclusions":(Exclusion)[]};
export type ErrorResponse={"contract_version":"muscle-observed-load/1.0.0";"availability":"UNAVAILABLE";"state":"UNAVAILABLE";"detail":{"error":"unauthorized"|"muscle_observed_load_contract_required"|"muscle_observed_load_contract_unsupported"|"invalid_muscle_observed_load_query"|"muscle_observed_load_unavailable"}};
export const BODYMAP_COMPONENTS={"pecs":["pecs"],"lats":["lats"],"upper_back":["upper_back"],"delt_lat":["lateral_delts"],"delt_post":["rear_delts"],"biceps":["biceps"],"triceps":["triceps"],"quads":["quads"],"posterior":["hamstrings","glutes"],"calves":["calves"],"core":["abs"]} as const;
export type MuscleObservedLoadRead=ReadResponse;
export type MuscleObservedLoadFact=Fact;
export type MuscleObservedLoadWindow=Window;

type Shape={ [key:string]:any };
const object=(v:unknown):v is Shape=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype;
const annotations=new Set(['$schema','$id','$defs','$comment','title','description']);
const allowed=new Set(['$ref','type','oneOf','anyOf','const','enum','properties','required','additionalProperties','items','minItems','maxItems','minLength','maxLength','minimum','maximum','pattern','format','uniqueItems']);
export function validMuscleInstant(v:unknown):v is string {
 if(typeof v!=='string')return false;
 const m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?Z$/.exec(v);
 if(!m||!Number.isFinite(Date.parse(v)))return false;
 const [y,mo,d,h,mi,s]=m.slice(1).map(Number);
 return y>=1&&mo>=1&&mo<=12&&d>=1&&d<=new Date(Date.UTC(y,mo,0)).getUTCDate()&&h<24&&mi<60&&s<60;
}
function shape(v:unknown,n:Shape,depth=0):boolean {
 if(depth>80||!object(n)||Object.keys(n).some(k=>!annotations.has(k)&&!allowed.has(k)))return false;
 if(n.$ref){const key=String(n.$ref);return key.startsWith('#/$defs/')&&shape(v,(schema.$defs as Shape)[key.slice(8)],depth+1);}
 if(n.oneOf&&n.oneOf.filter((s:Shape)=>shape(v,s,depth+1)).length!==1)return false;
 if(n.anyOf&&!n.anyOf.some((s:Shape)=>shape(v,s,depth+1)))return false;
 if('const'in n&&v!==n.const||n.enum&&!n.enum.includes(v))return false;
 if(n.type==='null')return v===null;
 if(n.type==='boolean')return typeof v==='boolean';
 if(n.type==='number'||n.type==='integer')return typeof v==='number'&&Number.isFinite(v)&&(n.type!=='integer'||Number.isSafeInteger(v))&&(n.minimum===undefined||v>=n.minimum)&&(n.maximum===undefined||v<=n.maximum);
 if(n.type==='string')return typeof v==='string'&&(n.minLength===undefined||[...v].length>=n.minLength)&&(n.maxLength===undefined||[...v].length<=n.maxLength)&&(!n.pattern||new RegExp(n.pattern).test(v))&&(!n.format||(n.format==='date-time'?validMuscleInstant(v):n.format==='uuid'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(v)));
 if(n.type==='array')return Array.isArray(v)&&(n.minItems===undefined||v.length>=n.minItems)&&(n.maxItems===undefined||v.length<=n.maxItems)&&(!n.uniqueItems||new Set(v.map(x=>JSON.stringify(x))).size===v.length)&&v.every(x=>shape(x,n.items,depth+1));
 if(n.type==='object')return object(v)&&(n.required??[]).every((k:string)=>Object.prototype.hasOwnProperty.call(v,k))&&Object.keys(v).every(k=>n.properties[k]?shape(v[k],n.properties[k],depth+1):n.additionalProperties!==false);
 return 'const'in n||Boolean(n.enum||n.oneOf||n.anyOf);
}
export const muscleFactKey=(key:Key)=>`${key.session_id}:${key.session_exercise_id}:${key.set_log_id}`;
export function decodeMuscleObservedLoad(raw:unknown,ownerId:number,window:MuscleObservedLoadWindow):MuscleObservedLoadRead|null {
 try {
  if(!shape(raw,schema))return null;
  const r=raw as MuscleObservedLoadRead;
  if(r.availability!=='AVAILABLE'||r.owner_id!==ownerId||!Number.isSafeInteger(ownerId)||ownerId<=0)return null;
  if(Date.parse(r.window.from)!==Date.parse(window.from)||Date.parse(r.window.until)!==Date.parse(window.until)||r.window.time_zone!==window.time_zone||!(Date.parse(r.window.from)<Date.parse(r.window.until)&&Date.parse(r.window.until)<=Date.parse(r.as_of)))return null;
  const zones=(schema.$defs.zone.properties.zone.enum as readonly string[]);
  if(new Set(r.zones.map(z=>z.zone)).size!==15||!zones.every(z=>r.zones.some(row=>row.zone===z)))return null;
  const targets=r.bodymap_projection.targets;
  if(new Set(targets.map(t=>t.bodymap_zone)).size!==11||targets.some(t=>JSON.stringify(t.components)!==JSON.stringify(BODYMAP_COMPONENTS[t.bodymap_zone])||(t.bodymap_zone==='posterior'&&t.window_result.resolved_credit!==null)))return null;
  if(JSON.stringify([...r.bodymap_projection.not_represented].sort())!==JSON.stringify(['adductors','anterior_delts','hip_flexors']))return null;
  if(r.scan.truncated!==(r.coverage.scan==='TRUNCATED'))return null;
  const complete=['scan','mapping','temporal'].every(k=>(r.coverage as Shape)[k]==='COMPLETE');
  if(r.state==='EMPTY'&&(!complete||r.facts.length!==0))return null;
  const facts=new Map<string,Fact>();
  for(const f of r.facts){
   const key=muscleFactKey(f.key);if(facts.has(key)||new Set(f.contributions.map(c=>c.zone)).size!==f.contributions.length)return null;facts.set(key,f);
   if(f.temporal.membership==='IN_WINDOW'&&(f.completed_at===null||Date.parse(f.completed_at)<Date.parse(r.window.from)||Date.parse(f.completed_at)>=Date.parse(r.window.until)))return null;
   for(const op of [f.provenance.origin_operation,f.provenance.effective_operation])if(op?.applied_revision!==null&&op?.applied_revision!==undefined&&(op.expected_revision===null||op.applied_revision!==op.expected_revision+1))return null;
  }
  for(const row of [...r.zones,...targets]){
   const q=row.window_result;
   if(['UNKNOWN','EMPTY'].includes(q.state)?[q.documented_sets,q.resolved_credit,q.bound].some(v=>v!==null):q.documented_sets===null||q.documented_sets<1||q.bound===null)return null;
   if(q.bound==='EXACT'&&(r.coverage.scan!=='COMPLETE'||r.coverage.mapping!=='COMPLETE'))return null;
   if('evidence'in row&&row.evidence&&row.evidence.exact_evidence!==(row.evidence.bound==='EXACT'&&row.evidence.execution_uncertain_sets===0))return null;
   if(row.last_qualified_observation){const last=row.last_qualified_observation,f=facts.get(muscleFactKey(last.key));if(!complete||!f||f.completed_at!==last.completed_at||f.temporal.status!=='DOCUMENTARY_PROVENANCE_QUALIFIED')return null;}
  }
  return JSON.parse(JSON.stringify(r));
 }catch{return null;}
}
