import { AbilityNimble } from "../../../../types";

/* Blustery Gale Tier 1, 2 Actions, Single Target
Range: 12. Damage: 3d4 bludgeoning, advantage
against flying, Small, or Tiny targets. On a hit: Move a
Med target 2 spaces away; Small/Tiny twice as far;
Large half as far (round down). For each die you
would roll due to forced movement from this spell,
deal +5 damage instead. Upcast: + 1 movement.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Blustery Gale',
    level: "1",
    castingTime: {
        type: 'Action2',
    },  
    school: 'Wind',
    description: {
        flavour: '',
        body:[
            'Roll 3d4 Bludgeoning on a single target, with advantage against flying, Small, or Tiny targets.',
            'On a hit: Move a Medium target 2^ spaces away; Small/Tiny twice as far; Large half as far (round down).',
            'For each die you would roll due to forced movement from this spell, deal +5 damage instead.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Bludgeoning', amount: '3d4' },
        effect: 'movement^',
    },
    higherLevel: '**Upcast.** +1 movement per additional manna.',
    source: 'Core Rules p.49',
};

export default ability;
