import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Lucky Fool',
    castingTime: {
        type: 'Response',
    },
    school: 'Quirk',
    description: {
        flavour: 'You\'re hopelessly clumsy, but remarkably lucky.',
        body:[
            'Whenever you **fail** a DEX ability check^, roll a d6. Roll a **1**, and your failure becomes a **success**.',
            'Whenever you **succeed** at a DEX ability check^, roll a d6. Roll a **6**, and your success comes with an **unexpected complication**.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'Does not apply to attack rolls.',
    source: 'Homebrew',
};

export default ability;
