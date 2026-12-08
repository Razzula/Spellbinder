import { AbilityNimble } from "../../../../types";

/* Taste for the Finer Things. You always have
up-to-date knowledge of the customs and dress
of the upper classes and may even know many of
their secrets. Advantage on Influence checks with
the upper class
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Taste for the Finer Things',
    school: 'Background',
    description: {
        // flavour: '',
        body:[
            'You always have up-to-date knowledge of the customs and dress of the upper classes and may even know many of their secrets.',
            'Advantage on Influence checks with the upper class',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.28',
};

export default ability;
