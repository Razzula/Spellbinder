import { Ability5e } from "../../../../../../types";

const savescum: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Savescum',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Support III)',
    description: {
        flavour: '*You reach back through your own timeline to impart a better outcome to someone else.*',
        body:[
            'You may expend a **stored Imprint** as a Reaction, to give the benefits of your **Tactical Recall** to a willing creature, instead of yourself.'
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default savescum;
