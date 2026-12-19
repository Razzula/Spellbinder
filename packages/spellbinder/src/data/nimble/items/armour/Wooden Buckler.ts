import { AbilityNimble } from "../../../../types";

/* Wooden Buckler 2 5 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Wooden Buckler',
    school: '#Shield #Armour',
    description: {
        // flavour: '',
        body:[
            'Armour += 2.',
        ],
    },
    meta: {
        value: '5 gp',
        properties: ['One-Handed'],
        effect: 'Armour',
    },
    higherLevel: '',
    source: 'Core Rules p.33',
};

export default ability;
