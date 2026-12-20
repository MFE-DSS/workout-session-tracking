import React,{useState} from 'react';
import { View, Text } from 'react-native';
import { PrimaryAction, SheetRow } from '../components';
import { color, type } from '../theme';
import { AccountFrame, AccountLink, AccountMessage } from './AccountFrame';
import {declaredFact,type DeclarationsV3,type DeclarationNameV3} from '../../api/blueprintV3';
import {ExperienceScreen} from '../experience/ExperienceScreen';
import {Action} from '../experience/Action';
import {palette,typography} from '../experience/tokens';

export function AccountResultScreen(p: { kind: 'created' | 'password'; onContinue: () => void }) {
  return <AccountFrame title={p.kind === 'created' ? 'Ton compte est créé.' : 'Mot de passe mis à jour.'}
    lead={p.kind === 'created' ? 'Ton espace AUREN est prêt. Retrouve maintenant ce que tu peux faire aujourd’hui.' : 'Cette connexion reste active. Les anciens accès ont été révoqués.'}
    footer={<PrimaryAction testID="account-result-continue" label="Continuer" onPress={p.onContinue} />}>
    <View style={{ height: 1, backgroundColor: color.line, marginVertical: 16 }} />
    <Text style={type.eyebrow}>{p.kind === 'created' ? 'Comprendre · Planifier · Exécuter' : 'Compte sécurisé'}</Text>
  </AccountFrame>;
}
export function AccountSettingsScreen(p: { username: string | null; onPassword: () => void; onExport?: () => void; onPrivacy?: () => void; onPreferences?: () => void; onPreparation?:()=>void; onBody?:()=>void; onWebProfile?: () => void; onSignOut: () => void }) {
  return <AccountFrame title="Ton compte" lead={p.username ?? 'Compte lié à cet appareil'} footer={<AccountLink label="Se déconnecter" onPress={p.onSignOut} testID="settings-signout" />}>
    {p.onPreparation?<Action kind="navigation" testID="settings-preparation" label="Mon entraînement" onPress={p.onPreparation}/>:null}
    {p.onBody?<SheetRow title="Mesures corporelles" onPress={p.onBody}/>:null}
    <SheetRow title="Changer le mot de passe" onPress={p.onPassword} />
    {p.onExport ? <SheetRow title="Exporter mes données" detail="Sur le site · une connexion web peut être nécessaire" onPress={p.onExport} /> : null}
    {p.onPrivacy ? <SheetRow title="Confidentialité" onPress={p.onPrivacy} /> : null}
    <View style={{ paddingVertical: 16, gap: 8 }}>
      <Text style={type.eyebrow}>Suppression du compte</Text>
      <AccountMessage text="La suppression du compte n’est pas disponible dans cette version." />
    </View>
    {p.onPreferences ? <SheetRow title="Préférences d’entraînement" onPress={p.onPreferences} />
      : p.onWebProfile ? <SheetRow title="Profil d’entraînement" detail="Sur le site, pour l’instant" onPress={p.onWebProfile} /> : null}
  </AccountFrame>;
}

export type TrainingPreparationOverviewProps={
  declarations:DeclarationsV3|null;loading:boolean;notice:string|null;
  onReload:()=>void;onPreferences:()=>void;onPreparation?:()=>void;onResume?:()=>void;onBack:()=>void;
};
const preparationFields:readonly [DeclarationNameV3,string][]=[
  ['objective','Objectif'],['population_scope','Cadre déclaré'],['sessions_per_week','Séances par semaine'],
  ['session_budgets_minutes','Temps disponible'],['limitations','Limitations déclarées'],
];
function preparationValue(name:DeclarationNameV3,blueprint:Record<string,unknown>):string{
  const fact=declaredFact(blueprint,name);
  if(!fact||fact.state==='UNKNOWN')return 'Non déclaré';
  if(fact.state==='WITHHELD')return 'Non communiqué';
  if(fact.state==='CONFLICT')return 'Informations contradictoires';
  const value=fact.value;
  if(name==='objective'&&value==='HYPERTROPHY')return 'Hypertrophie';
  if(name==='population_scope'&&value==='ADULT_NON_CLINICAL')return 'Adulte · cadre non clinique';
  if(name==='sessions_per_week'&&typeof value==='number'&&Number.isSafeInteger(value)&&value>0)return `${value} séance${value>1?'s':''} par semaine`;
  if(name==='session_budgets_minutes'&&Array.isArray(value)&&value.length>0&&value.every(v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>0))return value.map((v,i)=>`Séance ${i+1} · ${v} min`).join(' / ');
  if(name==='limitations'&&Array.isArray(value))return value.length?'Limitations déclarées · à examiner':'Aucune limitation déclarée';
  return 'Valeur à examiner';
}
/** Read-only projection. Only the root supplies already-authorized navigation handlers. */
export function TrainingPreparationOverview(p:TrainingPreparationOverviewProps):React.ReactElement{
  const [sources,setSources]=useState(false);
  return <ExperienceScreen title="Ton entraînement" leading={<Action kind="navigation" label="Retour" onPress={p.onBack}/>}
    subtitle="Tes informations et ce qu’il reste à préparer."
    footer={<>
      {p.onResume?<Action kind="primary" testID="preparation-resume" label="Reprendre la séance" disabled={p.loading} onPress={p.onResume}/>:null}
      {!p.onResume&&p.onPreparation?<Action kind="primary" testID="preparation-continue" label="Ouvrir ma préparation" disabled={p.loading} onPress={p.onPreparation}/>:null}
      <Action kind={p.onResume||p.onPreparation?'navigation':'primary'} testID="preparation-reload" label="Relire ma préparation" busy={p.loading} onPress={p.onReload}/>
      <Action kind="navigation" testID="preparation-preferences" label="Préférences d’entraînement" disabled={p.loading} onPress={p.onPreferences}/>
    </>}>
    {p.notice?<Text accessibilityLiveRegion="polite" style={typography.body}>{p.notice}</Text>:null}
    {p.declarations?<View style={{backgroundColor:palette.paper,borderRadius:20,padding:20,gap:16}}>
      {preparationFields.map(([name,label])=><View key={name} testID={`preparation-field-${name}`} style={{gap:4}}>
        <Text style={{...typography.label,color:palette.subPaper}}>{label}</Text>
        <Text style={{...typography.body,color:palette.onPaper,fontWeight:'600'}}>{preparationValue(name,p.declarations!.blueprint)}</Text>
      </View>)}
    </View>:<Text style={typography.body}>{p.loading?'Lecture de tes informations…':'Tes informations n’ont pas pu être relues. Ce n’est pas un profil vide.'}</Text>}
    <Text style={typography.label}>Le premier périmètre prépare deux séances par semaine sur sept contextes de mouvement. Ce n’est pas une personnalisation générale.</Text>
    <Text style={typography.label}>Les préférences enregistrées et les mesures corporelles ne suffisent pas à rendre un plan disponible.</Text>
    {p.declarations?<Action kind="disclosure" testID="preparation-sources" label="Sources des informations" expanded={sources} onPress={()=>setSources(!sources)}/>:null}
    {p.declarations&&sources?<View style={{gap:12}}>
      <Text style={typography.label}>Version de déclaration · {p.declarations.source_revision}</Text>
      {preparationFields.map(([name,label])=>{const f=declaredFact(p.declarations!.blueprint,name);return <View key={name} style={{gap:4}}>
        <Text style={typography.body}>{label} · {f?.state??'UNKNOWN'}</Text>
        <Text selectable style={typography.label}>{f?.provenance.source_ref??'Source non précisée'}</Text>
        {f?.provenance.recorded_at?<Text style={typography.label}>Enregistré · {f.provenance.recorded_at}</Text>:null}
      </View>;})}
    </View>:null}
  </ExperienceScreen>;
}
export function JournalOwnershipScreen(p: { state: 'checking' | 'offline' | 'expired'; busy?: boolean; onVerify: () => void; onChangeAccount: () => void }) {
  const title = p.state === 'expired' ? 'Retrouvons ton compte.' : p.state === 'checking' ? 'Un instant.' : 'Ton journal est conservé.';
  return <AccountFrame title={title} lead={p.state === 'expired'
    ? 'Reconnecte-toi pour retrouver ton espace. Les séries gardées sur cet appareil restent conservées.'
    : p.state === 'checking' ? 'AUREN vérifie à quel compte appartient le journal de cet appareil.'
    : 'Une connexion est nécessaire pour vérifier son propriétaire avant de l’ouvrir. Aucune série n’est effacée.'}
    footer={<>
      <PrimaryAction testID="owner-verify" busy={p.busy || p.state === 'checking'} label={p.state === 'checking' ? 'Vérification…' : p.state === 'expired' ? 'Me reconnecter' : 'Vérifier'} onPress={p.onVerify} />
      <AccountLink label="Changer de compte" onPress={p.onChangeAccount} />
    </>}><View style={{ height: 1, backgroundColor: color.line, marginVertical: 16 }} /></AccountFrame>;
}
