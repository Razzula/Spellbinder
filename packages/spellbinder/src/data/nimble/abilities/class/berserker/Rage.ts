import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Rage',
    castingTime: {
        type: 'Action',
    },  
    school: 'Berserker 1',
    description: {
        flavour: '*Once a #Berserker has begun to fight, he only grows stronger, fueled by battle-lust and an unending Rage.*',
        body:[
            'Roll a **Fury Die** (1d4) and set it aside (max of KEY Fury Dice)^. Add it to every STR attack you make^^.',
            'Your Rage ends if you leave combat, drop to 0 HP, or go 1 round without attacking or Raging. All Fury Dice are lost when #Rage ends.',
        ],
    },
    meta: {
        cooldown: '1/turn',
        value: '1d4',
    },
    higherLevel: 'If you are already at your max, roll as normal and decide which ones to keep. ^^ Fury Dice are **#dice** when calculating damage for monster armour.',
    source: 'Heroes p.8',
};

export default ability;
