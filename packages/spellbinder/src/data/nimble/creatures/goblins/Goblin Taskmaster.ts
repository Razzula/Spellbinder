import { AbilityNimble } from "../../../../types";

/* Goblin Taskmaster Lvl 2, small
Meat Shield. Can force other goblins to Interpose for him.
• Stab. 1d6+2 (or Shoot, Range 8). Then:
• Get in here! Call a goblin minion to the fight.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Goblin Taskmaster',
    school: 'Goblins',
    level: '2',
    description: {
        flavour: '**Small.**',
        body:[
            '**Haha, Missed Me!** Whenever an attack misses you, deal 1 Psychic damage in return.',
            '**Meat #Shield.** Can #force other goblins to Interpose for him.',
            '**Stab.** 1d6 +2 (or **Shoot**, Range 8). Then:',
            '**Get in here!** Call a *Goblin Minion* to the fight.',
        ],
    },
    meta: {
        hp: '30',
        armour: 'M',
        // save: '',
        // speed: '6',
        // bloodied: '',
        // laststand: '',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.34',
};

export default ability;
