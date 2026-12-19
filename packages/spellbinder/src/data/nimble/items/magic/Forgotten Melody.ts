import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,
    type: 'item',
    name: 'Forgotten Melody',
    school: '#Magic Item',
    description: {
        flavour: 'An old instrument whose maker and purpose are forgotten; even its name has faded into obscurity.',
        body: [
            '**Strange Notes.** Whenever a musician rolls either a **1 or crit** playing the instrument, it produces an unintended note or melody.',
        ],
    },
    meta: {
        value: 'Nothing, except to a collector.',
    },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
