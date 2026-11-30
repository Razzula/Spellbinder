import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Assess',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        flavour: '*A great way to include creativity and role-playing in combat.*',
        body:[
            'Choose one of the following and then make a DC 12 skill check to:',
            '**Ask a Question.** About a weakness, ability, or immediate plans of enemies, the environment, story, etc.',
            '**Create an Opening.** Increase the next Primary #Die Roll against a target by 1 this round.',
            '**Anticipate Danger.** Reduce all Primary #Dice rolled against you by 1 this round.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.13',
};

export default ability;
