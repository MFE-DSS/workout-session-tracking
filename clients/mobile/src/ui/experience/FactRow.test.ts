import React,{act} from 'react';
import {createRoot} from 'test-renderer';
const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';
const read=(root:ReturnType<typeof createRoot>)=>root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {FactRow} from './FactRow';
test('unknown value and unit are not promoted to zero; source disclosure is explicit',async()=>{const root=createRoot(),open=jest.fn();await act(async()=>root.render(React.createElement(FactRow,{seriesLabel:'Série 2',valueLabel:null,unitLabel:null,statusLabel:'Non confirmée',whenLabel:'Date inconnue',onOpenSources:open})));expect(read(root)).toContain('Non renseigné');expect(read(root)).not.toContain('0 kg');expect(root.container.queryAll(n=>n.props.testID==='experience-fact-correct')).toHaveLength(0);await act(async()=>root.container.queryAll(n=>n.props.testID==='experience-fact-sources')[0].props.onClick(event));expect(open).toHaveBeenCalledTimes(1);await act(async()=>root.unmount());});
