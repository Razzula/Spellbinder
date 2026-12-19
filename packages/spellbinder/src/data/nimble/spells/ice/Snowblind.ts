import { AbilityNimble } from "../../../../types";

/* Snowblind Cantrip, 1 Action, Single Target
Reach: 1. Damage: 1d6. On a hit: Blinded until the
end of their next turn.
High Levels: +3 damage every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Snowblind',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Ice',
    description: {
        flavour: '',
        body:[
            '1d6^',
            'On a hit: Blinded until the end of their turn.',
        ],
    },
    meta: {
        target: '1',
        reach: '1',
        damage: { type: 'Cold', amount: '1d6^' },
        effect: 'Blinded',
    },
    higherLevel: [
        '+3 damage every 5 levels.',
    ].join('\n'),
    source: 'Core Rules p.47',
};

export default ability;
