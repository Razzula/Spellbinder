import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Vicious Mockery',
    level: 0,
    castingTime: {
        type: 'Action',
    },  
    school: 'Wind (Songweaver)',
    description: {
        flavour: '',
        body:[
            '1d4+INT psychic (ignoring armour).',
            'On hit: the target is Taunted during their next turn.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'psychic', amount: '1d4^ + INT' },
    },
    higherLevel: '+2 damage every 5 levels.',
    source: 'Core Rules p.49',
};

export default ability;
