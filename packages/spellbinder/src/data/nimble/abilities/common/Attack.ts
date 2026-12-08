import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Attack',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        flavour: 'Any **spell** or **ability** that can harm an enemy counts as an **attack**.',
        body:[
            'Roll the listed damage die. A **1** on the **Primary #Die**^ is a miss; otherwise, deal the damage rolled.',
            '**Critical Hits.** Rolling maximum on the Primary #Die causes an exploding crit: reroll it and add the result. Repeat on further maximum rolls. Crits ignore monster armour.',
            '**Rushed #Attacks.** Each attack after the first on your turn incurs cumulative disadvantage. Abilities that #force saves instead give enemies cumulative advantage.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'The leftmost #die, if multiple are rolled.',
    source: 'Core Rules p.13',
};

export default ability;
