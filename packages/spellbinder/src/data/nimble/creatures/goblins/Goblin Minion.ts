import { AbilityNimble } from "../../../../types";

/* Goblin Minion Lvl 1/4, small
Stab. 1d6 (follows minion rules).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Goblin Minion',
    school: 'Goblins',
    level: '1/4',
    description: {
        flavour: '**Small.**',
        body:[
            '**Haha, Missed Me!** Whenever an attack misses you, deal 1 Psychic damage in return.',
            '**Stab.** 1d6 (follows minion rules).',
        ],
    },
    // meta: {
        // hp: '',
        // armour: '',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    // },
    higherLevel: '',
    source: 'Game Master\'s Guide p.34',
};

export default ability;
