import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Breath of Life',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Wind',
    description: {
        flavour: '',
        body:[
            'Restore 1 HP to a Dying creature.',
        ],
    },
    meta: {
        target: '1',
        range: '6^',
        damage: { type: 'Healing', amount: '1' },
    },
    higherLevel: '+2 Range every 5 levels.',
    source: 'Core Rules p.49',
};

export default ability;
