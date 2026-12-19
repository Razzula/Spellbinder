import { AbilityNimble } from "../../../../types";

/* Rusty Mail 6+DEX (max 2) 15 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Rusty Mail',
    school: 'Mail #Armour',
    description: {
        // flavour: '',
        body:[
            'Armour += 6+DEX^.',
        ],
    },
    meta: {
        value: '15 gp',
        effect: 'Armour',
    },
    higherLevel: 'Maximum usable DEX of 2.',
    source: 'Core Rules p.33',
};

export default ability;
