import { AbilityNimble } from "../../../../types";

/* Bandit Lvl 1/3
Stab. 1d8+1 (or Shoot, Range 8).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Bandit',
    school: 'Bandits',
    level: '1/4',
    description: {
        // flavour: '**.**',
        body:[
            '**Parry.** Treat attacks against you that roll 2 as a miss.',
            '**Stab.** 1d6 +2 (or **Shoot**, Range 8).',
        ],
    },
    meta: {
        hp: '12',
        // armour: '',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.35',
};

export default ability;
