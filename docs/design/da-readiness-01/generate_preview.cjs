/** Editorial G1 only. Canonical geometry is read, never patched. No product consumer. */
const fs=require('fs'),path=require('path'),crypto=require('crypto'),ts=require('typescript');
const root=path.resolve(__dirname,'../../..'),out=__dirname;
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const source=p=>path.join(root,p);
const {frameGeometry}=require(source('clients/mobile/src/ui/instrument/frameGeometry.ts'));
const {recessedWindowGeometry}=require(source('clients/mobile/src/ui/instrument/recessedWindowGeometry.ts'));
const {BODY_PARTS,ZONE_SLUGS}=require(source('clients/mobile/src/ui/bodymap/bodyGeometry.ts'));
const {presetForZone,cameraFor,viewBoxString}=require(source('clients/mobile/src/ui/bodymap/viewPresets.ts'));
const theme=ts.createSourceFile('theme.ts',fs.readFileSync(source('clients/mobile/src/ui/theme.ts'),'utf8'),ts.ScriptTarget.Latest,true);
let color={};for(const st of theme.statements)if(ts.isVariableStatement(st))for(const d of st.declarationList.declarations)if(d.name.getText()==='color'){
 const obj=ts.isAsExpression(d.initializer)?d.initializer.expression:d.initializer;
 for(const p of obj.properties)if(ts.isPropertyAssignment(p)&&ts.isStringLiteral(p.initializer))color[p.name.getText()]=p.initializer.text;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const text=(x,y,s,size=14,fill=color.ink,weight=400)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(s)}</text>`;
const line=(x1,y1,x2,y2,fill=color.line)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${fill}"/>`;
const {densityFor,UNIT}=require(source('clients/mobile/src/ui/calibration/layout.ts'));
const u=UNIT[densityFor(350)];
const f=frameGeometry('rail',350,350,u),win=recessedWindowGeometry(132,180,u),p=presetForZone('pecs'),cam=cameraFor(p,112/142),parts=BODY_PARTS.front,foreground=ZONE_SLUGS.pecs.front;
const block=(b,fill)=>`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${fill}"/>`;
const segments=(g,stroke,width)=>g.segments.map(s=>`<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="${stroke}" stroke-width="${width(s)}"/>`).join('');
const body=parts.filter(x=>!foreground.includes(x.slug)).flatMap(x=>x.d.map(d=>`<path d="${d}" fill="${color.ink3}" fill-opacity="0.22"/>`)).join('')+parts.filter(x=>foreground.includes(x.slug)).flatMap(x=>x.d.map(d=>`<path d="${d}" fill="${color.system}"/>`)).join('');
let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="390" height="650" viewBox="0 0 390 650"><title>DA-READINESS-01 — croquis G1 non accepté, données synthétiques</title><rect width="390" height="650" fill="${color.field}"/>`;
svg+=text(20,26,'CROQUIS G1 · NON ACCEPTÉ',12,color.ink3,700)+text(20,65,'Push A',24,color.ink,700)+text(20,87,'7 exercices · 21 séries prévues',13,color.ink2);
svg+=`<g transform="translate(20 110)"><rect width="350" height="350" fill="${color.plate}"/>`+f.blocks.map(b=>block(b,b.role==='field'?color.field:color.ink3)).join('')+segments(f,color.ink3,s=>s.weight==='primary'?f.primary:f.secondary);
svg+=text(20,34,'PECTORAUX',16,color.signal,700)+text(20,55,'Groupe sélectionné',12,color.ink3);
svg+=`<g transform="translate(16 72)">`+block(win.field,color.field)+segments(win,color.line,()=>win.stroke)+win.blocks.map(b=>block(b,color.ink3)).join('')+`<svg x="10" y="20" width="112" height="142" viewBox="${viewBoxString(cam)}">${body}</svg></g>`;
svg+=text(166,91,'TRAVAIL ENREGISTRÉ',10,color.ink3,700)+text(166,120,'Aucun historique',16,color.ink,700)+text(166,141,'qualifié reçu',16,color.ink,700)+text(166,173,'Dernière série datée',11,color.ink3)+text(166,194,'Non disponible',13,color.ink2)+text(166,222,'Cartographie',11,color.ink3)+text(166,243,'Groupe de la séance',12,color.ink2);
svg+=line(20,268,330,268)+text(20,291,'Fenêtre proposée · UTC',11,color.ink3)+text(20,315,'11 → 25 novembre 2026',14,color.ink)+text(20,334,'Aucune récupération évaluée',12,color.ink2)+`</g>`;
svg+=text(20,491,'Contexte de la proposition',11,color.ink3)+text(20,514,'Pectoraux · Deltoïdes latéraux',13,color.ink2)+text(20,535,'Deltoïdes postérieurs · Triceps',13,color.ink2);
svg+=line(20,552,370,552)+text(20,581,'Sources  ›',14,color.ink2,700)+text(220,581,'Faits indisponibles',13,color.ink3);
svg+=text(20,616,'Exemple de composition, pas une capture native.',11,color.ink3)+text(20,634,'Projection READINESS-01 non servie. Aucun score.',11,color.ink3)+`</svg>`;
fs.writeFileSync(path.join(out,'G1_UNIQUE.svg'),svg);
const files=['clients/mobile/src/ui/instrument/frameGeometry.ts','clients/mobile/src/ui/instrument/recessedWindowGeometry.ts','clients/mobile/src/ui/bodymap/bodyGeometry.ts','clients/mobile/src/ui/bodymap/viewPresets.ts','clients/mobile/src/ui/bodymap/BodyMapView.tsx','clients/mobile/src/ui/theme.ts','clients/mobile/src/ui/calibration/layout.ts','clients/mobile/src/ui/calibration/geometry.ts'];
fs.writeFileSync(path.join(out,'SOURCE_GEOMETRY_SHA256.json'),JSON.stringify(Object.fromEntries(files.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(source(f))).digest('hex')])),null,2)+'\n');
console.log('One editable G1 exported from canonical geometry; no runtime or anatomy modification.');
