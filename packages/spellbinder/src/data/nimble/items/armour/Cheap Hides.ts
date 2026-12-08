import { AbilityNimble } from "../../../../types";

/* Cheap Hides 3+DEX 5 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Cheap Hides',
    school: 'Leather Armour',
    description: {
        // flavour: '',
        body:[
            '+ 3+DEX Armour.',
        ],
    },
    meta: {
        value: '5 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.33',
};

export default ability;
