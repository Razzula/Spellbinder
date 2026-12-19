import { AbilityNimble } from "../../../../types";

/* Sickle 1d4+DEX Slashing Vicious 10 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Sickle',
    school: 'Weapon',
    description: {
        // flavour: '',
        body:[
            '1d4 +DEX Slashing.',
        ],
    },
    meta: {
        range: 'Melee',
        damage: {
            type: 'Slashing', amount: '1d4 +DEX',
        },
        properties: ['Vicious^'],
        value: '10 gp',
    },
    higherLevel: 'Roll 1 additional die whenever you roll crit damage.',
    source: 'Core Rules p.35',
};

export default ability;
