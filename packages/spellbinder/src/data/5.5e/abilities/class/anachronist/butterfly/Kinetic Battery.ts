import { Ability5e } from "../../../../../../types";

const kineticBattery: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Kinetic Battery',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Defence II)',
    description: {
        flavour: '*Somebody\'s hit you. Later, you can replay it onto someone else.*',
        body:[
            'You may use a **Reaction** to **reduce** incoming damage by 1d8 plus your Anachronist level.',
            '**If** this reduces the damage to **0**, you gain a **Momentum** **#(Strike)**. The stored #attack must be the most similar one you can make to the incoming one.',
        ],
    },
    meta: {
        damage: {
            type: 'reduction',
            amount: '1d8 + Anachronist',
        },
    },
    source: 'Homebrew: Anachronist'
};

export default kineticBattery;
