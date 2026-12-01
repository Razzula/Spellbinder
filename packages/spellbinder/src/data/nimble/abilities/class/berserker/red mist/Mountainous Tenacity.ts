import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Blood Frenzy',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Berserker Path of the Red Mist',
    description: {
        // flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'While Raging, whenever you crit or kill an enemy, change 1 Fury Die to the maximum.',
        ],
    },
    // meta: {
    // },
    // higherLevel: '',
    source: 'Heroes p.11',
};

export default ability;
