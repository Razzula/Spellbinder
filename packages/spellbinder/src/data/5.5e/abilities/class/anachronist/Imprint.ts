import { Ability5e } from "../../../../../types";

const imprint: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Imprint',
    castingTime: {
        type: 'Response',
    },
    school: 'Anachronist',
    description: {
        body:[
            'When a creature targets you with an Attack or harmful ability, you may store an **Imprint** of that Action.',
            'You can store a number of imprints equal to half your Proficiency #Bonus (rounded down); however, you can store no more than two imprints of the same #attack.',
            'Each Imprint expires after 1 minute from storage.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default imprint;
