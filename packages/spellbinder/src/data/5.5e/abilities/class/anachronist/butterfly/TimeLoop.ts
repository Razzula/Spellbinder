import { Ability5e } from "../../../../../../types";

const timeLoop: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Time Loop',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Unstable II)',
    description: {
        flavour: '*Your energy leaks out, causing someone nearby to relive a moment.*',
        body:[
            'When a creature within 30 ft takes an Action or Bonus #Action: use your Reaction to echo their moment.',
            'They **immediately repeat** the **same #action** (on the same target, if possible), and lose that #action and resource type on their next turn.',
        ],
    },
    meta: {
        range: '30 ft.',
    },
    source: 'Homebrew: Anachronist'
};

export default timeLoop;
