import { Ability5e } from "../../../../../types";

const hotReload: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Hot Reload',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Anachronist',
    description: {
        body:[
            'Once per Long Rest, when using your **Echo Step**^ to revert to a point, you can also revert to the state you were in when the Checkpoint was created.',
            'This reverts any damage taken, healing recieved, resources spent, etc.',
            'This can only be done **if** the Checkpoint was taken on the **previous turn**, and if you are conscious.',
            'Curses, inventory changes, #action economy, and external impacts (i.e. damage dealt by this character) are **not** reverted.',
            'This results in one level of Exhaustion.',
        ],
    },
    higherLevel: 'Anachronist level 1 ability.',
    source: 'Homebrew: Anachronist'
};

export default hotReload;
