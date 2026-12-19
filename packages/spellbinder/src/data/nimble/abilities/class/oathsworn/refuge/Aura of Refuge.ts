import { AbilityNimble } from "../../../../../../types";

    /* Aura of Refuge. Your shields gain +WIL armor and count as your spellcasting focus. Gain
    an aura with a Reach of 4; you can Interpose for an ally anywhere within your aura.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Aura of Refuge',
    castingTime: {
        type: 'Passive',
    },  
    school: 'Oathsworn Oath of Refuge 3',
    description: {
        // flavour: '**',
        body:[
            'Your **#shields** gain +WIL armour and count as your **spellcasting focus**.',
            'Gain an **aura** with a Reach of 4; you can **Interpose** for an ally anywhere within your aura.',
        ],
    },
    meta: {
        reach: '4',
        effect: 'Armour, Interpose',
        damage: { amount: '+WIL', type: '', },
    },
    higherLevel: '',
    source: 'Heroes p.41',
};

export default ability;
