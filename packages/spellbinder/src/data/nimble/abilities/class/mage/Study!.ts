import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'passive',
    name: 'Study!',
    school: 'Mage 3',
    description: {
        // flavour: '**',
        body:[
            'Whenever you study arcane books or are tutored by a higher level Mage during a Safe Rest, you may choose different Mage options available to you.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Heroes p.32',
};

export default ability;
