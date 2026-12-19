import { Ability5e } from "../../../../types";

const bolsteringPerformance: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Bolstering Performance',
    castingTime: {
        type: 'Response',
    },
    school: 'General Feat',
    description: {
        body:[
            'When you finish a Short or Long Rest, you can give an **inspiring performance**: a speech, song, or dance.',
            'When you do so, choose **up to six allies** (which can include yourself) within 30 feet of yourself who witness the performance.',
            'The chosen creatures each gain **Temporary Hit Points** equal to your **character level** plus the modifier of the ability you increased with this feat^.',
        ],
    },
    meta: {
        range: '30 ft.',
        area: 'up to 6 allies',
        damage: {
            type: 'Temp HP',
            amount: 'char. level + ability^ mod',
        },
    },
    higherLevel: 'requires Wisdom *or* Charisma **13** or higher.',
    source: 'Free Rules (2024), pg. 200',
};

export default bolsteringPerformance;
