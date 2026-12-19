import { Ability5e } from "../../../../../types";

const flurryOfBlows: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Flurry of Blows',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Monk \'s #Focus',
    description: {
        flavour: '',
        body:[
            'You can expend 1 Focus to make **two** Unarmed Strikes.',
        ],
    },
    source: 'Player\'s Handbook (2024), pg. ???',
};

export default flurryOfBlows;
