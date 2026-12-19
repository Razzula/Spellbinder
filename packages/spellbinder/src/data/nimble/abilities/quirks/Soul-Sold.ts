import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Deposit Paid',
    school: 'Quirk (Shadowmancer)',
    description: {
        flavour: 'Your soul is no longer your own. Not all of it, at least. Continue down this path, and you might find there\'s nothing left to sell...',
        body:[
            'You can summon **1** additional shadow minion.',
            'However, you are vulnerable to Radiant damage.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
