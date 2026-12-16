import React,{act} from 'react';
import {createRoot} from 'test-renderer';
const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';
const read=(root:ReturnType<typeof createRoot>)=>root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {SessionOutline} from './SessionOutline';
test('structure names the current movement and series without a selectable business target',async()=>{const root=createRoot(),back=jest.fn();await act(async()=>root.render(React.createElement(SessionOutline,{title:'Première séance',rows:[{id:'15',label:'Leg extension',secondary:'2 séries prescrites',current:true,series:[{id:'29',label:'Série 1',statusLabel:'Relue'},{id:'30',label:'Série 2',statusLabel:'Non renseignée'}]}],onReturn:back})));expect(read(root)).toContain('Série 1');expect(read(root)).toContain('Non renseignée');expect(read(root)).toContain('En cours');const b=root.container.queryAll(n=>n.props.testID==='experience-outline-return')[0];expect(b).toBeDefined();await act(async()=>b.props.onClick(event));expect(back).toHaveBeenCalledTimes(1);await act(async()=>root.unmount());});
