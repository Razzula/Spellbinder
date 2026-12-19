import { AbilityNimble } from "../../../../types";

/* Zombie Lvl 1/2
Crunch. 1d4+4. On damage: Grappled.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Zombie',
    school: 'Undead',
    level: '1/2',
    description: {
        // flavour: '**.**',
        body:[
            '**Unliving, Undying.** The first time this dies, reset to 1 HP instead.', // (excluding minions)
            '**Crunch.** 1d4 +4. (On damage) Grappled.',
        ],
    },
    meta: {
        hp: '15',
        // armour: '',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.38',
};

export default ability;
