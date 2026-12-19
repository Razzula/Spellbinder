import { AbilityNimble } from "../../../../../../types";

/* Swiftshift.
When you roll Initiative, you may Beastshift or move for free. While transformed, you may shift between different Direbeast forms for free (and as a reaction by spending 1 mana); however, Beastshifting for free does not grant any temp HP. 
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Swiftshift',
    castingTime: {
        type: 'Free Reaction',
    },
    school: 'Stormshifter #Circle of Fang & Claw 3',
    description: {
        // flavour: 'You take the shape of a beast, shedding your mortal form.',
        body: [
            'When you roll **Initiative**, you may **Beastshift or move** for free.',
            'While transformed, you may shift **between** different Direbeast forms for free (and as a reaction by spending 1 manna).',
            'However, Beastshifting for free does **not** grant any temp HP.',
        ],
    },
    meta: {
        effect: 'Beastshift',
    },
    higherLevel: '',
    source: 'Heroes p.65',
};

export default ability;
