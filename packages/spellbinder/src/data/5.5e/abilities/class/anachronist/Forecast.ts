import { Ability5e } from "../../../../../types";

const forecast: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Forecast',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Anachronist',
    description: {
        flavour: 'You have not only seen the future, but you have lived it.',
        body:[
            'As a Bonus #Action, you may target a creature. That creature must then declare what Action it will do on its next turn.',
            'On that creature\'s turn, it must do what it said, to the best of its ability, **else** it will have Disadvantage for its Action (if possible).',
            'You may use this ability a number of times equal to your Proficiency #Bonus per Long Rest. A Short rest will restore half.',
            'You may only use this ability once per round.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default forecast;
