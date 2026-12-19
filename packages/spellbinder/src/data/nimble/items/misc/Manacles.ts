import { AbilityNimble } from "../../../../types";

/* Manacles For when someone has been bad. 3 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Manacles',
    school: 'Misc',
    description: {
        flavour: 'For when someone has been bad.',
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
