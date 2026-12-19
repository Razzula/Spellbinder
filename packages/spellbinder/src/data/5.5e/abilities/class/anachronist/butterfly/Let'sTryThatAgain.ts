import { Ability5e } from "../../../../../../types";

const letsTryThatAgain: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Let\'s Try That Again',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Support I)',
    description: {
        flavour: '*An ally falters. You reach through the weave of time itself, nudging fate into a second chance — though not its direction.*',
        body:[
            'When a **friendly creature** within 30 ft **makes** an #attack roll, saving throw, **or is targeted** by an #attack or effect in combat, after seeing the result, you may use your Reaction to #force a **reroll**.',
            'The second result **must** be accepted, even if worse.',
        ],
    },
    meta: {
        range: '30 ft.',
    },
    source: 'Homebrew: Anachronist'
};

export default letsTryThatAgain;
