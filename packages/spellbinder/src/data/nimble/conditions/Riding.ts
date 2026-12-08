import { AbilityNimble } from "../../../types";

/* Riding. You move with the creature you are
riding. Any attacks that miss you, strike them.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Riding',
    school: '',
    description: {
        // flavour: '',
        body:[
            'You move with the creature you are riding.',
            'Any attacks that miss you, strike them.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
