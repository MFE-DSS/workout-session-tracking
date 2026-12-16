import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import fixture from '../fixtures/lab_fixture.json';
import type {SessionPlan} from '../domain/types';
import {initialState,reduce,draftFor} from '../domain/workout';
import {TrainingExecutionScreen} from './TrainingExecutionScreen';
import {Action} from './experience/Action';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:24,bottom:24,left:0,right:0})}));
const ev={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
const plan=fixture.plans['push-a'] as unknown as SessionPlan;
function props(){return {state:reduce(initialState,{type:'START',plan,nowMs:1800000000000}),nowMs:1800000000000,reducedMotion:true,onAdjust:jest.fn(),onSetValue:jest.fn(),onValidatePressIn:jest.fn(),onValidate:jest.fn(),onShift:jest.fn(),onSkip:jest.fn(),onRequestSubstitute:jest.fn(),onOpenLab:jest.fn(),onRestPainted:jest.fn(),onSecondaryOpened:jest.fn()};}
test('Legacy Carnet keeps canonical draft, set identity and one validation callback',async()=>{
 const p=props(),root=createRoot(),id=p.state.cursorSetId!;
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));
 const b=root.container.queryAll(n=>n.props.testID==='validate')[0];expect(b).toBeDefined();await act(async()=>b.props.onClick(ev));expect(p.onValidate).toHaveBeenCalledTimes(1);expect(p.onValidate).toHaveBeenCalledWith(id);expect(p.onSetValue).not.toHaveBeenCalled();expect(draftFor(p.state,id).weight).not.toBeNull();await act(async()=>root.unmount());
});
test('Legacy rest keeps local durability separate from a server receipt and preserves skip port',async()=>{
 const p=props(),id=p.state.cursorSetId!;p.state=reduce(p.state,{type:'VALIDATED',setId:id,performedAt:{epochMs:p.nowMs,estimated:false},nowMs:p.nowMs});const root=createRoot();
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));
 expect(root.container.queryAll(n=>n.props.testID==='experience-receipt-pending_local')).toHaveLength(1);const next=root.container.queryAll(n=>n.props.testID==='legacy-skip-rest')[0];expect(next).toBeDefined();await act(async()=>next.props.onClick(ev));expect(p.onSkip).toHaveBeenCalledTimes(1);expect(p.onValidate).not.toHaveBeenCalled();await act(async()=>root.unmount());
});

test.each([['load','reps'],['reps','load']] as const)('edit transaction preserves %s when switching to %s and explicit cancel writes no draft',async(first,second)=>{
 const p=props(),root=createRoot(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0];
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));
 await act(async()=>by('context-edit-'+first).props.onClick(ev));await act(async()=>by('context-'+first).props.onChangeText(first==='load'?'23,5':'13'));
 await act(async()=>by('context-edit-'+second).props.onClick(ev));await act(async()=>by('context-'+second).props.onChangeText(second==='load'?'23,5':'13'));
 await act(async()=>by('context-edit-'+first).props.onClick(ev));expect(by('context-'+first).props.value).toBe(first==='load'?'23,5':'13');expect(p.onSetValue).not.toHaveBeenCalled();
 await act(async()=>by('dm-cancel-editing').props.onClick(ev));expect(p.onSetValue).not.toHaveBeenCalled();expect(p.onValidate).not.toHaveBeenCalled();await act(async()=>root.unmount());
});
test('keeping a coupled edit forwards both changed values for the same set, without validation',async()=>{
 const p=props(),root=createRoot(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0],id=p.state.cursorSetId!;
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));await act(async()=>by('context-edit-load').props.onClick(ev));await act(async()=>by('context-load').props.onChangeText('23,5'));await act(async()=>by('context-edit-reps').props.onClick(ev));await act(async()=>by('context-reps').props.onChangeText('13'));await act(async()=>by('dm-end-editing').props.onClick(ev));
 expect(p.onSetValue.mock.calls).toEqual([[id,'weight',23.5],[id,'reps',13]]);expect(p.onValidate).not.toHaveBeenCalled();await act(async()=>root.unmount());
});
test('rest before another exercise retains replacement of the next exercise identity',async()=>{
 const p=props();const first=p.state.plan!.exercises[0],firstSets=p.state.plan!.sets.filter(s=>s.se_id===first.se_id);
 for(let i=0;i<firstSets.length;i++){if(i)p.state=reduce(p.state,{type:'REST_END',nowMs:p.nowMs+1000000*i});p.state=reduce(p.state,{type:'VALIDATED',setId:firstSets[i].set_id,performedAt:{epochMs:p.nowMs,estimated:false},nowMs:p.nowMs});}
 expect(p.state.rest?.after.kind).toBe('REST_THEN_EXERCISE');const target=p.state.rest!.after;if(target.kind!=='REST_THEN_EXERCISE')throw Error('wrong fixture');
 const next=plan.exercises.find(e=>e.se_id===target.se_id)!;expect(next.substitutes.length).toBeGreaterThan(0);const root=createRoot(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0];
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));await act(async()=>by('legacy-options').props.onClick(ev));await act(async()=>by('legacy-substitution').props.onClick(ev));
 const name=next.substitute_options?.[0].name??next.substitutes[0];const choice=root.container.queryAll(n=>n.props.accessibilityRole==='button'&&n.props.accessibilityLabel.startsWith(name))[0];expect(choice).toBeDefined();await act(async()=>choice.props.onClick(ev));expect(p.onRequestSubstitute).toHaveBeenCalledWith(target.se_id,name);expect(p.onSkip).not.toHaveBeenCalled();await act(async()=>root.unmount());
});
test('a refused Legacy receipt never announces pending delivery',async()=>{
 const p=props(),id=p.state.cursorSetId!;p.state=reduce(p.state,{type:'VALIDATED',setId:id,performedAt:{epochMs:p.nowMs,estimated:false},nowMs:p.nowMs});const root=createRoot();await act(async()=>root.render(React.createElement(TrainingExecutionScreen,{...p,serverStateOf:()=> 'refused' as const})));
 const status=root.container.queryAll(n=>n.props.testID==='experience-receipt-refused')[0];expect(status.props.accessibilityLabel).toContain('Refusé');expect(status.props.accessibilityLabel).not.toContain('envoi à vérifier');await act(async()=>root.unmount());
});

test('Android back cancels the Legacy editing transaction before leaving the series',async()=>{
 const {BackHandler}=require('react-native');let back:()=>boolean=()=>false;const spy=jest.spyOn(BackHandler,'addEventListener').mockImplementation((_event:unknown,fn:any)=>{back=fn;return{remove(){}};});
 const p=props(),root=createRoot(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0];await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));await act(async()=>by('context-edit-load').props.onClick(ev));await act(async()=>by('context-load').props.onChangeText('23,5'));await act(async()=>expect(back()).toBe(true));expect(by('context-load')).toBeUndefined();expect(p.onSetValue).not.toHaveBeenCalled();expect(p.onValidate).not.toHaveBeenCalled();await act(async()=>root.unmount());spy.mockRestore();
});

test('closing Legacy editing waits for canonical draft echo and a fresh explicit recording gesture',async()=>{
 const actionRender=jest.spyOn(Action as any,'render');
 const p=props(),root=createRoot(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0],id=p.state.cursorSetId!;
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));
 await act(async()=>by('context-edit-load').props.onClick(ev));await act(async()=>by('context-load').props.onChangeText('23,5'));
 await act(async()=>by('context-edit-reps').props.onClick(ev));await act(async()=>by('context-reps').props.onChangeText('13'));
 expect(p.onValidate).not.toHaveBeenCalled();
 const close=by('dm-end-editing');await act(async()=>close.props.onClick(ev));
 expect(p.onSetValue.mock.calls).toEqual([[id,'weight',23.5],[id,'reps',13]]);expect(p.onValidate).not.toHaveBeenCalled();
 expect(by('validate').props.accessibilityState.disabled).toBe(true);await act(async()=>by('validate').props.onClick(ev));expect(p.onValidate).not.toHaveBeenCalled();
 p.state=reduce(p.state,{type:'SET_VALUE',setId:id,field:'weight',value:23.5});
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));expect(by('validate').props.accessibilityState.disabled).toBe(true);expect(p.onValidate).not.toHaveBeenCalled();
 p.state=reduce(p.state,{type:'SET_VALUE',setId:id,field:'reps',value:13});
 await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));expect(by('validate').props.accessibilityState.disabled).toBe(false);expect(p.onValidate).not.toHaveBeenCalled();
 const actionProps=()=>actionRender.mock.calls.map(call=>call[0] as any).filter(p=>p.testID==='validate').at(-1);
 expect(actionProps().onPressIn).toBe(p.onValidatePressIn);await act(async()=>{actionProps().onPressIn();by('validate').props.onClick(ev);});expect(p.onValidatePressIn).toHaveBeenCalledTimes(1);expect(p.onValidate.mock.calls).toEqual([[id]]);
 p.state=reduce(p.state,{type:'SET_VALUE',setId:id,field:'weight',value:24});await act(async()=>root.render(React.createElement(TrainingExecutionScreen,p)));expect(by('validate').props.accessibilityState.disabled).toBe(false);
 await act(async()=>root.unmount());actionRender.mockRestore();
});
