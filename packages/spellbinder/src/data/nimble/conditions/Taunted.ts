import { AbilityNimble } from "../../../types";

/* Taunted. Disadvantage on attacks except against
the most recent taunter.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Taunted',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Disadvantage on all attacks except against the most recent taunter.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
