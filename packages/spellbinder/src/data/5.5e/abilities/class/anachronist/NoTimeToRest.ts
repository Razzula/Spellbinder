import { Ability5e } from "../../../../../types";

const noTimeToRest: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'No Time to Rest',
    castingTime: {
        type: 'Response',
    },
    school: 'Anachronist',
    description: {
        body:[
            'When leaving combat, you may heal 1d4 for each stored Momentum unit.',
            'This includes **1 #Strike** (even if a Bonus #Action) and **x ft. of Movement** (where x is your standard movement speed), each as **1 unit**.',
            'This expends the used Momentum.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default noTimeToRest;
