export type Ability = 'str'|'dex'|'con'|'int'|'wis'|'cha';
export type CatalogStatus = 'seed'|'needs-verification'|'verified';
export type Sourcebook = 'Core Rulebook'|'Threats of the Galaxy'|'Knights of the Old Republic Campaign Guide'|'Force Unleashed Campaign Guide'|'Jedi Academy Training Manual'|'Galaxy at War'|'Scum and Villainy'|'Legacy Era Campaign Guide'|'Clone Wars Campaign Guide'|'Unknown Regions'|'Starships of the Galaxy'|'Rebellion Era Campaign Guide'|'Galaxy of Intrigue'|"Scavenger's Guide to Droids";
export const sources:Sourcebook[]=['Core Rulebook','Threats of the Galaxy','Knights of the Old Republic Campaign Guide','Force Unleashed Campaign Guide','Jedi Academy Training Manual','Galaxy at War','Scum and Villainy','Legacy Era Campaign Guide','Clone Wars Campaign Guide','Unknown Regions','Starships of the Galaxy','Rebellion Era Campaign Guide','Galaxy of Intrigue',"Scavenger's Guide to Droids"];
export interface Provenance {source:Sourcebook;page?:number;status:CatalogStatus;note:string}
export interface SpeciesRecord {id:string;name:string;source:Sourcebook;size?:'Small'|'Medium'|'Large';speed?:number;abilityModifiers?:Partial<Record<Ability,number>>;traits:string[];provenance:Provenance}
export interface ClassRecord {id:string;name:string;kind:'heroic'|'prestige';source:Sourcebook;description:string;hitDie?:number;trainedSkillCount?:number;classSkills?:string[];progression?:Array<{level:number;features:string[]}>;prerequisites?:string[];provenance:Provenance}
export interface FeatRecord {id:string;name:string;source:Sourcebook;prerequisites:string[];effect?:string;tags:string[];provenance:Provenance}
export interface TalentRecord {id:string;name:string;tree:string;classes:string[];source:Sourcebook;prerequisites:string[];effect?:string;provenance:Provenance}
const seed=(source:Sourcebook):Provenance=>({source,status:'needs-verification',note:'Catalog identity seeded; mechanical details require primary-source verification.'});
export const species:SpeciesRecord[]=( [
['human','Human'],['bothan','Bothan'],['cerean','Cerean'],['duros','Duros'],['ewok','Ewok'],['gamorrean','Gamorrean'],['gran','Gran'],['kel-dor','Kel Dor'],['mon-calamari','Mon Calamari'],['rodian','Rodian'],['sullustan','Sullustan'],['trandoshan','Trandoshan'],['twilek','Twi’lek'],['wookiee','Wookiee'],['zabrak','Zabrak']
] as const).map(([id,name])=>({id,name,source:'Core Rulebook',traits:['Species traits pending structured transcription'],provenance:seed('Core Rulebook')}));
export const classes:ClassRecord[]=( [
['jedi','Jedi','heroic','Core Rulebook','Force-aware heroic class.'],['noble','Noble','heroic','Core Rulebook','Leader, negotiator and influential public figure.'],['scout','Scout','heroic','Core Rulebook','Explorer and survival specialist.'],['scoundrel','Scoundrel','heroic','Core Rulebook','Resourceful operator and opportunist.'],['soldier','Soldier','heroic','Core Rulebook','Combat-focused heroic class.'],['jedi-knight','Jedi Knight','prestige','Core Rulebook','Jedi prestige class.'],['jedi-master','Jedi Master','prestige','Jedi Academy Training Manual','Advanced Jedi prestige class.'],['ace-pilot','Ace Pilot','prestige','Starships of the Galaxy','Elite starfighter pilot prestige class.'],['bounty-hunter','Bounty Hunter','prestige','Scum and Villainy','Specialist tracker and capture operative.'],['officer','Officer','prestige','Galaxy at War','Military command prestige class.']
] as const).map(([id,name,kind,source,description])=>({id,name,kind,source,description,prerequisites:kind==='prestige'?['Prerequisites pending verification']:[],provenance:seed(source)}));
export const feats:FeatRecord[]=[
{id:'skill-focus',name:'Skill Focus',source:'Core Rulebook',prerequisites:[],tags:['skill'],provenance:seed('Core Rulebook')},
{id:'point-blank-shot',name:'Point Blank Shot',source:'Core Rulebook',prerequisites:[],tags:['combat','ranged'],provenance:seed('Core Rulebook')},
{id:'toughness',name:'Toughness',source:'Core Rulebook',prerequisites:[],tags:['defense'],provenance:seed('Core Rulebook')},
{id:'simple-weapon-proficiency',name:'Weapon Proficiency (Simple Weapons)',source:'Core Rulebook',prerequisites:[],tags:['proficiency'],provenance:seed('Core Rulebook')}
];
export const talents:TalentRecord[]=[
{id:'block',name:'Block',tree:'Jedi',classes:['Jedi'],source:'Core Rulebook',prerequisites:[],provenance:seed('Core Rulebook')},
{id:'deflect',name:'Deflect',tree:'Jedi',classes:['Jedi'],source:'Core Rulebook',prerequisites:[],provenance:seed('Core Rulebook')},
{id:'commanding-presence',name:'Commanding Presence',tree:'Leadership',classes:['Noble','Officer'],source:'Core Rulebook',prerequisites:[],provenance:seed('Core Rulebook')},
{id:'bounty-hunter-talent',name:'Bounty Hunter (tree seed)',tree:'Bounty Hunter',classes:['Scout','Scoundrel','Soldier'],source:'Scum and Villainy',prerequisites:[],provenance:seed('Scum and Villainy')}
];
export const catalogCounts={species:species.length,classes:classes.length,feats:feats.length,talents:talents.length};
