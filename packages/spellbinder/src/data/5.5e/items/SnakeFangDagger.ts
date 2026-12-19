import { Ability5e } from "../../../types";

const snakeFangDagger: Ability5e = {
    system: 'dnd5.5e',

    type: 'item',
    name: 'Snake Fang Dagger',
    castingTime: {
        type: 'Rider Effect',
    },
    school: '',
    description: {
        flavour: 'A Dagger crafted from the fangs of a Snake.',
        body:[
            'Once per Long Rest the dagger can do an extra 1d8 poison damage on top of its base damage.',
        ],
    },
    meta: {
        damage: {
            amount: '1d8',
            type: 'Poison',
        },
    },
    source: '???',
};

export default snakeFangDagger;
