import { AbilityNimble } from "../../../../types";

/*
Feather Fall Cantrip, 1 Action, Single Target
Reach: 6. Reaction: When a creature falls,
cause them to gently float to the ground,
unharmed.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Feather Fall',
    level: "0",
    castingTime: {
        type: 'Reaction',
    },  
    school: 'Wind (Utility)',
    description: {
        flavour: '',
        body:[
            'When a creature falls, cause them to gently float to the ground, unharmed.',
        ],
    },
    meta: {
        target: '1',
        reach: '6',
    },
    higherLevel: '',
    source: 'Core Rules p.53',
};

export default ability;
