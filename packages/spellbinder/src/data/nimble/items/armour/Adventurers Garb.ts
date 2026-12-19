import { AbilityNimble } from "../../../../types";

/* Adventurer’s Garb 2+DEX 10 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Adventurer’s Garb',
    school: 'Cloth #Armour',
    description: {
        // flavour: '',
        body:[
            'Armour += 2+DEX.',
        ],
    },
    meta: {
        value: '10 gp',
        effect: 'Armour',
    },
    higherLevel: '',
    source: 'Core Rules p.33',
};

export default ability;
