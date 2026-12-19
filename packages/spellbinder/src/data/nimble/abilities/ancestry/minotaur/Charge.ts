import { AbilityNimble } from "../../../../../types";

/* Minotaur/Beastfolk (Medium)
Minotaur and other Beastfolk embody a primal
connection to The Wild, combining strength with
natural agility. Their powerful build allows them to
move swiftly, whether repositioning to outflank foes
or charging in with unstoppable force.
Charge. When you move at least 4 spaces, you
can push a creature in your path. Medium: 1 space;
Small/Tiny: up to 2 spaces. 1/turn.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Charge',
    castingTime: {
        type: 'Response',
    },
    school: 'Beastfolk Ancestry',
    description: {
        flavour: '*Minotaur and other Beastfolk embody a primal connection to The Wild, combining #strength with natural agility. Their powerful build allows them to #move swiftly, whether repositioning to outflank foes or charging in with unstoppable #force.*',
        body:[
            'When you **move** at least **4** spaces, you can **push** a creature in your path.',
            'Medium: 1 space; Small/Tiny: up to 2 spaces.',
        ],
    },
    meta: {
        cooldown: '1/turn',
        effect: 'movement',
    },
    higherLevel: '',
    source: 'Core Rules p.26',
};

export default ability;
