import { AbilityNimble } from "../../../../types";

/* Heart’s Fire Cantrip, 1 Action, Single Target
Range: 4. Give an ally within Range an extra action.
Spend 1 mana to cast this when it is not your turn.
High Levels: +1 Range every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Heart\'s Fire',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Fire',
    description: {
        flavour: '',
        body:[
            'Give an ally within Range an extra Action.',
            'Can spend 1 manna to cast this as a Reaction when it is not your turn.',
        ],
    },
    meta: {
        target: '1',
        range: '4^',
    },
    higherLevel: [
        '+1 Range every 5 levels.',
    ].join('\n'),
    source: 'Core Rules p.46',
};

export default ability;
