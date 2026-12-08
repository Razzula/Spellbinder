import { AbilityNimble } from "../../../../../../types";

const ability: AbilityNimble = {
    system: 'nimble',

    type: 'ability',
    name: 'Force of Chaos',
    castingTime: {
        type: 'Rider Effect',
    },  
    school: 'Mage Invoker of Control 3',
    description: {
        flavour: '*#Magic is dangerous; you can stitch its fraying edges together to your own benefit… for a time.*',
        body:[
            'Whenever you cast a spell, you can choose to spend 1 less manna.',
            'Whenever you do this and whenever you crit, **Invoke Chaos**, rolling a d20 on the *Chaos Table*^.',
        ],
    },
    // meta: {
    // },
    higherLevel: '**Where\'s the Chaos Table?** It\'s a secret for the GM only! Suffice it to say, rolling a 1 is *really* bad, but rolling a 20 is **AWESOME** — but if you’re sure you want to spoil it, you can find it on the back inside cover of the GM\'s Guide. Let chaos reign!',
    source: 'Heroes p.35',
};

export default ability;
