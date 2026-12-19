import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Inspiring Presence',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Songweaver Herald of Courage 3',
    description: {
        flavour: '',
        body:[
            'Whenever you use Songweaver’s Inspiration, any allies who can hear you, within 12 spaces, gain WIL temp HP.',
        ],
    },
    meta: {
        range: '12',
        damage: {
            type: 'temp HP',
            amount: 'WIL',
        },
    },
    source: 'Heroes p.59',
};

export default ability;
