import { AbilityNimble } from "../../../../../types";

/* Beastshift.
Action: You can transform into a harmless beast (squirrel, pigeon, etc.).
While transformed, you can speak with animals.
This form lasts until you drop to 0 HP, cast a spell, or if you end it on your turn for free.
You have DEX Beastshift charges; they reset on a Safe Rest.

Direbeast Form.
You can Beastshift into a Fearsome Beast.

Direbeast Form (2).
You can Beastshift into a Beast of the Pack.

Direbeast Form (3).
You can Beastshift into a Beast of Nightmares.

Expert Shifter.
Gain 1 additional use of Beastshift per Safe Rest.

Expert Shifter (2).
Gain 1 additional use of Beastshift per Safe Rest.

Expert Shifter (3).
Gain 1 additional use of Beastshift per Safe Rest.
*/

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

    type: 'ability',
    name: 'Beastshift',
    castingTime: {
        type: 'Action',
    },
    school: 'Stormshifter 1',
    description: {
        flavour: 'You take the shape of a beast, shedding your mortal form.',
        body: [
            'Transform into a harmless^ Beast (such as a squirrel or pigeon). You can speak with animals while transformed.',
            'Your transformation ends if you drop to 0 HP^^, cast a spell, or end it on your turn (Free Action).',
            'You have **DEX^^ Beastshift charges**, which reset on a Safe Rest.',
        ],
    },
    meta: {
        cooldown: 'DEX/Safe Rest^^^',
        resource: 'Beastshift charges',
    },
    higherLevel: [
        'You can shift into a **Fearsome Beast** at level 2,',
        'a **Beast of the Pack** at level 3,',
        'and a **Beast of Nightmares** at level 5.',
        '^^ Whenever you shapeshift into a **Tiny beast**, attacks against you are made with disadvantage, but ANY damage ends that shapeshift form.',
        '^^^ At levels 6, 9, and 12, gain 1 additional Beastshift charge.',
    ].join(' '),
    source: 'Heroes p.62',
};

export default ability;
