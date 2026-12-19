import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Vicious Mockery',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Wind (Songweaver 1)',
    description: {
        flavour: '',
        body:[
            '1d4^ +INT Psychic (ignoring armour).',
            'On a hit: the target is Taunted during their next turn.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Psychic', amount: '1d4^ + INT' },
        effect: 'Taunted',
    },
    higherLevel: '+2 damage every 5 levels.',
    source: 'Core Rules p.49',
};

export default ability;
