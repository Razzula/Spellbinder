import { Ability5e } from "../../../../../types";

const extraExtraReaction: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Extra Extra Reaction',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist',
    description: {
        body: [
            'You may now take **three** Reactions per round.',
            'Each Reaction must be tied to a **different trigger**^.',
        ],
    },
    higherLevel: 'refer to Anachronist **Extra #Reaction**.',
    source: 'Homebrew: Anachronist'
};

export default extraExtraReaction;
