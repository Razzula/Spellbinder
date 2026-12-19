import { Ability5e } from "../../../../../../types";

const tacticalBlink: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Tactical Blink',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Defence I)',
    description: {
        flavour: '*Your enemy appraoches. One second you are in one place, and then in... that same second... you are not.*',
        body:[
            'When a creature enters melee range, you may take a Reaction and expend **Momentum** **(Movement)** of **up to** 15 ft to teleport that far in **any direction**, **without** provoking Opportunity Attacks.',
        ],
    },
    meta: {
        range: '15 ft.',
        effect: 'Teleportation',
    },
    source: 'Homebrew: Anachronist'
};

export default tacticalBlink;
