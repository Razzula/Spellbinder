import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Hunter\'s mark',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Hunter',
    description: {
        flavour: '',
        body:[
            'A creature you can see is marked as your quarry for 1 day (or until you mark another creature).',
            'It can’t be hidden from you, and your attacks against it gain your choice of advantage OR +LVL damage (choose before each attack).',
        ],
    },
    meta: {
        target: '1',
        damage: { type: '', amount: 'LVL', },
        effect: 'Advantage'
    },
    higherLevel: '',
    source: 'Heroes p.26',
};

export default ability;
