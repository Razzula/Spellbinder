import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'One With the Ancients',
    castingTime: {
        type: 'Action',
    },  
    school: 'Berserker 2',
    description: {
        // flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'When faced with a decision about which direction or course of #action to take, you can call upon your ancestors to guide you toward the **most dangerous or challenging** path.',
        ],
    },
    meta: {
        cooldown: '1/Safe Rest',
    },
    // higherLevel: '',
    source: 'Heroes p.8',
};

export default ability;
