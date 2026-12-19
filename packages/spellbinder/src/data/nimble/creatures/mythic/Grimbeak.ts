import { AbilityNimble } from "../../../../types";

/* Level 3 Solo Large Owlbear
Grimbeak, the Unyielding
Brutal. Treat the highest die rolled as the Primary Die. On crit: knock Prone.
100 M STR+
BLOODIED: At 50 HP, Savage
Screech recharges.
LAST STAND: Grimbeak is dying!
30 more damage and she dies.
Until then, her Attacks use d10s
instead of d6s.
ACTIONS: After each hero’s turn, choose one:
• Savage Screech. (1 use) All enemies within
reach 12 suffer 2d6 damage (ignoring armor).
DC 11 WIL save or become Frightened for 1 round.
• Rend & Tear. Attack for 2d6+10 damage.
• Beak. Move 8. Attack for 2d6 damage.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Grimbeak',
    subname: 'the Unyielding',
    school: 'Legendary ',
    level: '3 SOLO',
    description: {
        flavour: '**Large Owlbear.** After each hero’s turn, choose one action.',
        body:[
            '**Brutal.** Treat the highest #die rolled as the Primary #Die. (Crit) Knock Prone.',
            '**Savage Screech.** (Action, 1 use) All enemies within Reach 12 suffer 2d6 damage (ignoring armour). DC 11 WIL save or become Frightened for 1 round.',
            '**Rend & Tear.** (Action) Attack for 2d6  +10 damage.',
            '**Beak.** (Action) Attack for 2d6 damage.',
        ],
    },
    meta: {
        hp: '100',
        armour: 'M',
        save: 'STR+',
        // speed: '6',
        bloodied: 'At **50 HP**, *Savage Screech* recharges.',
        laststand: '**30** more damage and she dies! Until then, her Attacks use d10s instead of d6s.',
    },
    higherLevel: '',
    source: 'Game Master\'s Guide p.46',
};

export default ability;
