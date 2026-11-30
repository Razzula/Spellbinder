import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Elusive',
    castingTime: {
        type: 'Response',
    },
    school: 'Halfling Ancestry',
    description: {
        flavour: '*Where does our luck come from? Well… you know what they say about rabbit feet? Well, we’ve got feet for days compared to them. Imagine the amount of luck you could fit into these bad boys!*',
        body:[
            'If you fail a save, you can succeed instead.',
        ],
    },
    meta: {
        cooldown: '1/Safe Rest',
    },
    higherLevel: '',
    source: 'Core Rules p.23',
};

export default ability;
