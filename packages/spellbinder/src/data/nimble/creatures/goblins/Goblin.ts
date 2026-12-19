import { AbilityNimble } from "../../../../types";

/* Goblin Lvl 1/3, small
Stab. 1d6+2 (or Shoot, Range 8)
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Goblin',
    school: 'Goblins',
    level: '1/3',
    description: {
        flavour: '**Small.**',
        body:[
            '**Haha, Missed Me!** Whenever an attack misses you, deal 1 Psychic damage in return.',
            '**Stab.** 1d6 +2 (or **Shoot**, Range 8).',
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
    source: 'Game Master\'s Guide p.34',
};

export default ability;
