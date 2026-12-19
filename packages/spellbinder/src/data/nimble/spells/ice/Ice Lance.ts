import { AbilityNimble } from "../../../../types";

/* Ice Lance Cantrip, 1 Action, Single Target
Range: 12. Damage: 1d6 cold or piercing damage.
On a hit: Slowed. High Levels: +3 damage every
5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Ice Lance',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Ice',
    description: {
        flavour: '',
        body:[
            '1d6^ cold or piercing damage.',
            'On a hit: Slowed.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Cold or Piercing', amount: '1d6^' },
        effect: 'Slowed',
    },
    higherLevel: [
        '+3 damage every 5 levels.',
    ].join('\n'),
    source: 'Core Rules p.47',
};

export default ability;
