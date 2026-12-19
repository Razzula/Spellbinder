import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'True Strike',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Radiant',
    description: {
        flavour: '',
        body:[
            'Give a creature advantage on the next attack they make (until the end of their next turn).',
        ],
    },
    meta: {
        target: '1',
        reach: '2^',
        effect: 'Advantage',
    },
    higherLevel: '+1 Reach every 5 levels.',
    source: 'Core Rules p.50',
};

export default ability;
