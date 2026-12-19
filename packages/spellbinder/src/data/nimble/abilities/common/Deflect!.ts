import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'standard',
    name: 'Deflect!',
    castingTime: {
        type: 'Free Reaction',
    },
    school: '',
    description: {
        flavour: 'You may^ adopt a stance granting your #shield more flexibly in defence.',
        body:[
            'While in this stance, your shield’s armour does not contribute to your total armour.',
            'Instead, you may reduce the damage of an attack by your shield’s armour value as a separate free reaction.',
        ],
    },
    meta: {
        cooldown: '1/round',
        effect: 'damage reduction',
        damage: { type: '', amount: 'Armour (#shield only)' },
    },
    higherLevel: 'You can freely adopt or drop this stance, but try to settle on a defensive mode rather than switching back and forth between attacks.',
    source: 'Core Rules p.33',
};

export default ability;
