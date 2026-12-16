import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import {Dimensions,StyleSheet} from 'react-native';
const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';
const read=(root:ReturnType<typeof createRoot>)=>root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {ValuePair,InputEditingTools} from './ValuePair';
test('empty performed values remain empty; editing keeps exact typed unit and separate fields',async()=>{
 const root=createRoot(),edit=jest.fn(),change=jest.fn();const p={values:{load:'',reps:''},unitLabel:'kg affichés',editable:true,editing:null,errors:{},onEdit:edit,onChange:change,onEndEditing:jest.fn()};
 await act(async()=>root.render(React.createElement(ValuePair,p)));
 const load=root.container.queryAll(n=>n.props.testID==='context-edit-load')[0];expect(load).toBeDefined();await act(async()=>load.props.onClick(event));expect(edit).toHaveBeenCalledWith('load');expect(change).not.toHaveBeenCalled();
 await act(async()=>root.render(React.createElement(ValuePair,{...p,editing:'load',values:{load:'17,5',reps:'9'}})));
 const field=root.container.queryAll(n=>n.props.testID==='context-load')[0];expect(field.props.value).toBe('17,5');expect(field.props.accessibilityLabel).toContain('kg affichés');
 await act(async()=>field.props.onChangeText('18,25'));expect(change).toHaveBeenCalledWith('load','18,25');expect(read(root)).toContain('Répétitions');await act(async()=>root.unmount());
});
test.each(['kg au total','kg par élément','kg affichés'])('noneditable %s values do not expose an edit command',async unitLabel=>{const root=createRoot();await act(async()=>root.render(React.createElement(ValuePair,{values:{load:'0',reps:'9'},unitLabel,editable:false,editing:null,errors:{},onEdit:jest.fn(),onChange:jest.fn(),onEndEditing:jest.fn()})));expect(root.container.queryAll(n=>n.props.testID==='context-edit-load')[0].props.accessibilityState.disabled).toBe(true);expect(read(root)).toContain('0');expect(read(root)).toContain(unitLabel);await act(async()=>root.unmount());});

test('hot font reflow keeps two equally allocated field windows and the exact draft',async()=>{
 const original=Dimensions.get('window'),root=createRoot(),change=jest.fn();
 try{
  await act(async()=>Dimensions.set({window:{...original,fontScale:1}}));
  await act(async()=>root.render(React.createElement(ValuePair,{values:{load:'17,5',reps:'9'},unitLabel:'kg affichés',editable:true,editing:'reps',errors:{},onEdit:jest.fn(),onChange:change,onEndEditing:jest.fn()})));
  const pair=root.container.queryAll(n=>n.props.testID==='context-value-pair')[0];
  const active=root.container.queryAll(n=>n.props.testID==='context-reps')[0];
  await act(async()=>pair.props.onLayout?.({nativeEvent:{layout:{x:0,y:0,width:280,height:140}}}));
  const widths=()=>['load','reps'].map(field=>StyleSheet.flatten(root.container.queryAll(n=>n.props.testID===`context-${field}-window`)[0].props.style).width);
  expect(widths()).toEqual([130,130]);
  await act(async()=>Dimensions.set({window:{...original,fontScale:1.786}}));expect(widths()).toEqual(['100%','100%']);
  expect(root.container.queryAll(n=>n.props.testID==='context-reps')[0]).toBe(active);
  await act(async()=>Dimensions.set({window:{...original,fontScale:1}}));expect(widths()).toEqual([130,130]);
  expect(root.container.queryAll(n=>n.props.testID==='context-reps')[0].props.value).toBe('9');expect(read(root)).toContain('17,5');expect(change).not.toHaveBeenCalled();
 }finally{await act(async()=>root.unmount());await act(async()=>Dimensions.set({window:original}));}
});

test('external keyboard tools expose only end and optional cancel ports',async()=>{
 const root=createRoot(),end=jest.fn(),cancel=jest.fn(),by=(id:string)=>root.container.queryAll(n=>n.props.testID===id)[0];
 await act(async()=>root.render(React.createElement(InputEditingTools,{onEndEditing:end,onCancelEditing:cancel})));
 expect(by('dm-end-editing').props.accessibilityLabel).toBe('Masquer le clavier');await act(async()=>by('dm-end-editing').props.onClick(event));expect(end.mock.calls).toEqual([[]]);expect(cancel).not.toHaveBeenCalled();
 await act(async()=>by('dm-cancel-editing').props.onClick(event));expect(cancel).toHaveBeenCalledTimes(1);expect(cancel).toHaveBeenCalledWith(event);expect(end).toHaveBeenCalledTimes(1);
 await act(async()=>root.render(React.createElement(InputEditingTools,{onEndEditing:end,disabled:true})));expect(by('dm-cancel-editing')).toBeUndefined();expect(by('dm-end-editing').props.accessibilityState.disabled).toBe(true);await act(async()=>root.unmount());
});

test('one direct target contains label, number and the exact load unit without edit instructions',async()=>{
 const root=createRoot(),edit=jest.fn();
 await act(async()=>root.render(React.createElement(ValuePair,{values:{load:'17,5',reps:'9'},unitLabel:'kg affichés',editable:true,editing:null,errors:{},onEdit:edit,onChange:jest.fn(),onEndEditing:jest.fn()})));
 const target=root.container.queryAll(n=>n.props.testID==='context-edit-load')[0];
 expect(text(target.props.children)).toContain('kg affichés');expect(text(target.props.children)).toContain('Charge');expect(text(target.props.children)).toContain('17,5');
 expect(read(root)).not.toContain('Modifier');expect(read(root)).not.toContain('Saisir');
 await act(async()=>target.props.onClick(event));expect(edit.mock.calls).toEqual([['load']]);await act(async()=>root.unmount());
});

test('a recorded window exposes reading rather than a disabled fake edit gesture',async()=>{
 const root=createRoot(),edit=jest.fn();await act(async()=>root.render(React.createElement(ValuePair,{values:{load:'17,5',reps:'9'},unitLabel:'kg affichés',editable:false,editing:null,errors:{},onEdit:edit,onChange:jest.fn(),onEndEditing:jest.fn()})));
 const target=root.container.queryAll(n=>n.props.testID==='context-edit-load')[0];expect(target.props.accessibilityRole).toBe('text');expect(target.props.onPress).toBeUndefined();expect(target.props.accessibilityHint).toBeUndefined();expect(edit).not.toHaveBeenCalled();await act(async()=>root.unmount());
});

test('native editing closure uses the end port without an internal textual finish command',async()=>{
 const root=createRoot(),oldCancel=jest.fn(),end=jest.fn();
 const props:any={values:{load:'17,5',reps:'9'},unitLabel:'kg affichés',editable:true,editing:'reps',errors:{},onEdit:jest.fn(),onChange:jest.fn(),onCancel:oldCancel,onEndEditing:end};
 await act(async()=>root.render(React.createElement(ValuePair,props)));expect(read(root)).not.toContain('Terminer la saisie');
 const input=root.container.queryAll(n=>n.props.testID==='context-reps')[0];await act(async()=>input.props.onSubmitEditing());expect(end).toHaveBeenCalledTimes(1);expect(oldCancel).not.toHaveBeenCalled();await act(async()=>root.unmount());
});

test('the active repetition field names its quantity once while load retains its exact unit',async()=>{
 const root=createRoot(),edit=jest.fn(),change=jest.fn(),end=jest.fn(),p={values:{load:'17,5',reps:'9'},unitLabel:'kg affichés',editable:true,editing:'reps' as const,errors:{},onEdit:edit,onChange:change,onEndEditing:end};
 await act(async()=>root.render(React.createElement(ValuePair,p)));
 const input=root.container.queryAll(n=>n.props.testID==='context-reps')[0];expect(input.props.accessibilityLabel).toBe('Répétitions');expect(input.props.value).toBe('9');expect(read(root)).toContain('Répétitions');
 await act(async()=>root.render(React.createElement(ValuePair,{...p,editing:'load'})));
 expect(root.container.queryAll(n=>n.props.testID==='context-load')[0].props.accessibilityLabel).toBe('Charge, kg affichés');expect(edit).not.toHaveBeenCalled();expect(change).not.toHaveBeenCalled();expect(end).not.toHaveBeenCalled();await act(async()=>root.unmount());
});
