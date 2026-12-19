import { Ability5e } from "../../../../../types";

const luck: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Luck',
    castingTime: {
        type: 'Response',
    },
    school: 'Halfling',
    description: {
        body:[
            'When you roll a **1** on the d20 of a **#D20 Test**, you can **reroll** the die, and you must use the new roll.',
        ],
    },
    source: 'Player\'s Handbook (2024), pg. 193',
};

export default luck;
