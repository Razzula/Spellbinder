import { AbilityNimble } from "../../../types";

/* Dying. At 0 HP. Taking damage while dying
causes 2 Wounds, a crit causes 3 instead.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Dying',
    school: '',
    description: {
        // flavour: '',
        body:[
            'At 0 HP.',
            'Taking damage whilst dying causes **2 Wounds** -- a **crit** causes **3**, instead!',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
