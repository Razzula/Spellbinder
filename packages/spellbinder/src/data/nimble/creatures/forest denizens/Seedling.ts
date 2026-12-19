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
    name: 'Seedling',
    school: 'Briarbanes (Forest Denizens)',
    level: '1/2',
    description: {
        flavour: '**Small.**',
        body:[
            '**Thorn Seed.** (Range 6) 2d6 +2.',
        ],
    },
    meta: {
        hp: '8',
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
