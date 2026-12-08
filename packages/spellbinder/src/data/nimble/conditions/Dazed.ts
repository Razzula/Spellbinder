import { AbilityNimble } from "../../../types";

/* Dazed. Heroes: lose 1 action; monsters: can
perform one less action on their next turn.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'condition',
    name: 'Dazed',
    school: '',
    description: {
        // flavour: '',
        body:[
            '**Heroes.** Lose 1 action.',
            '**Monsters.** Can perform one less action on their next turn.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.11',
};

export default ability;
