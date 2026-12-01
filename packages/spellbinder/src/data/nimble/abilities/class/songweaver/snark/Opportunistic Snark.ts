import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Opportunistic Snark',
    castingTime: {
        type: 'Reaction',
    },  
    school: 'Songweaver Herald of Snark',
    description: {
        flavour: '',
        body:[
            'When an enemy within Range 12 **misses** an attack: You may cast Vicious Mockery at them.',
            'It deals **double damage** when cast this way.',
        ],
    },
    meta: {
        range: '12',
    },
    source: 'Heroes p.59',
};

export default ability;
