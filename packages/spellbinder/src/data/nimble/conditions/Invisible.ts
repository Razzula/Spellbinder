import { AbilityNimble } from "../../../types";

/* Invisible. Cannot be seen. Your attacks have advan-
tage, and attacks against you have disadvantage.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Invisible',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Cannot be seen.',
            'Your attacks have advantage, and attacks against you have disadvantage.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
