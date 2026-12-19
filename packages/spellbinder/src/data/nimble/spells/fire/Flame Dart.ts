import { AbilityNimble } from "../../../../types";

/* Flame Dart Cantrip, 1 Action, Single Target
Range: 8. Damage: 1d10. On a crit: Smoldering.
High Levels: +5 damage every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Flame Dart',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Fire',
    description: {
        flavour: '',
        body:[
            '1d10^',
            'On a crit: Smouldering^^.',
        ],
    },
    meta: {
        target: '1',
        range: '8',
        damage: { type: 'Fire', amount: '1d10^' },
        effect: 'Smouldering',
    },
    higherLevel: [
        '+5 damage every 5 levels. ^^ Smouldering has **no effect** on its own, but some spells and abilities interact with it.',
    ].join('\n'),
    source: 'Core Rules p.46',
};

export default ability;
