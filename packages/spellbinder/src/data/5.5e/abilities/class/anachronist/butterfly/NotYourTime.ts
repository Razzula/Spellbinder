import { Ability5e } from "../../../../../../types";

const notYourTime: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Not Your Time',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Defence III)',
    description: {
        // flavour: '',
        body:[
            'When a creature you can see targets a **friendly Creature** within 30 feet with an Attack or harmful ability, you may use your Reaction to **taunt** fate itself: they must redirect the #attack **to you** instead.',
            'You must be conscious and not incapacitated.',
            'They must obey, if you are a valid target and within range. If they cannot, the attack is made on the original target, but with Disadvantage and the below effects.',
            'You gain Resistance to any damage taken from the redirected effect.',
        ],
    },
    meta: {
        range: '30 ft.',
    },
    source: 'Homebrew: Anachronist'
};

export default notYourTime;
