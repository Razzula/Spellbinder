import { Ability5e } from "../../../../../types";

const nimbleEscape: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Nimble Escape',
    castingTime: {
        type: 'Bonus Action',
    },
    school: 'Goblin',
    description: {
        body:[
            'You can take the Disengage or Hide Action as a Bonus #Action on each of your turns.',
        ],
    },
    source: 'Mordenkainen Presents: Monsters of the Multiverse, pg. 20 ',
};

export default nimbleEscape;
