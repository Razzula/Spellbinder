import { AbilityNimble } from "../../../../types";

/* Flame Dart Cantrip, 1 Action, Single Target
Range: 8. Damage: 1d10. On crit: Smoldering.
High Levels: +5 damage every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Flame Dart',
    level: 0,
    castingTime: {
        type: 'Action',
    },  
    school: 'Fire',
    description: {
        flavour: '',
        body:[
            '1d10^',
            'On crit: Smoldering^^.',
        ],
    },
    meta: {
        target: '1',
        range: '8',
        damage: { type: 'Fire', amount: '1d10^' },
    },
    higherLevel: [
        '+5 damage every 5 levels. ^^ Smoldering does nothing on its own, though some spells and abilities have additional effects against affected creatures.',
    ].join('\n'),
    source: 'Core Rules p.46',
};

export default ability;
