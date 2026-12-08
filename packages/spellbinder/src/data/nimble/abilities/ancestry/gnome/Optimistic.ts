import { AbilityNimble } from "../../../../../types";

/* Gnome (Small)
Eccentric, curious, and perpetually optimistic, gnomes are cheerful—especially when com-
pared to their typically grumpier and larger kin, the dwarves. Known for their tinkering, spread-
ing cheer, and playful antics, gnomes pursue their passions with a scatterbrained enthusiasm.
Optimistic. Allow an ally within Reach 6 to reroll any single die, resets when healed to your
max HP. –1 Speed. You know Dwarvish if your INT is not negative (but you call it Gnomish,
of course)
*/

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Optimistic',
    castingTime: {
        type: 'Free Reaction',
    },
    school: 'Gnome Ancestry',
    description: {
        flavour: '*Eccentric, curious, and perpetually optimistic, gnomes are cheerful—especially when compared to their typically grumpier and larger kin, the dwarves. Known for their tinkering, spreading cheer, and playful antics, gnomes pursue their passions with a scatterbrained enthusiasm.*',
        body:[
            'Allow an ally within Reach 6 to reroll any single die.',
            'Resets whenever you are healed to your max HP.',
            // '–1 Speed.',
            // 'You know Dwarvish if your INT is not negative (but you call it Gnomish of course)',
        ],
    },
    meta: {
        cooldown: '1/max HP',
        reach: '6',
        effect: 'die re-roll',
    },
    higherLevel: '',
    source: 'Core Rules p.23',
};

export default ability;
