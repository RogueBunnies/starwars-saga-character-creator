import type {Ability} from './data';
export const ABILITIES:Ability[]=['str','dex','con','int','wis','cha'];
export type AbilityScores=Record<Ability,number>;
export type GenerationMethod='manual'|'roll'|'array'|'point-buy';
export const DEFAULT_ARRAY=[15,14,13,12,10,8];
export const createScores=(value=10):AbilityScores=>({str:value,dex:value,con:value,int:value,wis:value,cha:value});
export function rollAbility():number {const dice=Array.from({length:4},()=>1+Math.floor(Math.random()*6)).sort((a,b)=>b-a);return dice.slice(0,3).reduce((a,b)=>a+b,0)}
export function rollAllAbilities():AbilityScores {return Object.fromEntries(ABILITIES.map(a=>[a,rollAbility()])) as AbilityScores}
export function abilityModifier(score:number):number {return Math.floor((score-10)/2)}
export function validateCore(input:{name:string;level:number;speciesId:string;classId:string;sourceEnabled:boolean}):string[] {
 const issues:string[]=[];
 if(!input.name.trim())issues.push('Character name is required.');
 if(!Number.isInteger(input.level)||input.level<1||input.level>20)issues.push('Character level must be an integer from 1 to 20.');
 if(!input.speciesId)issues.push('Choose a species.');
 if(!input.classId)issues.push('Choose a heroic class.');
 if(!input.sourceEnabled)issues.push('The selected class sourcebook is disabled.');
 return issues;
}
export function pointBuyCost(score:number):number {
 // Configurable campaign helper, not a claim about an official Saga Edition point-buy table.
 if(score<8||score>18)return Number.POSITIVE_INFINITY;
 const costs:Record<number,number>={8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9,16:12,17:15,18:19};
 return costs[score];
}
export function totalPointCost(scores:AbilityScores):number{return ABILITIES.reduce((sum,a)=>sum+pointBuyCost(scores[a]),0)}
