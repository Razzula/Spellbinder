import { Ability5e } from "../../../types";

const ringOfHealing: Ability5e = {
    system: 'dnd5.5e',

    type: 'item',
    name: 'Ring of Healing',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        // flavour: 'A Ring.',
        body:[
            'Allows the wearer to cast **Cure Wounds** once per day.',
        ],
    },
    components: {
        attunement: true,
    },
    source: '???',
};

export default ringOfHealing;
