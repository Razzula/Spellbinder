import { Ability5e } from "../../../../../types";

const perfectFocus: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Perfect Focus',
    castingTime: {
        type: 'Response',
    },
    school: 'Monk',
    description: {
            body:[
            'When rolling **Initiative**, if you don\'t use **Uncanny Metabolism**, you regain expended Focus Points until you have 4 if you have 3 or fewer.',
        ],
    },
    source: 'Player\'s Handbook (2024), pg. ???',
};

export default perfectFocus;
