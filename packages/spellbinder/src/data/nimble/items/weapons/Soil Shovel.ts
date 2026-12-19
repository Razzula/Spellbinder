import { AbilityNimble } from "../../../../types";

/* Club/Mace 1d6+STR Bludgeoning 2 gp
Longsword 1d8+STR Slashing 2-handed (1-handed: Req. 2 STR) 60 gp
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'item',
    name: '“Soil” Shovel',
    school: 'Weapon',
    description: {
        flavour: 'For when they need someone to do their dirty work.',
        body:[
            '1d6 +STR Bludgeoning.',
        ],
    },
    meta: {
        range: 'Melee',
        damage: {
            type: 'Bludgeoning', amount: '1d6 +STR',
        },
        properties: ['Two-Handed', 'One-Handed^'],
        value: '0 gp...',
    },
    higherLevel: 'Can be held in a single hand, but must be wielded in 2 hands to attack unless you have at least 2 STR, in which case it can be wielded with 1 hand.',
    source: 'Homebrew',
};

export default ability;
