import { Ability5e } from "../../../../../types";

const strikeMomentum: Ability5e = {
    system: 'dnd5.5e',

    type: 'ability',
    name: 'Strike Momentum',
    castingTime: {
        type: 'Action',
    },
    school: 'Anachronist Temporal #Momentum',
    description: {
        body:[
            'Store an Attack^ as **Momentum** **#(Strike)**, to expend later.',
            'You can hold a limited number^^ of #strikes at once. Stored #strikes do not have to be released in the order they were stored.',
            'Expending the stored event does not cost any resource, other than the Momentum itself.',
            'You may **only** expend them on your turn.',
            'Storing a #strike that would normally cost a Bonus #Action, only costs a Bonus #Action.',
        ],
    },
    higherLevel: 'from Anachronist level 6, you can store any Action or Bonus #Action *#(Action #Momentum)*. ^^ initially **one**, increasing at Anachronist level 5 to **two** *(Double #Strike #Momentum)*.',
    source: 'Homebrew: Anachronist'
};

export default strikeMomentum;
