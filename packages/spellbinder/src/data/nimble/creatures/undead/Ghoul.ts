import { AbilityNimble } from "../../../../types";

/* Ghoul Lvl 1
Sickening Claw. 1d4+8. On damage: Dazed.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Ghoul',
    school: 'Undead',
    level: '1',
    description: {
        // flavour: '**.**',
        body:[
            '**Unliving, Undying.** The first time this dies, reset to 1 HP instead.', // (excluding minions)
            '**Sickening Claw.** 1d4 +8. (On damage) Dazed.',
        ],
    },
    meta: {
        hp: '20',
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
