import React,{act} from 'react';
import {createRoot} from 'test-renderer';
import {StyleSheet} from 'react-native';
const text=(x:any):string=>Array.isArray(x)?x.map(text).join(''):typeof x==='string'||typeof x==='number'?String(x):x?.props?text(x.props.children):'';
const read=(root:ReturnType<typeof createRoot>)=>root.container.queryAll(()=>true).map(n=>text(n.props.children)).join(' ');
const event={nativeEvent:{},stopPropagation(){},currentTarget:1,target:1};
import {ExperienceScreen} from './ExperienceScreen';
jest.mock('react-native-safe-area-context',()=>({useSafeAreaInsets:()=>({top:24,bottom:24,left:0,right:0})}));
test('screen retains title, scrollable content and footer together',async()=>{
 const root=createRoot(); await act(async()=>root.render(React.createElement(ExperienceScreen,{children:null,title:'Première séance',subtitle:'Série 1 sur 2',footer:React.createElement('span',{'data-test':'footer'},'Enregistrer')},React.createElement('span',{'data-test':'body'},'17,5 × 9'))));
 expect(read(root)).toContain('Première séance');expect(read(root)).toContain('Série 1 sur 2');expect(read(root)).toContain('17,5 × 9');expect(read(root)).toContain('Enregistrer'); await act(async()=>root.unmount());
});

test('main action remains outside the secondary scrolling body',async()=>{
 const root=createRoot();await act(async()=>root.render(React.createElement(ExperienceScreen,{title:'Série 1',children:React.createElement('span',null,'Sources et options'),footer:React.createElement('span',null,'Action unique')})));
 const scroll=root.container.queryAll(n=>n.props.testID==='experience-scroll')[0];expect(text(scroll.props.children)).not.toContain('Action unique');expect(root.container.queryAll(n=>n.props.testID==='experience-footer')).toHaveLength(1);await act(async()=>root.unmount());
});

test('long back navigation cannot consume the title row',async()=>{
 const root=createRoot();await act(async()=>root.render(React.createElement(ExperienceScreen,{title:'Journal de cette séance',children:null,leading:React.createElement('span',null,'Retour à la série active')})));
 const navigation=root.container.queryAll(n=>n.props.testID==='experience-navigation')[0],heading=root.container.queryAll(n=>n.props.testID==='experience-heading')[0];expect(navigation).toBeDefined();expect(heading).toBeDefined();expect(text(navigation.props.children)).not.toContain('Journal de cette séance');expect(text(heading.props.children)).toContain('Journal de cette séance');await act(async()=>root.unmount());
});

test('the scrolling viewport excludes the top safe area even after its content scrolls',async()=>{
 const root=createRoot();await act(async()=>root.render(React.createElement(ExperienceScreen,{title:'Série 1',children:null})));
 const viewport=root.container.queryAll(n=>n.props.testID==='experience-safe-viewport')[0];expect(viewport).toBeDefined();
 expect(StyleSheet.flatten(viewport.props.style)).toMatchObject({paddingTop:24});
 const scroll=root.container.queryAll(n=>n.props.testID==='experience-scroll')[0];expect(StyleSheet.flatten(scroll.props.contentContainerStyle).paddingTop).toBe(16);
 await act(async()=>root.unmount());
});
