import { AbilityNimble } from "../../../../types";

/* Treant Lvl 14, huge
Enrage. Attack with advantage when unarmored.
Choose twice:
• Slam. (Reach 3) 2d6+10. On damage: Prone.
• Stomp. (Hampered target) 2d6+20.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Treant',
    school: 'Briarbanes (Forest Denizens)',
    level: '14',
    description: {
        flavour: '**Huge.**',
        body:[
            '**Enrage** Attack with advantage when unarmoured.',
            'Choose twice:',
            '**Slam.** (Reach 3) 2d6 +10. (On damage) Prone.',
            '**Stomp.** (Hampered target) 2d6 +20.',
        ],
    },
    meta: {
        hp: '170',
        armour: 'H^',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '**Peeling Bark.** Damage degrades Armour 1 step: Heavy » Medium » None',
    source: 'Game Master\'s Guide p.39',
};

export default ability;
