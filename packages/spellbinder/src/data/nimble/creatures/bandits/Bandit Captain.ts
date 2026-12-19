import { AbilityNimble } from "../../../../types";

/* Bandit Captain Lvl 4
Slice (3×). 1d8+1 (or Shoot, Range 8).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Bandit Captain',
    school: 'Bandits',
    level: '4',
    description: {
        // flavour: '**.**',
        body:[
            '**Parry.** Treat attacks against you that roll 2 as a miss.',
            '**Slice (3×).** 1d8 +1 (or **Shoot**, Range 8).',
        ],
    },
    meta: {
        hp: '36',
        armour: 'M',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.35',
};

export default ability;
