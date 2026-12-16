import React,{act} from 'react';
import {createRoot} from 'test-renderer';
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {Action} from './Action';
test('primary action exposes its verb and busy state; press-in remains independent',async()=>{
 const root=createRoot(),press=jest.fn(),down=jest.fn();
 await act(async()=>root.render(React.createElement(Action,{kind:'primary',label:'Enregistrer la série',onPress:press,onPressIn:down,testID:'save'})));
 const button=root.container.queryAll(n=>n.props.testID==='save')[0];expect(button).toBeDefined();
 expect(button.props.accessibilityRole).toBe('button');await act(async()=>(Action as any).render({kind:'primary',label:'Enregistrer la série',onPress:press,onPressIn:down},null).props.onPressIn(event));expect(down).toHaveBeenCalledTimes(1);expect(press).not.toHaveBeenCalled();
 await act(async()=>button.props.onClick(event));expect(press).toHaveBeenCalledTimes(1);
 await act(async()=>root.render(React.createElement(Action,{kind:'primary',label:'Envoi',busy:true,onPress:press,testID:'save'})));
 expect(root.container.queryAll(n=>n.props.testID==='save')[0].props.accessibilityState).toEqual(expect.objectContaining({disabled:true,busy:true}));await act(async()=>root.unmount());
});
