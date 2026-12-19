import { AbilityNimble } from "../../../../types";

/* Arc Lightning Tier 1, 2 Actions, Single Target
Range: 12. Damage: 3d8. The bolt also strikes
the next closest creature to your target. On miss:
the lightning fails to find ground and strikes you
instead. Upcast: +4 damage.

Next Closest. If you or an ally is the next closest, they
are hit! If 2 creatures are equally close, the GM can roll
for it or select the one wearing the most metal.
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Arc Lightning',
    level: "1",
    castingTime: {
        type: 'Action2',
    },  
    school: 'Lightning',
    description: {
        flavour: '',
        body:[
            '3d8^',
            'The bolt also strikes the next closest creature^^ to your target.',
            'On a miss: the lightning #fails to find ground, and strikes you instead.',
        ],
    },
    meta: {
        target: '1',
        range: '12',
        damage: { type: 'Lightning', amount: '3d8^' },
        effect: 'Charged',
    },
    higherLevel: [
        '**Upcast.** +4 damage per additional manna.',
        '^^ **Indiscriminate.** If multiple creatures are equally close, the GM can roll for it or select the most metallic.',
    ].join('\n'),
    source: 'Core Rules p.48',
};

export default ability;
