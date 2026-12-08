import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Down Payment',
    school: 'Quirk (Shadowmancer)',
    description: {
        flavour: 'Your soul is no longer your own. Not all of it, at least. Continue down this path, and you might find there\'s nothing left to sell.',
        body:[
            'You can summon an additional shadow minion.',
            'However, you are vulnerable to Radiant damage.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
