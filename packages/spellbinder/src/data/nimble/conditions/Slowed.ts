import { AbilityNimble } from "../../../types";

/* Slowed. Speed halved during your next turn.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Slowed',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Speed halved during your next turn.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
