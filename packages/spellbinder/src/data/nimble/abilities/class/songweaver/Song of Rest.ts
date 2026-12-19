import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Song of Rest',
    castingTime: {
        type: 'Response',
    },  
    school: 'Songweaver 2',
    description: {
        flavour: '',
        body:[
            'Whenever you Field Rest, you may play a song and allow anyone who spends Hit Dice to heal additional HP equal to your WIL.',
        ],
    },
    meta: {
        cooldown: '1/Field Rest',
        damage: {
            type: 'Healing',
            amount: '+WIL',
        },
    },
    source: 'Heroes p.56',
};

export default ability;
