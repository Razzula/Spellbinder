import { Ability5e } from "../../../../../../types";

const waitASecond: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Wait a* Second',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Support II)',
    description: {
        flavour: '*Pause a moment. Hold it in time. This need not happen... yet.*',
        body:[
            'When a **friendly creature** (that is not yourself) within 30 ft **takes damage**, you may use your Reaction to **delay** that damage until the **end of their next turn**.',
        ],
    },
    meta: {
        range: '30 ft.',
    },
    higherLevel: '*(actually six seconds)*',
    source: 'Homebrew: Anachronist'
};

export default waitASecond;
