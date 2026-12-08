import { AbilityNimble } from "../../../../../types";

/* Paragon of Virtue.
Advantage on Influence checks to convince someone when you are forthrightly telling the truth, disadvantage when misleading. */

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Paragon of Virtue',
    castingTime: {
        type: 'Passive',
    },  
    school: 'Oathsworn 2',
    description: {
        // flavour: '**',
        body:[
            'Advantage on **Influence** checks to convince someone when you are forthrightly telling the truth; disadvantage when misleading.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Heroes p.38',
};

export default ability;
