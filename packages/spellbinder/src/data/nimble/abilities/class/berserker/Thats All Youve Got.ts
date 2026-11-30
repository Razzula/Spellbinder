import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'That\'s All You\'ve Got!?',
    castingTime: {
        type: 'Response',
    },
    school: 'Berserker',
    description: {
        flavour: '',
        body:[
            'When you are attacked, you may expend 1 or more Fury Dice to reduce the damage taken by STR+DEX for each die spent',
        ],
    },
    meta: {
        resource: '≥1 Fury Die',
        effect: 'damage reduction',
        damage: {
            amount: 'STR + DEX',
            type: '',
        }
    },
    higherLevel: '',
    source: 'Heroes p.8',
};

export default ability;
