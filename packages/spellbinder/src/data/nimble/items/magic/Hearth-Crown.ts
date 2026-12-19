import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Hearth-Crown',
    school: '#Magic Item',
    description: {
        flavour: 'An ancient bronze circlet, worn smooth with age; bearing the names of generations past.',
        body: [
            '**Kindred\'s Warning.** The circlet grows warm when goblins draw near. Only its wearer can feel the warmth.',
        ],
    },
    meta: {
        value: '1 gp',
    },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
