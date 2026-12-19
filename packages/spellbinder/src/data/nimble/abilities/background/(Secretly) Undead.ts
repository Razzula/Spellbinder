import { AbilityNimble } from "../../../../types";

/* (Secretly) Undead. Unnatural Resilience: You
are immune to disease and do not need to eat,
drink, or breathe. Children, animals, and Celes-
tials are uneasy in your presence; many will be
horrified to discover your true nature.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: '(Secretly) Undead',
    school: 'Background',
    description: {
        // flavour: '*W*',
        body:[
            '**Unnatural Resilience.** You are immune to disease and do not need to eat, drink, or breathe.',
            'Children, animals, and Celestials are uneasy in your presence; many #will be horrified to discover your true nature...',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.29',
};

export default ability;
