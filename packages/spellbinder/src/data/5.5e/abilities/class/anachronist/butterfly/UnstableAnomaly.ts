import { Ability5e } from "../../../../../../types";

const unstableAnomaly: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Unstable Anomaly',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Unstable I)',
    description: {
        flavour: '*Your presence in this moment is both an act of fate, and a defiance of it; chance warps around you, sending your efforts wildly astray or astonishingly precise.*',
        body:[
            'When performing a D20 Test, **before** making a roll, you may use your **Reaction** to roll with **Emphasis**^.',
        ],
    },
    higherLevel: 'roll **2** d20s, and take the value **farthest** from 10 (repeating if equidistant).',
    source: 'Homebrew: Anachronist'
};

export default unstableAnomaly;
