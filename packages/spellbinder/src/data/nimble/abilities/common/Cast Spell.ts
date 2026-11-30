import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Cast Spell',
    castingTime: {
        type: 'Action',
    },
    school: '',
    description: {
        flavour: 'Cast a spell.',
        body:[
            '**Manna.** A spell’s mana cost is equal to its spell tier; cantrips cost no mana.',
            '**Upcasting Spells.** Some spells have a greater effect for each additional mana spent on them. A hero can upcast a spell only up to the tier they have unlocked.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'Casting a spell requires a hero to have 1 hand free (or a held spellcasting #focus), the ability to speak, and may require mana as well.',
    source: 'Core Rules p.13',
};

export default ability;
