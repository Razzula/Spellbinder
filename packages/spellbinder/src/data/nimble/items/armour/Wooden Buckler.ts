import { AbilityNimble } from "../../../../types";

/* Wooden Buckler 2 5 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Wooden Buckler',
    school: 'Shield Armour',
    description: {
        // flavour: '',
        body:[
            '+ 2 Armour.',
        ],
    },
    meta: {
        value: '5 gp',
        properties: ['One-Handed'],
    },
    higherLevel: '',
    source: 'Core Rules p.33',
};

export default ability;
