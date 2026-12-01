import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Intensifying Fury',
    castingTime: {
        type: 'Response',
    },  
    school: 'Berserker',
    description: {
        // flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'If you are Raging at the beginning of your turn, roll 1 Fury Die for free.',
        ],
    },
    // meta: {
    // },
    // higherLevel: '',
    source: 'Heroes p.8',
};

export default ability;
