import { AbilityNimble } from "../../../../types";

/* Zap Cantrip, 1 Action, Single Target
Range: 12. Damage: 2d8. On miss: the lightning
fails to find ground, and strikes you instead. High
Levels: +6 damage every 5 levels.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Zap',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Lightning',
    description: {
        flavour: '',
        body:[
            '2d8^',
            'On a miss: the lightning #fails to find ground, and strikes you instead.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Lightning', amount: '2d8^' },
        effect: 'Charged',
    },
    higherLevel: '+6 damage every 5 levels.',
    source: 'Core Rules p.48',
};

export default ability;
