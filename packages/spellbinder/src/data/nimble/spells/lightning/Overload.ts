import { AbilityNimble } from "../../../../types";

/* Overload Cantrip, 1 Action, AoE
Castable only if you are Charged, ending the condition.
Reach: 2. Damage: 2d8 to others within Reach.
High Levels: +4 damage every 5 levels.
Charged. Whenever you take lightning damage you
are Charged for 1 minute.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Overload',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Lightning',
    description: {
        flavour: '',
        body:[
            '2d8^ to creatures within Reach.',
            'Castable *only* if you are **Charged**^^, ending the condition.',
        ],
    },
    meta: {
        target: 'AoE',
        reach: '2',
        damage: { type: 'Lightning', amount: '2d8^' },
        effect: 'Charged (1 minute)',
    },
    higherLevel: '+4 damage every 5 levels. ^^ Whenever a creature takes Lightning damage, they are *Charged* for 1 minute.',
    source: 'Core Rules p.48',
};

export default ability;
