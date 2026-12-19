import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Interpose',
    castingTime: {
        type: 'Reaction',
    },
    school: '',
    description: {
        flavour: '',
        body:[
            'If a creature within 2 spaces would be struck with an attack, you can push them out of the way and become the new target of the attack.',
            'You enter their space and move them to an adjacent space of your choice.',
        ],
    },
    meta: {
        // target: '1',
        reach: '2',
        cooldown: '1/round',
        effect: 'move and interpose',
    },
    higherLevel: '',
    source: 'Core Rules p.14',
};

export default ability;
