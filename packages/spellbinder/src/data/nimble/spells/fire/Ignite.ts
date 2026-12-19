import { AbilityNimble } from "../../../../types";

/* Ignite Tier 1, 2 Actions, Single Target
Range: 8. Damage: 4d10 to a Smoldering target,
ending the condition on hit. Upcast: +10 damage.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Ignite',
    level: "1",
    castingTime: {
        type: 'Action2',
    },  
    school: 'Fire',
    description: {
        flavour: '',
        body:[
            '4d10^ to a Smouldering target, ending the condition on a hit.',
        ],
    },
    meta: {
        target: '1',
        range: '8',
        damage: { type: 'Fire', amount: '4d10^' },
    },
    higherLevel: '**Upcast.** +10 damage.',
    source: 'Core Rules p.46',
};

export default ability;
