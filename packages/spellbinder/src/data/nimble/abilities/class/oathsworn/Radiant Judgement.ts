import { AbilityNimble } from "../../../../../types";

/* Radiant Judgment.
Whenever an enemy attacks you, if you have no Judgment Dice, roll your Judgment dice (2d6). On your next melee attack this encounter, if you hit, deal that much additional radiant damage. The dice are expended whether you hit or miss.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Radiant Judgment',
    castingTime: {
        type: 'Response',
    },  
    school: 'Oathsworn 1',
    description: {
        // flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'Whenever an enemy attacks you, if you hold no Judgment Dice, roll your Judgment dice (2d6^).',
            'On your next melee attack this encounter, if you hit, deal that much additional Radiant damage.',
            'The dice are expended regardless of whether you hit or miss.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'Your Judgment Die becomes d8s at level 3, d10s at level 5, d12s at level 8, and d20s at level 10. Pay attention to other #abilities which may increase the number of Judgment Dice you roll!',
    source: 'Heroes p.38',
};

export default ability;
