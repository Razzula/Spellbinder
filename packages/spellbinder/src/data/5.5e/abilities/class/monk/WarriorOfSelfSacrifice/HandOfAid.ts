import { Ability5e } from "../../../../../../types";

const handOfAid: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Hand of Aid',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Monk Warrior of Self-Sacrifice',
    description: {
        // flavour: 'Your practice of martial arts gives you mastery over the speed and precision of your unarmed combat style.',
        body:[
            'When making an Unarmed Strike against a creature other than yourself, as a Magic #action, you can expend 1 Focus Point to restore a number of Hit Points equal to a roll of your Martial Arts die (1d6^) plus your Wisdom modifier, to the target.',
            'When you use your Flurry of Blows, you can replace one of the Unarmed Strikes with a use of this feature without expending a Focus Point for the healing.',
            'You may only use this feature **once** per turn.',
        ],
    },
    meta: {
        range: 'Touch',
        effect: 'Healing',
        damage: {
            type: 'HP',
            amount: '1 Martial Arts Die + Wisdom modifier',
        },
    },
    source: '???',
    higherLevel: '1d8 from Monk level 5; 1d10 from Monk level 11; 1d12 from Monk level 17',
};

export default handOfAid;
