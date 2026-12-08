import { AbilityNimble } from "../../../types";

/* Wounded. Has any Wounds (typically 6 Wounds
and a hero is dead).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Wounded',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Has any Wounds (typically 6 Wounds and a hero is dead).',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
