import { Ability5e } from "../../../../../types";

const temporalSlip: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Temporal Slip',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Anachronist',
    description: {
        flavour: '',
        body:[
            'You can take the Dash Action or Disengage Action as a Bonus #Action, as #long as you have not used your** #Strike **or **Movement Momentum** yet this turn.',
            'You may not use this ability more than once per turn.',
        ],
    },
    source: 'Homebrew: Anachronist',
};

export default temporalSlip;
