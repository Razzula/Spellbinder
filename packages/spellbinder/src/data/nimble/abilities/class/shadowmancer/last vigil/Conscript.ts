import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'spell',
    name: 'Conscription',
    level: "0",
    castingTime: {
        type: 'Action',
    },  
    school: 'Necrotic (Shadowmancer Oath of the Vigil 1)',
    description: {
        flavour: '*Command legions of the irradiated; swarming your foes as both sword and fodder in your quest for dominance.*',
        body: [
            '**Conscript.** (Action) Take control of an irradiated minion within Reach 1^ (you can control a max of INT or LVL minions this way, whichever is lower).',
            'Your minions follow the normal minion rules^^: 1 HP, no damage #bonus, and cannot crit. They abandon you immediately outside of combat.',
            '**Command.** (Action, 1/turn) Command **ALL** of your minions to move up to 6, then attack (Reach 1, d12 each).',
            // 'You and your minions are different creatures, so you can attack once and command them to attack without suffering the Rushed Attack penalty! (see pg. 13 of the Core Rules)',
        ],
    },
    meta: {
        reach: '1^',
        damage: {
            type: '',
            amount: 'xd12',
        },
    },
    higherLevel: '+1 Reach every 5 levels. ^^ *Game Master\'s Guide, p.25*.',
    source: 'Homebrew: The Last Vigil',
};

export default ability;
