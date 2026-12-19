import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,
    type: 'item',
    name: 'Dead Ringer',
    school: '#Magic Item',
    description: {
        flavour: 'A fine tuning fork, favoured by alchemists and anatomists.',
        body: [
            '**Resonance.** When struck against an object or creature during Assess, reveals whether it is living tissue, #dead matter, metal, stone or a magical substance.',
        ],
    },
    meta: {
        value: '10 gp',
        effect: 'Assess',
    },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
