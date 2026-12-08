import { AbilityNimble } from "../../../types";

/* Petrified. Incapacitated. You have all the benefits and
drawbacks of being a rock! Immune to most damage
except from large explosions, picks, or similar tools.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Petrified',
    school: '',
    description: {
        flavour: 'You have all the benefits and drawbacks of being a rock!',
        body:[
            'Incapacitated.',
            'Immune to most damage except from large explosions, picks, or similar tools.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
