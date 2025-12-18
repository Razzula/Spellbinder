import { Ability } from "../../../../../types";

const reactiveStrike: Ability = {
    type: 'ability',
    name: 'Reactive Strike',
    castingTime: {
        type: 'Reaction',
    },
    school: 'Anachronist Butterfly Effect (Offence I)',
    description: {
        flavour: '*Your enemy lunges, and you return the #strike: turns out, time is relative.*',
        body:[
            'When hit, you may use your Reaction to expend a **Momentum** unit **#(Strike)** to make an immediate counterattack.'
        ],
    },
    meta: {
        effect: '#Attack',
    },
    source: 'Homebrew: Anachronist'
};

export default reactiveStrike;
