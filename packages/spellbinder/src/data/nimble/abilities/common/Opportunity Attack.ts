import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Opportunity Attack',
    castingTime: {
        type: 'Reaction',
    },
    school: '',
    description: {
        flavour: '',
        body:[
            'As an adjacent enemy willingly moves away, you^ can make a melee attack made with disadvantage against it.',
        ],
    },
    meta: {
        cooldown: '1/round',
        effect: 'Attack',
    },
    higherLevel: 'Monsters do *not* make opportunity attacks, only heroes can.',
    source: 'Core Rules p.14',
};

export default ability;
