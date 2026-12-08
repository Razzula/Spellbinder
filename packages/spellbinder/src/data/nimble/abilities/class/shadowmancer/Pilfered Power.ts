import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Pilfered Power',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Shadowmancer 2',
    description: {
        flavour: '*You may steal power from your patron to cast tiered spells.*',
        body: [
            'Cast a spell at the highest tier you have unlocked.',
            'You can do this DEX times before your patron takes notice. Each time you exceed this limit, your patron damages you for half your max HP as recompense...',
            'This limit resets when you commune with your patron during a Safe Rest.',
        ],
    },
    meta: {
        cooldown: 'DEX/Safe Rest',
    },
    // higherLevel: '',
    source: 'Heroes p.44',
};

export default ability;
