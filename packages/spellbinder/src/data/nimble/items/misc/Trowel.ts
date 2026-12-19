import { AbilityNimble } from "../../../../types";

/* Shovel Sometimes you need a hole dug. 3 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Trowel',
    school: 'Misc',
    description: {
        flavour: 'Sometimes you need a hole dug.',
        body:[
        ],
    },
    meta: {
        value: '3 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.37',
};

export default ability;
