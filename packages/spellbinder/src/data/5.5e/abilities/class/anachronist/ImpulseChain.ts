import { Ability5e } from "../../../../../types";

const impulseChain: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Impulse Chain',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Anachronist',
    description: {
        body:[
            'When you use **two different** Momentum types on the same round (does not haveto beyour turn), you may gain one of the following effects:',
            '**(Movement & #Strike)** the #Strike Attack deals an additional 1d4 Force damage.^',
            '**(Position & #Strike)** the #Strike Attack has Advantage. ^',
            '**(Movement & Position)** you become **Heavily Obscured**^ until the **start** of your next turn.',
            'You may only use **one combo** per round.',
        ],
    },
    higherLevel: 'if the #Strike was already done _before_ the combo\'s other precondition, then next #Strike gets #bonus ^^ attackers are disadvantaged if relying on sight.',
    source: 'Homebrew: Anachronist'
};

export default impulseChain;
