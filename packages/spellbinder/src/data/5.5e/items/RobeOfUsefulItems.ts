import { Ability5e } from "../../../types";

const robeOfUsefulItems: Ability5e = {
    system: 'dnd5.5e',

    type: 'item',
    name: 'Robe of Useful Items',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        flavour: 'This robe has cloth patches of various shapes and colors covering it.',
        body:[
            'While wearing the robe, you can take a Magic Action to detach one of the patches, causing it to become the object or creature it represents.',
            'The robe has a predefined list of twelve patches.^',
            'In addition, the robe has 4d4 other patches, chosen by the DM (or rolled as described in the item\'s table).',
            'Once the last patch is removed, the robe becomes an ordinary garment.',
        ],
    },
    higherLevel: 'two of each: Bullseye Lantern (filled and lit), Dagger, Mirror, Pole, Rope (coiled), Sack.',
    source: 'Dungeon Master\'s Guide (2024), pg. 298',
};

export default robeOfUsefulItems;
