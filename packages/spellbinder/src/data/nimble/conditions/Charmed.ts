import { AbilityNimble } from "../../../types";

/* Charmed. Sees the charmer as an ally. Charmer has
advantage on social interactions with you.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Charmed',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Sees the charmer as an ally.',
            'Charmer has advantage on social interactions with you.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
