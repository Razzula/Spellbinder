import { AbilityNimble } from "../../../../types";

/* Dagger 1d4+DEX Piercing Light, Thrown 4 3 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Dagger',
    school: 'Weapon',
    description: {
        // flavour: '',
        body:[
            '1d4 +DEX Piercing.',
        ],
    },
    meta: {
        range: 'Melee; 4 (Thrown)',
        damage: {
            type: 'Piercing', amount: '1d4 +DEX',
        },
        properties: ['Light', 'Thrown'],
        value: '3 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.35',
};

export default ability;
