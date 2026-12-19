import { AbilityNimble } from "../../../../types";

/* Goblin Ratrider Lvl 2
CHAAARGE! If you move at least 4 spaces in a straight line, attack
with advantage once.
Bite & Stab (2×). 1d6+2. On crit: Prone
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Goblin Ratrider',
    school: 'Goblins',
    level: '2',
    description: {
        // flavour: '****',
        body:[
            '**Haha, Missed Me!** Whenever an attack misses you, deal 1 Psychic damage in return.',
            '**CHAAARGE!** If you move at least 4 spaces in a straight line, attack with advantage once.',
            '**Bite & Stab (2×).** 1d6 +2. (Crit) Prone.',
        ],
    },
    meta: {
        hp: '30',
        // armour: '',
        // save: '',
        speed: '10',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.34',
};

export default ability;
