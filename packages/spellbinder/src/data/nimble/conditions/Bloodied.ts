import { AbilityNimble } from "../../../types";

/* Bloodied. At half HP or less
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Bloodied',
    school: '',
    description: {
        // flavour: '',
        body:[
            'At half HP or less.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
