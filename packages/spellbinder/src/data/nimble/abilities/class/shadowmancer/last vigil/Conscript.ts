import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Conscription',
    level: 0,
    castingTime: {
        type: 'Action',
    },  
    school: 'Necrotic (Shadowmancer)',
    description: {
        flavour: '*Command legions of the irradiated; swarming your foes as both sword and fodder in your quest for dominance.*',
        body: [
            '**Conscript.** Take control of an irradiated minion within Reach 1 (you can control a max of INT or LVL minions this way, whichever is lower).',
            'These minions follow the normal minion rules: they have 1 HP, no damage #bonus, and do not crit. They abandon you immediately outside of combat.',
            '**Command.** Command ALL of your minions to move 6 then attack (1/turn, Reach 1, 1d12 each).',
            'You and your minions are different creatures, so you can attack once and command them to attack without suffering the Rushed Attack penalty! (see pg. 13 of the Core Rules)',
        ],
    },
    meta: {
        reach: '1^',
        damage: {
            type: '',
            amount: 'xd12',
        },
    },
    higherLevel: '+1 Reach every 5 levels.',
    source: 'Homebrew: The Last Vigil',
};

export default ability;
