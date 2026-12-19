import { AbilityNimble } from "../../../../types";

/* Instrument Drums, Horn, Lyre, Flute, etc. 5–50 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Instrument',
    school: 'Misc',
    description: {
        flavour: 'Make some noise!',
        body:[
            'Drums, Horn, Lyre, Flute, etc.'
        ],
    },
    meta: {
        value: '5-50 gp',
    },
    higherLevel: '',
    source: 'Core Rules p.37',
};

export default ability;
