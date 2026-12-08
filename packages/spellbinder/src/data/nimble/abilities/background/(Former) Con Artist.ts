import { AbilityNimble } from "../../../../types";

/* (Former) Con Artist. You can forge most docu-
ments or mimic voices flawlessly. You have a crim-
inal contact in most major cities. However, your
reputation often precedes you—until you prove
yourself to be trustworthy.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: '(Former) Con Artist',
    school: 'Background',
    description: {
        // flavour: '*W*',
        body:[
            'You can forge most documents or mimic voices flawlessly.',
            'You have a criminal contact in most major cities. However, your reputation often precedes you — until you prove yourself to be trustworthy.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.29',
};

export default ability;
