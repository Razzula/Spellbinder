import { Ability5e } from "../../../../../types";

const movementMomentum: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Movement Momentum',
    castingTime: {
        type: 'Free',
    },
    school: 'Anachronist Temporal #Momentum',
    description: {
        body:[
            'You may expend any stored **Momentum (Movement)** to move as if your movement speed were increased by this much.',
            'You can **only** use this resource to move **if** you have already fully used your regular movement speed this turn.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default movementMomentum;
