import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Rebuke',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Radiant',
    description: {
        flavour: '',
        body:[
            '1d6^ (ignoring armour). Cannot miss.',
            '2× damage against the undead and/or cowardly (those Frightened or behind cover).',
        ],
    },
    meta: {
        target: '1',
        reach: '4',
        damage: { type: 'Radiant, ignoring armour', amount: '1d6^' },
    },
    higherLevel: '+2 damage every 5 levels.',
    source: 'Core Rules p.50',
};

export default ability;
