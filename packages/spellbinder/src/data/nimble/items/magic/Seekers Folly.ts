import { AbilityNimble } from "../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',
    halvable: true,
    type: 'item',
    name: "Seeker's Folly",
    school: '#Magic Item',
    description: {
        flavour: 'An ornate compass whose needle refuses to acknowledge north.',
        body: [
            '**Desire.** When consulted, points towards whatever its bearer most desires to find. It cannot distinguish between want and need, nor guarantee that its destination is attainable.',
        ],
    },
    meta: {
        attunement: 'Requires Safe Rest',
        value: '100 GP',
    },
    higherLevel: '',
    source: 'Homebrew',
};

export default ability;
