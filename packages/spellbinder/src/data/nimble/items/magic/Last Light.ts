import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,

    type: 'item',
    name: 'Last Light',
    school: '#Magic Item',
    castingTime: {
        type: 'Free Action',
    },
    description: {
        flavour: 'A ring having recently held a remnant of Radiance.',
        body: [
            '**Afterglow.** Reveals something concealed, disguised, or illusory in the immediate surroundings.',
        ],
    },
    meta: {
        cooldown: '1/Safe Rest',
        value: 'The fate of the world...',
    },
    higherLevel: '',
    source: 'Homebrew: The Last Vigil',
};

export default ability;
