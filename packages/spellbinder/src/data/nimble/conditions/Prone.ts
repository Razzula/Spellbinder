import { AbilityNimble } from "../../../types";

/* Prone. Movement costs twice as much, and
disadvantage on attacks. Melee attacks against
you have advantage; Ranged have disadvantage.
Spend 3 spaces of your Speed to stand up.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Prone',
    school: '',
    description: {
        // flavour: '',
        body:[
            'Movement costs twice as much.',
            'Disadvantage on attacks.',
            'Melee attacks against you have advantage; Ranged have disadvantage.',
            'Spend 3 spaces of your Speed to stand up.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
