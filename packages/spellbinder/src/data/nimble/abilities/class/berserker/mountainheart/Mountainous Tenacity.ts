import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Mountainous Tenacity',
    castingTime: {
        type: 'Response',
    },  
    school: 'Berserker Path of the Mountainheart 3',
    description: {
        // flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'Whenever you expend your Hit Dice to recover HP, for every 10 HP you would recover, you may heal 1 Wound instead.',
        ],
    },
    meta: {
        target: 'Self',
        effect: 'Heal Wounds',
    },
    // higherLevel: '',
    source: 'Heroes p.11',
};

export default ability;
