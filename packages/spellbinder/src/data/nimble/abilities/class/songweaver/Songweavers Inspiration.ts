import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Songweaver\'s Inspiration',
    level: "0",
    castingTime: {
        type: 'Free Reaction',
    },  
    school: 'Songweaver 1',
    description: {
        flavour: '',
        body:[
            'Allow an ally to reroll a single #die related to an attack or save (must keep new result).',
        ],
    },
    meta: {
        cooldown: '2×WIL / Safe Rest',
        target: '1',
        effect: 'reroll'
    },
    higherLevel: '',
    source: 'Heroes p.56',
};

export default ability;
