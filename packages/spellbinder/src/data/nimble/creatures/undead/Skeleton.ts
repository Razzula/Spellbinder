import { AbilityNimble } from "../../../../types";

/* Skeleton Lvl 1/3
Grave Arrow. 1d4+3 (Range 8)
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Skeleton',
    school: 'Undead',
    level: '1/3',
    description: {
        // flavour: '**.**',
        body:[
            '**Unliving, Undying.** The first time this dies, reset to 1 HP instead.', // (excluding minions)
            '**Grave Arrow.** 1d4 +3 (Range 8).',
        ],
    },
    meta: {
        hp: '10',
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
