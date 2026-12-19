import { AbilityNimble } from "../../../../../types";

/*
Beastshift Forms
Direbeast forms available to Beastshift into.

Fearsome Beast.
(Large) Transform into any Large beast. Gain DEX+LVL temp HP (until Beastshift ends), the Gore attack, and Fearsome. Gore: Action: 1d6+LVL damage, On a hit: Gain LVL temp HP. Fearsome: Whenever you Interpose or Defend, you may spend 1 mana to force them to reroll the attack.

Beast of the Pack.
(Medium) Transform into a Medium beast. Gain +DEX speed, Supercharge, and the Thunderfang attack. Thunderfang: Action: 1d4+LVL piercing damage. Cumulative +1d4 lightning damage on crit or kill. Supercharge: Spend up to WIL mana for +1d8 lightning damage per mana spent on next Thunderfang (you take this damage on a miss).

Beast of Nightmares.
(Tiny) Transform into any Tiny beast or insect. Sting: (1/round) Action: Reach 0. 1d4 piercing + 3×LVL acid damage (ignoring armor), On a crit: 4×LVL damage. Silent But Deadly: Speed 2. You cannot Defend or Interpose. Attackers cannot target you until you become conspicuous.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'monster',
    name: 'Fearsome Beast',
    school: 'Direbeast Form (Stormshifter 2)',
    description: {
        flavour: 'Transform into any **Large** beast.',
        body: [
            'Gain DEX+LVL temp HP (until Beastshift ends).',
            '**Gore.** (Action) 1d6 +LVL damage. On a hit: Gain LVL temp HP.',
            '**Fearsome.** Whenever you Interpose or Defend, you may spend 1 manna to #force them to reroll the attack.',
        ],
    },
    meta: {
        hp: 'DEX+LVL',
    },
    higherLevel: '',
    source: 'Heroes p.64',
};



export default ability;
