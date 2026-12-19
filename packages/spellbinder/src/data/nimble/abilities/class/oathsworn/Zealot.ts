import { AbilityNimble } from "../../../../../types";

/* Zealot.
Whenever you attack with a melee weapon, you may spend mana (up to your highest unlocked spell tier) to choose one for each mana spent: Condemning Strike (+5 radiant damage) or Blessed Aim (decrease target’s armor by 1 step).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Zealot',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Oathsworn 2',
    description: {
        // flavour: '**',
        body:[
            'Whenever you **attack** with a **melee weapon**, you may spend manna (up to your highest unlocked spell tier) to choose one for each manna spent:',
            '**Condemning Strike.** +5 Radiant damage.',
            '**Blessed Aim.** Decrease your target\'s armour by 1 step for this attack.',
        ],
    },
    meta: {
        reach: 'Melee',
    },
    higherLevel: '',
    source: 'Heroes p.38',
};

export default ability;
