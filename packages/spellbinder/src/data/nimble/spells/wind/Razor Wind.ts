import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Razor Wind',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Wind',
    description: {
        flavour: '',
        body:[
            'Roll 1d4^ slashing on a single target, affecting also up to one adjacent target.',
            '**Vicious.** On all critical rolls, roll an additional #die.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Slashing', amount: '1d4^' },
    },
    higherLevel: '+2 damage every 5 levels.',
    source: 'Core Rules p.49',
};

export default ability;
