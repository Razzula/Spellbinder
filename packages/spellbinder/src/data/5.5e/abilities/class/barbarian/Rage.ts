import { Ability5e } from "../../../../../types";

const rage: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Rage',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Barbarian',
    description: {
        body:[
            '*With a primal Barbarian Rage, you are imbued with an extraordinary might and resilience.*^ Gain:',
            '- **Resistance** to Bludgeoning, Piercing, Slashing.',
            '- Extra damage^^ with Strength-based attacks.',
            '- **Advantage** on **Strength** checks and saves.',
            '- Cannot cast or concentrate on spells.',
            'Rage lasts until end of next turn; extended by attacking, forcing saves, or expending a Bonus #Action (for a maximum of 10 minutes).',
            'Ends instantly if Incapacitated or wearing Heavy armour.',
            'Regain 1 use on Short Rest, all** on Long Rest.',
        ],
    },
    source: 'Player\'s Handbook (2024), pg. 51',
    higherLevel: 'cannot be wearing heavy armour; ^^ see the Barbarian Features table',
};

export default rage;
