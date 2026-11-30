import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Defend',
    castingTime: {
        type: 'Reaction',
    },
    school: '',
    description: {
        flavour: '',
        body:[
            'If you recieve damage from an attack, you can reduce its damage by your Armour*.',
        ],
    },
    meta: {
        cooldown: '1/round',
        effect: 'damage reduction',
        damage: { type: '', amount: 'Armour' },
    },
    higherLevel: 'At the GM’s discretion, some damage may not be avoidable (e.g., psychic, areas of effect).',
    source: 'Core Rules p.14',
};

export default ability;
