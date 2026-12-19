import { AbilityNimble } from "../../../../types";

/* Heal Tier 1, 1 Action, Single Target+
Reach: 1. Heal a creature 1d6+KEY HP. Upcast:
Choose one: +1 target, +4 Reach, +1d6 healing.
If 5+ mana is spent, you may also heal 1 negative
condition (e.g., Blind, Poisoned, 1 Wound).
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Heal',
    level: "1",
    castingTime: {
        type: 'Action',
    },  
    school: 'Radiant',
    description: {
        flavour: '',
        body:[
            'Heal a^ creature 1d6^ +KEY HP.',
        ],
    },
    meta: {
        target: '1^',
        reach: '4^',
        damage: { type: 'Healing', amount: '1d6^ +KEY' },
    },
    higherLevel: '**Upcast.** Per additional manna, choose one: +1 target, +4 Reach, or +1d6 Healing. If ≥5 manna is spent, you may also heal 1 negative condition (e.g., Blind, Poisoned, 1 Wound).',
    source: 'Core Rules p.50',
};

export default ability;
