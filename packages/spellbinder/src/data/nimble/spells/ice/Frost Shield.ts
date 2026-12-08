import { AbilityNimble } from "../../../../types";

/* Frost Shield Tier 1, 1 Action, Self
Reaction: When attacked, Gain 2×KEY temp HP
and Defend for free. The ice melts and these temp
HP are lost at the start of your next turn. Upcast:
+2×KEY temp HP.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Frost Shield',
    level: 0,
    castingTime: {
        type: 'Reaction',
    },  
    school: 'Ice',
    description: {
        flavour: '',
        body:[
            'When attacked, Gain 2×KEY temp HP and also Defend as a Free Reaction.',
            'The ice melts and these temp HP are lost at the start of your next turn.',
        ],
    },
    meta: {
        target: 'Self',
        effect: '2×KEY temp HP, Defend.'
    },
    higherLevel: [
        '+3 damage every 5 levels.',
    ].join('\n'),
    source: 'Core Rules p.47',
};

export default ability;
