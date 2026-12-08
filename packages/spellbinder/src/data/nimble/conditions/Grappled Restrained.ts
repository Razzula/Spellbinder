import { AbilityNimble } from "../../../types";

/* Grappled/Restrained. Cannot move. Attacks
against you have advantage.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Grappled/Restrained',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Cannot move.',
            'Attacks against you have advantage.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
