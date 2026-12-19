import { AbilityNimble } from "../../../../../types";

/* Lay on Hands.
Gain a magical pool of healing power equal to 5×LVL, recharges on a Safe Rest. Action: Touch a target and spend any amount of remaining healing power to restore that many HP.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Lay on Hands',
    castingTime: {
        type: 'Action',
    },  
    school: 'Oathsworn 1',
    description: {
        flavour: '*Gain a magical pool of healing power equal to 5×LVL, which recharges on a Safe Rest.*',
        body:[
            'Touch a target and spend any amount of your remaining healing power to restore that many HP.',
        ],
    },
    meta: {
        cooldown: '5×LVL / Safe Rest',
        damage: { amount: '≤5×LVL', type: 'Healing' },
        resource: 'Healing power',
    },
    higherLevel: '',
    source: 'Heroes p.38',
};

export default ability;
