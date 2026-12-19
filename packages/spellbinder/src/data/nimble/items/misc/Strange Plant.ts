import { AbilityNimble } from "../../../../types";

/* Strange Plant Who knows? 5 sp
*/

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Strange Plant',
    school: 'Misc',
    description: {
        flavour: 'Who knows what it does?',
        body:[
        ],
    },
    meta: {
        value: '5 sp',
    },
    higherLevel: '',
    source: 'Core Rules p.37',
};

export default ability;
