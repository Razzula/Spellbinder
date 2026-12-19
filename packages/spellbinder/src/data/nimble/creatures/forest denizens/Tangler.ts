import { AbilityNimble } from "../../../../types";

/* Tangler Lvl 2
Tangle (2×). (Reach 6) 1d6+2. On hit: Grappled
(escape DC 12, or any fire or slashing damage).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Tangler',
    school: 'Briarbanes (Forest Denizens)',
    level: '2',
    description: {
        flavour: '',
        body:[
            '**Tangle (2×).** (Reach 6) 1d6 +2. (Hit) Grappled (escape DC 12, or any Fire or Slashing damage).',
        ],
    },
    meta: {
        hp: '20',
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
