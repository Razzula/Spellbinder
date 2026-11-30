import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Wild One',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Background',
    description: {
        flavour: '*Whether it is the sticks or flowers in your hair, your smell, or the way you carry yourself, wild creatures are less #frightened of you and more willing to aid you.*',
        body:[
            'While Field Resting, roll your Hit #Dice with advantage while in the wild.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.28',
};

export default ability;
