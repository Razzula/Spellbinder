import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Master of Nightfrost',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Shadowmancer Pact of the Abyssal Depths 3',
    description: {
        flavour: '*Your Patron grants you knowledge of Ice.*',
        body: [
            'Your Shadow Blast and minions can deal cold or necrotic damage, and whenever they would crit, you gain INT+LVL temp HP.',
            'Your shadow minions become beings of nightfrost.'
        ],
    },
    // meta: {
    // },
    // higherLevel: '',
    source: 'Heroes p.47',
};

export default ability;
