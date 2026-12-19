import { AbilityNimble } from "../../../../../../types";

/* Aura of Zeal. Whenever you roll Judgment Dice, roll 1 more. Gain an aura with a Reach of
4. Your Radiant Judgment also triggers when an ally within your aura is attacked while you
have no Judgment Dice.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Aura of Zeal',
    castingTime: {
        type: 'Response',
    },  
    school: 'Oathsworn Oath of Vengeance 3',
    description: {
        // flavour: '**',
        body:[
            'Whenever you roll **Judgment Dice**, roll **1** more.',
            'Gain an **aura** with a Reach of 4; your **Radiant Judgment** also triggers if an ally within your aura is attacked while you have no Judgment Dice.',
        ],
    },
    meta: {
        reach: '4',
        effect: 'Radiant Judgment',
    },
    higherLevel: '',
    source: 'Heroes p.41',
};

export default ability;
