import { AbilityNimble } from "../../../types";

/* Incapacitated. Can’t do anything. Attacks against
you have advantage, and melee attacks that hit, crit.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Incapacitated',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Can’t do anything.',
            'Attacks against you have advantage, and melee attacks that hit, crit.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
