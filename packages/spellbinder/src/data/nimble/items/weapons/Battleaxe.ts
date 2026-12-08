import { AbilityNimble } from "../../../../types";

/* Battleaxe 1d10+STR Slashing 2-handed 30 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Battleaxe',
    school: 'Weapon',
    description: {
        // flavour: '',
        body:[
            '1d10 +STR Slashing.',
        ],
    },
    meta: {
        range: 'Melee',
        damage: {
            type: 'Slashing', amount: '1d10 +STR',
        },
        properties: ['Two-Handed'],
        value: '30 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.35',
};

export default ability;
