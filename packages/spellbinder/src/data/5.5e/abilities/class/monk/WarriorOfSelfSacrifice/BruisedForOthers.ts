import { Ability5e } from "../../../../../../types";

const bruisedForOthers: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Bruised for Others',
    castingTime: {
        type: 'Response',
    },
    school: 'Monk Warrior of Self-Sacrifice',
    description: {
        flavour: 'Your endurance strengthens you as you fight to protect others.',
        body:[
            'When you expend a Focus Point, you can also gain Temporary Hit Points equal to your Wisdom modifier (minimum of 1 Temporary Hit Point).',
            'While you are Bloodied, you can gain twice that amount instead.',
        ],
    },
    meta: {
        effect: '+ WIS modifier (Temp HP)',
    },
    source: '???',
};

export default bruisedForOthers;
