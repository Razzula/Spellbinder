import { Ability5e } from "../../../../../types";

const echoStep: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Echo Step',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Anachronist',
    description: {
        body:[
            'As a Bonus #Action, you may expend a stored unit of **Momentum** **(Spatial)** to teleport to the location of your **Checkpoint**.',
            'You may do this a number of times equal to your Proficiency #Bonus per Short Rest.',
            'This does not provoke Opportunity Attacks.',
        ],
    },
    meta: {
        range: '30 ft.',
    },
    higherLevel: 'from Anachronist level 5, refer to **Hot Reload**.',
    source: 'Homebrew: Anachronist'
};

export default echoStep;
