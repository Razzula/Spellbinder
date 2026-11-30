import { Ability } from "../types";

const modules5e2024 = import.meta.glob('./5.5e/**/*.ts', { eager: true });
const abilities5e2024 = Object.values(modules5e2024)
    .map((mod) => (mod as { default: Ability }).default)
    .filter(Boolean) as Ability[];

const modulesNimble = import.meta.glob('./nimble/**/*.ts', { eager: true });
const abilitiesNimble = Object.values(modulesNimble)
    .map((mod) => (mod as { default: Ability }).default)
    .filter(Boolean) as Ability[];

const abilitiesDict: Record<string, Ability> = [
    ...abilities5e2024, ...abilitiesNimble,
].reduce((acc, ability) => {
    // const sourcePath = ability.source.split('/').slice(0, -1).join('/');
    // const source = sourcePath.replace('./', '').replace(/\\/g, '/');
    acc[ability.name] = { ...ability };
    return acc;
}, {} as Record<string, Ability>);

console.log('JACK', abilities5e2024.length, abilitiesNimble.length, abilitiesDict.length);

export { abilitiesDict as abilities };
