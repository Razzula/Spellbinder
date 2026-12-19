import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Shadow Blast',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Necrotic (Shadowmancer 1)',
    description: {
        flavour: '*Draw upon incomprehensible power to crush foes and bend the shadows to your will.*',
        body:[],
    },
    meta: {
        cooldown: '1/turn',
        range: '8',
        damage: {
            type: 'Necrotic',
            amount: '1^d12 + KEY',
        },
    },
    higherLevel: '+1d12 damage every 5 levels.',
    source: 'Heroes p.44',
};

export default ability;
