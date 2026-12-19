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
            '**#Manna.** A spell’s manna cost is equal to its spell tier; cantrips cost no manna.',
            '**Upcasting #Spells.** Some spells have a greater effect for each additional manna spent on them. A hero can upcast a spell only up to a tier they have unlocked.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'Casting a spell requires a hero to have 1 hand free (or a held spellcasting #focus), the #ability to speak, and may require manna as well.',
    source: 'Core Rules p.13',
};

export default ability;
