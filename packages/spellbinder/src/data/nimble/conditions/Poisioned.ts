import { AbilityNimble } from "../../../types";

/* Poisoned. Disadvantage on rolls.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Poisoned',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Disadvantage on rolls.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
