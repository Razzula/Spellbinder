import { AbilityNimble } from "../../../../types";

/* Staff 1d8+STR Bludgeoning 2-handed 8 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: 'Staff',
    school: 'Weapon',
    description: {
        // flavour: '',
        body:[
            '1d8 +STR Bludgeoning.',
        ],
    },
    meta: {
        range: 'Melee',
        damage: {
            type: 'Bludgeoning', amount: '1d8 +STR',
        },
        properties: ['Two-Handed^'],
        value: '8 gp',
    },
    higherLevel: 'Can be held in a single hand, but must be wielded in 2 hands to attack with it.',
    source: 'Core Rules p.35',
};

export default ability;
