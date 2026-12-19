import { AbilityNimble } from "../../../../types";

/* Troll Lvl 10, large
Regenerate. Does not die at 0 HP. Only fire, radi-
ant, or a crit while at 0 HP can kill it.
Choose twice:
• Claws. (Reach 2) 1d4+10. On crit: Prone.
• Bite. (A Prone creature) 1d4+20.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Troll',
    school: 'Hill & Field',
    level: '10',
    description: {
        flavour: '**Large.**',
        body:[
            '**Regenerate.** Does not die at 0 HP. Only Fire, Radiant, or a crit while at 0 HP can kill it.',
            'Choose twice:',
            '**Claws.** (Reach 2) 1d4 +10. (Crit) Prone.',
            '**Bite.** (A Prone creature) 1d4 +20.',
        ],
    },
    meta: {
        hp: '100',
        armour: 'M',
        // save: '',
        speed: '8',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.37',
};

export default ability;
