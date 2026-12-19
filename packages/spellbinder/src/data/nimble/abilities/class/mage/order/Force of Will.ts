import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Force of Will',
    castingTime: {
        type: 'Passive',
    },  
    school: 'Mage Invoker of Control 3',
    description: {
        flavour: '*#Magic is dangerous; you can stitch its fraying edges together to your own benefit… for a time.*',
        body:[
            'On your turn, you may **Demand Control**, choosing 1 option from the *Control Table* which you haven\'t chosen yet (reseting when you roll Initiative, or when you have chosen all options once).',
            '**I INSIST.** Cast a cantrip for free, ignoring all disadvantage. It cannot miss.',
            '**ELEMENTAL AFFLICTION.**  A creature of your choice within 12 spaces gains the Charged, Smouldering, or Slowed condition',
            '**NO.** Choose a creature; it cannot harm a creature of your choice during its next turn.', 
            '**LOSE CONTROL.** Do *ALL* of the above, but the GM makes all of the player choices.',
        ],
    },
    meta: {
        cooldown: '1/round',
    },
    higherLevel: '',
    source: 'Heroes p.35',
};

export default ability;
