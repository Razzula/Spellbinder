import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Jack of All Trades',
    castingTime: {
        type: 'Response',
    },  
    school: 'Songweaver 2',
    description: {
        flavour: '',
        body:[
            'When you Safe Rest, you may #move a skill point as if you just leveled up.',
        ],
    },
    source: 'Heroes p.56',
};

export default ability;
