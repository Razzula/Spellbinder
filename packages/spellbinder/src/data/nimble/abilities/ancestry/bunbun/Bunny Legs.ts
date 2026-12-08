import { AbilityNimble } from "../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Bunny Legs',
    castingTime: {
        type: 'Rider Effect',
    },
    school: 'Bunbun Ancestry',
    description: {
        flavour: '*Bunbun are agile and unpredictable, using their powerful legs to leap great distances and catch foes off guard. Facing a Bunbun means contending with an opponent who can #strike from unexpected angles and swiftly reposition themselves in the heat of battle.*',
        body:[
            'Before Interposing or after Defending (after damage), hop up to your Speed in any direction for free, once per encounter.',
        ],
    },
    meta: {
        cooldown: '1/encounter',
    },
    higherLevel: '',
    source: 'Core Rules p.24',
};

export default ability;
