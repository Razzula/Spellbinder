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
        // flavour: '*A great way to include creativity and role-playing in combat.*',
        body:[
            'Choose one of the following and then make a DC 12 skill^ check to:',
            '**Ask a Question.** About a weakness, ability, or immediate plans of enemies, the environment, story, etc.',
            '**Create an Opening.** Increase the next Primary #Die Roll against a target by 1 this round.',
            '**Anticipate Danger.** Reduce all Primary #Dice rolled against you by 1 this round.',
        ],
    },
    meta: {
        cooldown: '1/encounter, per skill^.',
    },
    higherLevel: [
        '**Which #Skill To Use?** Whatever skill you use must make sense based on the circumstances.',
        '**Monsters Are Smart!** You cannot assess using the same skill more than once in a single encounter, as your foes adapt to your tactics. You’ll need to stay creative!'
    ].join('\n'),
    source: 'Core Rules p.13',
};

export default ability;
