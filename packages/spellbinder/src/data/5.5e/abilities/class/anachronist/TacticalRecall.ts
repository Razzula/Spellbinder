import { Ability5e } from "../../../../../types";

const tacticalRecall: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Tactical Recall',
    castingTime: {
        type: 'Response',
    },
    school: 'Anachronist',
    description: {
        body:[
            'When you are targeted by an Action (including Bonus #Actions), if a similar^ creature targets you with a similar^ Action to a stored Imprint, you may expend it in order to:',
            '(1) impose Disadvantage on the incoming Attack roll, or,',
            '(2) gain Advantage on the saving throw.'
        ],
    },
    higherLevel: 'similarity determined by “how would Boblin describe this?”, at DM\'s discretion',
    source: 'Homebrew: Anachronist'
};

export default tacticalRecall;
