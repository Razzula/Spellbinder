import { AbilityNimble } from "../../../types";

/* Blinded. Can’t see. Attacks against you have
advantage, and your attacks have disadvantage
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Blinded',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Cannot see.',
            'Attacks against you have advantage, and your attacks have disadvantage.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
