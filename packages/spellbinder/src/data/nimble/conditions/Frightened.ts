import { AbilityNimble } from "../../../types";

/* Frightened. Disadvantage on rolls when source of
fear is nearby; speed halved when moving closer to it.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Frightened',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Disadvantage on rolls when source of fear is nearby.',
            'Speed halved when moving closer to it.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
