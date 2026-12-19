import { AbilityNimble } from "../../../../types";

/* Mirror For medusas AND spinach teeth. 4 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Mirror',
    school: 'Misc',
    description: {
        flavour: 'For medusas AND spinach teeth.',
        body:[
        ],
    },
    meta: {
        value: '4 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.37',
};

export default ability;
