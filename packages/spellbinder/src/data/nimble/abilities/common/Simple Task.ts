import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Simple Task',
    castingTime: {
        type: 'Free Action',
    },
    school: '',
    description: {
        flavour: 'These do **not** cost an action or any other resource (e.g., manna) unless otherwise specified.',
        body:[
            'Heroes can do simple tasks (open an unlocked door, shout a simple phrase, drop an item, end concentration, etc.) for free 1/turn.',
        ],
    },
    meta: {
        cooldown: '1/turn',
    },
    source: 'Core Rules p.13',
};

export default ability;
