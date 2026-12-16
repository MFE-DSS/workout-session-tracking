import React,{act} from 'react';
import {createRoot} from 'test-renderer';
const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';
const read=(root:ReturnType<typeof createRoot>)=>root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {ReceiptStatus} from './ReceiptStatus';
test.each([['pending','Sur cet appareil'],['inflight','Réponse à vérifier'],['acked','Reçu par le serveur'],['readback','Enregistrée et relue'],['refused','Refusé'],['resolved','Version serveur retenue'],['removed','Réalisation non confirmée'],['unqualified','Lecture indisponible']])('%s preserves the supplied evidence label without granting an action',async(code,label)=>{const root=createRoot();await act(async()=>root.render(React.createElement(ReceiptStatus,{code,label,detail:'Source reçue'})));expect(read(root)).toContain(label);expect(read(root)).toContain('Source reçue');expect(root.container.queryAll(n=>n.props.accessibilityRole==='button')).toHaveLength(0);await act(async()=>root.unmount());});
