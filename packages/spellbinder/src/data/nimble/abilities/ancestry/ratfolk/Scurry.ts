import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Scurry',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Ratfolk Ancestry',
    description: {
        flavour: '*Ratfolk are survivors, thriving in the shadows of society where others fear to tread.*',
        body:[
            'Gain +2 Armour if  you moved on your last turn.',
        ],
    },
    // meta: {
    // },
    higherLevel: '',
    source: 'Core Rules p.27',
};

export default ability;
