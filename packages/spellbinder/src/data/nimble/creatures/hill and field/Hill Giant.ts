import { AbilityNimble } from "../../../../types";

/* Hill Giant Lvl 12, huge
Brute. On hit: Knockback Primary Die spaces.
• Smash (2×). (Reach 2) 1d6+15. OR:
• Boulder! (Range 12) 1d6+20.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Hill Giant',
    school: 'Hill & Field',
    level: '12',
    description: {
        flavour: '**Huge.**',
        body:[
            '**Brute.** On a hit: Knockback Primary #Die spaces.',
            '**Smash (2×).** (Reach 2) 1d6 +15.',
            '**Boulder!** (Range 12) 1d6 +20.',
        ],
    },
    meta: {
        hp: '140',
        // armour: '',
        // save: '',
        speed: '8',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.37',
};

export default ability;
