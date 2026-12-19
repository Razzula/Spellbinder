import { Ability5e } from "../../../../../../types";

const attackOfImpossibility: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Attack of Impossibility',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Offence III)',
    description: {
        body:[
            'When a creature that you can see **stops moving**, after **leaving your reach**^:',
            '(1) You may take a Reaction to expend **Momentum** **(Movement)** equal to your distance from their melee range: to teleport there.',
            'This ignores the Disengage #action.',
            '(2) Additionally, you may expend a **Momentum** unit **#(Strike)** to make **one melee Attack** against them.',
            'The #attack deals an additional 1d4 Force damage. If 4 or more Force damage is dealt in this attack (from any sources), their Speed becomes 0 for the rest of the current turn.',
        ],
    },
    meta: {
        // range: 'limited by Movement Momentum',
        attack: 'melee weapon #attack',
        effect: 'Teleport',
    },
    higherLevel: 'this follows the rules of, and counts as, an Attack of Opportunity.',
    source: 'Homebrew: Anachronist'
};

export default attackOfImpossibility;
