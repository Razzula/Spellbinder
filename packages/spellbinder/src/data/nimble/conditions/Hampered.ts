import { AbilityNimble } from "../../../types";

/* Hampered. Any creature with their actions or
movement reduced (e.g., Dazed, Grappled, Prone,
Difficult Terrain).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Hampered',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Any creature with their actions or movement reduced (e.g., Dazed, Grappled, Prone, Difficult Terrain).',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
