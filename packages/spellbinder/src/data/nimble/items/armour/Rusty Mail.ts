import { AbilityNimble } from "../../../../types";

/* Rusty Mail 6+DEX (max 2) 15 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Rusty Mail',
    school: 'Mail Armour',
    description: {
        // flavour: '',
        body:[
            '+ 6+DEX (max 2) Armour.',
        ],
    },
    meta: {
        value: '15 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.33',
};

export default ability;
