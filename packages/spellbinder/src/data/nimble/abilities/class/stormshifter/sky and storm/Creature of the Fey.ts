import { AbilityNimble } from "../../../../../../types";

/* Swiftshift.
When you roll Initiative, you may Beastshift or move for free. While transformed, you may shift between different Direbeast forms for free (and as a reaction by spending 1 mana); however, Beastshifting for free does not grant any temp HP. 
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Creature of the Fey',
    castingTime: {
        type: 'Passive',
    },
    school: 'Stormshifter #Circle of Sky & Storm',
    description: {
        // flavour: 'You take the shape of a beast, shedding your mortal form.',
        body: [
            'You may cast spells while Beastshifted.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Heroes p.65',
};

export default ability;
