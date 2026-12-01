import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Consecrated Soul',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Shadowmancer Oath of the Vigil',
    description: {
        flavour: '*You have chosen your oath over your Patron.*',
        body: [
            'Your Shadow Blast and minions can deal radiant or necrotic damage, and TODO.',
            'Your shadow minions become TODO.'
        ],
    },
    // meta: {
    // },
    // higherLevel: '',
    source: 'Homebrew: The Last Vigil',
};

export default ability;
