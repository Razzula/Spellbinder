import { Ability5e } from "../../../../../types";

const furyOfTheSmall: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Fury of the Small',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Goblin',
    description: {
        body:[
            'When you **damage** a creature with an Attack or Spell and the creature\'s **size** is **larger** than yours, you may choose to deal extra damage to the creature.',
            'The extra damage equals your Proficiency #Bonus.',
            'You can use this trait a number of times equal to your Proficiency #Bonus, regaining all expended uses when you finish a Long Rest.',
            'You can use it no more than once per turn.',
        ],
    },
    meta: {
        effect: 'extra damage',
    },
    source: 'Mordenkainen Presents: Monsters of the Multiverse, pg. 20 ',
};

export default furyOfTheSmall;
