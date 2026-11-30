import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Move',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        flavour: 'A character can move up to their speed*.',
        body:[
            'This movement can be broken up with other actions if desired, and a hero can use multiple actions to Move multiple times in one turn.',
            'When in **Difficult Terrain**, movement speed is halved. Moving on a climbable surface (trees, a cliffside, certain buildings, etc.) counts as Difficult Terrain.',
        ],
    },
    // meta: {
    // },
    higherLevel: '6 spaces, unless otherwise noted.',
    source: 'Core Rules p.13',
};

export default ability;
