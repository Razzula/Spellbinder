
import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    type: 'ability',
    name: 'Consecrated Soul',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Shadowmancer Oath of the Vigil 3',
    description: {
        flavour: '*You have chosen your oath over your Patron.*',
        body: [
            'You forsake your Patron and surrender Shadow Blast and Summon Shadows.',
            'In their place, you gain Holy Blast and Conscription.',
            'Your Holy Blast and conscripted minions can deal radiant or necrotic damage.',
            'You gain Resistance to Radiant damage.',
        ],
    },
    source: 'Homebrew: The Last Vigil',
};

export default ability;
