import { Ability5e } from "../../../../../types";

const checkpoint: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Checkpoint',
    castingTime: {
        type: 'Free',
    },
    school: 'Anachronist Temporal #Momentum',
    description: {
        body:[
            'Store your current position into a unit of **Momentum** **(Spatial)**, creating a **Checkpoint**, overwriting the oldest unit, if already full.',
            'The position expires after 3 turns.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default checkpoint;
