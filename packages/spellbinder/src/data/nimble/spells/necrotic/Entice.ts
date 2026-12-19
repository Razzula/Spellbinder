import { AbilityNimble } from "../../../../types";

/* Entice Cantrip, 1 Action, Single Target
Range: 8. Damage: 1d4 (ignoring armor). On a hit:
target moves 2 spaces closer to you. High Levels:
Increment the die size 1 step every 5 levels (d6 »
d8 » d10 » d12).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Entice',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Necrotic',
    description: {
        flavour: '',
        body:[
            '1d4^ (ignoring armour).',
            'On a hit: target moves 2 spaces closer to you.',
        ],
    },
    meta: {
        target: '1',
        range: '8^',
        damage: { type: 'Necrotic, ignoring armour', amount: '1d4^' },
        effect: 'movement',
    },
    higherLevel: 'Increment the die size 1 step every 5 levels (d6 » d8 » d10 » d12).',
    source: 'Core Rules p.51',
};

export default ability;
