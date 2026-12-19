import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Strength of Stone',
    castingTime: {
        type: 'Response',
    },
    school: 'Half-Giant Ancestry',
    description: {
        flavour: '*Towering beings whose #strength is as immovable as the mountains they call home. Their sheer size and resilience make them fearsome opponents, capable of surviving even devastating blows.*',
        body:[
            '#Force an enemy to reroll a crit against you, once per encounter.',
            // '+2 Might.',
            // 'You know Dwarvish if your INT is not negative.',
        ],
    },
    meta: {
        cooldown: '1/encounter',
        effect: 'reroll',
    },
    higherLevel: '',
    source: 'Core Rules p.26',
};

export default ability;
