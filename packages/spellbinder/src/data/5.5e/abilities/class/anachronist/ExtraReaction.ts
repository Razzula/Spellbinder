import { Ability5e } from "../../../../../types";

const extraReaction: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Extra Reaction',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist',
    description: {
        body: [
            'You may now take **two** Reactions per round, instead of only one.',
            'Each Reaction must be tied to a **different trigger**^.',
        ],
    },
    higherLevel: 'that is, as an example, if a creature provokes an Opportunity Attack, you may only use one Reaction to perform this. You may not do it twice. However, if a second creature (or the same creature, again) provokes a separate Attack of Opportunity, only then may you use the second Reaction. Likewise, if you take an incoming hit you could use Shield *or* Defelect #Attack -- but not both, unless you took a second hit afterwards.',
    source: 'Homebrew: Anachronist'
};

export default extraReaction;
