import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Help',
    castingTime: {
        type: 'Reaction',
    },
    school: '',
    description: {
        flavour: '',
        body:[
            'If an ally makes a roll, you can grant them advantage.',
            'You must be able to reasonably explain to the GM how you could help in a given situation. The GM may call for a skill check or grant it automatically, depending on how good the idea is.',
            'Only one Help reaction can be used for any roll.',
        ],
    },
    meta: {
        cooldown: '1/round',
        effect: 'Advantage',
        range: 'within reason',
    },
    higherLevel: '',
    source: 'Core Rules p.14',
};

export default ability;
