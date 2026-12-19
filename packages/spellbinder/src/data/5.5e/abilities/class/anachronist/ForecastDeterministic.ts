import { Ability5e } from "../../../../../types";

const deterministicForecast: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Deterministic Forecast',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Anachronist',
    description: {
        flavour: 'You have not only seen the future, but you have lived it.',
        body:[
            'When making a **Forecast**, once per Long Rest, you may additionally make it Deterministic:',
            'The target *must* do what it said, **or** it loses its Action that turn (even if it cannot physically achieve what it said).',
            'You must declare that it will be Deterministic **before** the target says what it will do.',
        ],
    },
    source: 'Homebrew: Anachronist'
};

export default deterministicForecast;
