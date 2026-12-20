import React,{act} from 'react';
import {createRoot,type Root} from 'test-renderer';
import * as Pages from './AccountPages';
import type {DeclarationsV3} from '../../api/blueprintV3';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:47,bottom:34,left:0,right:0})}));
let root:Root;
beforeEach(()=>{root=createRoot();});
afterEach(async()=>{await act(async()=>root.unmount());});
const fact=(value:unknown,state='KNOWN')=>({state,value,provenance:{origin:'USER_DECLARED',acquisition:'DECLARATION',source_ref:'source-test',recorded_at:'2026-12-19T10:00:00Z',measured_at:null},conflicts:[]});
const declarations=()=>({owner_id:7,contract_version:'first-session-runtime/3.0.0',source_revision:3,blueprint:{objective:fact('HYPERTROPHY'),population_scope:fact('ADULT_NON_CLINICAL'),sessions_per_week:fact(2),session_budgets_minutes:fact([60,45]),limitations:fact([])}} as unknown as DeclarationsV3);
const viewProps=()=>({declarations:declarations(),loading:false,notice:null,onReload:jest.fn(),onPreferences:jest.fn(),onBack:jest.fn()});
const text=()=>root.container.queryAll((n:any)=>typeof n.props.children==='string'||Array.isArray(n.props.children)).map((n:any)=>Array.isArray(n.props.children)?n.props.children.filter((v:unknown)=>typeof v==='string'||typeof v==='number').join(''):n.props.children).join(' ');
const byId=(id:string)=>root.container.queryAll((n:any)=>n.props.testID===id)[0]?.props;
async function show(p:ReturnType<typeof viewProps>){
 const Component=(Pages as any).TrainingPreparationOverview;
 expect(Component).toBeDefined();
 await act(async()=>root.render(React.createElement(Component,p)));
}
async function press(id:string){expect(byId(id)).toBeDefined();await act(async()=>byId(id).onClick({nativeEvent:{},stopPropagation(){}}));}

test('profile offers one owned preparation entry without invoking it while mounting',async()=>{
 const preparation=jest.fn();
 await act(async()=>root.render(React.createElement(Pages.AccountSettingsScreen,{username:'Compte synthétique',onPassword(){},onSignOut(){},onPreparation:preparation} as any)));
 expect(byId('settings-preparation')).toBeDefined();expect(preparation).not.toHaveBeenCalled();
 await press('settings-preparation');expect(preparation).toHaveBeenCalledTimes(1);
});

test('owned profile shows known facts and versioned sources without creating a preparation permission',async()=>{
 const p=viewProps();await show(p);
 expect(text()).toContain('Hypertrophie');expect(text()).toContain('60');expect(text()).toContain('45');
 expect(text()).toContain('deux séances');expect(text()).toContain('sept contextes');
 expect(byId('preparation-continue')).toBeUndefined();expect(byId('preparation-resume')).toBeUndefined();
 expect(p.onReload).not.toHaveBeenCalled();expect(p.onPreferences).not.toHaveBeenCalled();
 await press('preparation-sources');expect(text()).toContain('source-test');expect(text()).toContain('3');
});

test.each(['UNKNOWN','WITHHELD','CONFLICT'])('profile preserves %s instead of using a laboratory or zero value',async(state)=>{
 const p=viewProps();p.declarations.blueprint.sessions_per_week=fact(0,state);
 await show(p);
 const row=root.container.queryAll((n:any)=>n.props.testID==='preparation-field-sessions_per_week')[0];
 expect(row).toBeDefined();const value=row.queryAll((n:any)=>typeof n.props.children==='string').map((n:any)=>n.props.children).join(' ');
 expect(value).not.toContain('0 séance');expect(value).toContain(state==='UNKNOWN'?'Non déclaré':state==='WITHHELD'?'Non communiqué':'Informations contradictoires');
});

test('unavailable owned read is not an empty profile or an editable invitation',async()=>{
 const p={...viewProps(),declarations:null,notice:'Lecture indisponible.'} as any;await show(p);
 expect(text()).toContain('Lecture indisponible.');expect(byId('preparation-continue')).toBeUndefined();
 await press('preparation-reload');expect(p.onReload).toHaveBeenCalledTimes(1);
});

test('loading cannot repeat the read and only a parent supplied action opens preparation',async()=>{
 const prepare=jest.fn(),p={...viewProps(),onPreparation:prepare};await show(p);
 await press('preparation-continue');expect(prepare).toHaveBeenCalledTimes(1);
 await show({...p,loading:true});expect(byId('preparation-reload').accessibilityState.disabled).toBe(true);
 expect(byId('preparation-continue').accessibilityState.disabled).toBe(true);
});
