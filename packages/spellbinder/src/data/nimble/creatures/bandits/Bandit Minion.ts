import { AbilityNimble } from "../../../../types";

/* Bandit Minion Lvl 1/4
Stab. 1d8 (follows minion rules).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Bandit Minion',
    school: 'Bandits',
    level: '1/4',
    description: {
        // flavour: '**.**',
        body:[
            '**Parry.** Treat attacks against you that roll 2 as a miss.',
            '**Stab.** 1d8 (follows minion rules).',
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
    source: 'Game Master\'s Guide p.35',
};

export default ability;
