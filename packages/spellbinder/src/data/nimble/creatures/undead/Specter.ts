import { AbilityNimble } from "../../../../types";

/* Specter Lvl 3
Deathly Touch. 1d4. On damage: set HP to 0.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Specter',
    school: 'Undead',
    level: '3',
    description: {
        // flavour: '**.**',
        body:[
            '**Unliving, Undying.** The first time this dies, reset to 1 HP instead.', // (excluding minions)
            '**Deathly #Touch.** 1d4. (On damage) Reduce target\'s HP to 0.',
        ],
    },
    meta: {
        hp: '30',
        // armour: '',
        // save: '',
        speed: 'FLY',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.38',
};

export default ability;
