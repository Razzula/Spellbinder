import { AbilityNimble } from "../../../../types";

/* Shadow Trap Tier 1, 2 Actions, Single Target
Concentration: Up to 1 minute. The next creature
to move adjacent to you suffers 3d12 damage; if
Small or Tiny, it is also Restrained by shadowy ten-
drils for as long as you maintain concentration or
until they escape. Upcast: +1 size category, +1d12
damage when they escape.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Shadow Trap',
    level: "1",
    castingTime: {
        type: 'Action2',
    },  
    school: 'Necrotic',
    description: {
        flavour: '',
        body:[
            'The next creature to move adjacent to you suffers 3d12 damage.',
            'If Small or Tiny^, it is also Restrained by shadowy tendrils for as long as you maintain concentration or until they escape^.',
        ],
    },
    meta: {
        target: '1',
        reach: '1',
        damage: { type: 'Necrotic', amount: '3d12^' },
        concentration: 'Up to 1 minute',
    },
    higherLevel: '**Upcast.** Per additional manna, +1 size category and +1d12 damage when they escape.',
    source: 'Core Rules p.51',
};

export default ability;
