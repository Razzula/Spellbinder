import { Ability5e } from "../../../../../../types";

const coinToss: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Schrödinger\'s Coin Toss',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Unstable III)',
    description: {
        flavour: '*If, at first, you don\'t succeed -- or even if you do -- risk it all on a coin toss.*',
        body:[
            'When you roll an extreme^ value for a D20 Test, you may use your Reaction to roll a second d20:',
            '^**Nat 1**: re-rolling a 1-10 causes the initial roll to be a critical failure at the DM’s discretion *(damage to self, break or drop a weapon, etc.)*.',
            '^**Nat 20**: re-rolling an 11-20 causes the initial roll to become a critical success *(triple damage crit, etc.)*.',
            'Otherwise, use the **second value** for the Test.'
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default coinToss;
