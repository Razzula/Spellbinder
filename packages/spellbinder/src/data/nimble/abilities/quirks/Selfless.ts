import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Selfless',
    castingTime: {
        type: 'Free Reaction',
    },
    school: 'Quirk',
    description: {
        flavour: 'Wether from a sense of duty or a lack of self-worth: you instinctively put others before yourself.',
        body:[
            'You can use **Help** as a Free Reaction^.',
            'However, you cannot willingly^^ target yourself with beneficial abilities.',
        ],
    },
    // meta: {
    // },
    higherLevel: 'The Help Reaction normally costs an Action Point. ^^ This does not include circumstances where you are the only valid target of an ability.',
    source: 'Homebrew',
};

export default ability;
