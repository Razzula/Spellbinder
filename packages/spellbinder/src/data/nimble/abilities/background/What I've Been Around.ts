import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'What? I’ve Been Around',
    castingTime: {
        type: 'Free Action',
    },
    school: 'Background',
    description: {
        flavour: '*You happen to know JUST the person who has the information you’re looking for, or could get you out of a jam, and…*',
        body:[
            'Roll 1d20:',
            '**1–5**. They want you **DEAD**.',
            '**6–12**. You owe them money.',
            '**13–19**. They can be convinced to #help you.',
            '**20**. They are your biggest fan/are madly in love with you.',
        ],
    },
    meta: {
        cooldown: '1/per location (or at the GM’s discretion)',
    },
    higherLevel: '',
    source: 'Core Rules p.28',
};

export default ability;
