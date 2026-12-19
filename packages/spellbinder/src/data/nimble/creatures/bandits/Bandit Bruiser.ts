import { AbilityNimble } from "../../../../types";

/* Bandit Bruiser Lvl 2
Bash. 2d8+4.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Bandit Bruiser',
    school: 'Bandits',
    level: '2',
    description: {
        // flavour: '**.**',
        body:[
            '**Parry.** Treat attacks against you that roll 2 as a miss.',
            '**Bash.** 2d8 +4.',
        ],
    },
    meta: {
        hp: '24',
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
