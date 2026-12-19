import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,
    type: 'item',
    name: 'The First Rain',
    school: '#Magic Item',
    castingTime: {
        type: 'Action',
        time: '10 minutes',
    },
    description: {
        flavour: 'A glass pendant with a drop of the sanctuary\'s first rainfall.',
        body: [
            '**Raincaller.** Ask the pendant to make rain more likely -- though not certain.',
            '**Stormborne.** During storms, gain advantage on lightning damage rolls. On a crit, take equal damage.',
        ],
    },
    meta: {
        cooldown: '1/Safe Rest',
        value: 'Nothing, in the eyes of civilisation.',
    },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
