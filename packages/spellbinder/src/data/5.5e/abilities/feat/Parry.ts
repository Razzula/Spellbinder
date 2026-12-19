import { Ability5e } from "../../../../types";

const parry: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Parry',
    castingTime: {
        type: 'Reaction',
    },
    school: 'General Feat',
    description: {
        body:[
            'If you\'re holding a **Finesse** weapon^ and another creature hits you with a **melee** Attack, you can take a Reaction to add your Proficiency #Bonus to your Armor Class, potentially causing the #attack to miss you.',
            'You gain this #bonus to your AC against all incoming melee #attacks until the start of your next turn.',
        ],
    },
    meta: {
        effect: 'AC #Bonus',
    },
    higherLevel: 'requires Dexterity **13** or higher.',
    source: 'Free Rules (2024), pg. 200',
};

export default parry;
