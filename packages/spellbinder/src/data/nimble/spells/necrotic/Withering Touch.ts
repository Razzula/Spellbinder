import { AbilityNimble } from "../../../../types";

/* Withering Touch Cantrip, 1 Action, Single Target
Reach: 1. Damage: 1d12. On a hit: Target is consid-
ered undead for 1 round. High Levels: +6 damage
every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Withering Touch',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Necrotic',
    description: {
        flavour: '',
        body:[
            '1d12^',
            'On a hit: target is considered undead for 1 round.',
        ],
    },
    meta: {
        target: '1',
        reach: '1',
        damage: { type: 'Necrotic', amount: '1d12^' },
        duration: '1 round',
        effect: 'Undead',
    },
    higherLevel: '+6 damage every 5 levels.',
    source: 'Core Rules p.51',
};

export default ability;
