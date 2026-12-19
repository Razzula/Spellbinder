import { Ability5e } from "../../../../../../types";

const retcon: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Retroactive Continuity',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Offence II)',
    description: {
        flavour: '*You rewind a #strike and let it fly again: learning from the past to make it surer.*',
        body:[
            'When you **miss** an #attack, you may use your Reaction to expend a **Momentum** **#(Strike)** to make another one, with Advantage.',
            'This counts as a separate Attack being made; but, if possible, youmust make it the same kind, on the same target.',
        ],
    },
    meta: {
        effect: '#Attack',
    },
    source: 'Homebrew: Anachronist'
};

export default retcon;
