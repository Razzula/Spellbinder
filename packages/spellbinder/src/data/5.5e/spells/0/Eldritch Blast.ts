import { Ability5e } from "../../../../types";

const eldritchBlast: Ability5e = {
    system: 'dnd5.5e',

    type: 'spell',
    name: 'Eldritch Blast',
    castingTime: {
        type: 'Action',
    },
    school: 'Force Evocation',
    description: {
        flavour: 'You hurl a beam of crackling energy.',
        body:[
            'Make a^ ranged Spell Attack against one^^ creature or object in range.',
            'On a hit, the target takes 1d10 Force damage.',
        ],
    },
    meta: {
        range: '120 ft.',
        damage: {
            type: 'Force',
            amount: '1d10',
        },
    },
    level: 0,
    components: {
        verbal: true,
        somatic: true,
    },
    higherLevel: 'the number of beams increases at levels 5 (2), 11 (3), and 17 (4) as separate #attack rolls. ^^ you can direct the beams at the same target or at different ones.',
    source: 'Player\'s Handbook',
};

export default eldritchBlast;
